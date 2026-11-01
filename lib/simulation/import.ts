import { upload } from "@vercel/blob/client"
import { MEDIA_REF, parsePptx } from "./pptx"
import { mediaFolder, type Slide, type SlideElement } from "./types"

export type ImportProgress = { label: string; done: number; total: number }

const STANDALONE_BG = "#0B1220"
const PPTX_TYPE = "application/vnd.openxmlformats-officedocument.presentationml.presentation"

const safeName = (name: string) =>
  name.replace(/[^A-Za-z0-9._-]+/g, "-").replace(/^-+/, "").slice(-120) || "file"

export const isPptx = (f: File) => f.type === PPTX_TYPE || f.name.toLowerCase().endsWith(".pptx")

export async function uploadMedia(slug: string, blob: Blob, name: string, contentType: string) {
  const result = await upload(`${mediaFolder(slug)}${safeName(name)}`, blob, {
    access: "public",
    handleUploadUrl: "/api/simulation/upload",
    contentType,
    multipart: blob.size > 20 * 1024 * 1024,
  })
  return result.url
}

const newId = () => crypto.randomUUID().slice(0, 12)

/**
 * Converts dropped files into slides: each .pptx expands to all of its slides, each image
 * or video becomes a full-frame slide. All media is uploaded into the deck's folder.
 */
export async function importFiles(
  slug: string,
  files: File[],
  onProgress: (p: ImportProgress) => void,
): Promise<{ slides: Slide[]; aspect?: number; warnings: string[] }> {
  const slides: Slide[] = []
  const warnings: string[] = []
  let aspect: number | undefined

  for (const [fileIndex, file] of files.entries()) {
    const prefix = files.length > 1 ? `File ${fileIndex + 1}/${files.length}: ` : ""

    if (isPptx(file)) {
      onProgress({ label: `${prefix}Reading ${file.name}`, done: 0, total: 1 })
      const deck = await parsePptx(file)
      aspect ??= deck.aspect
      warnings.push(...deck.warnings)

      const urls = new Map<string, string>()
      const entries = Array.from(deck.media.entries())
      let done = 0
      onProgress({ label: `${prefix}Uploading media`, done, total: entries.length })
      // Small concurrency pool keeps big decks fast without saturating the connection.
      const queue = [...entries]
      await Promise.all(
        Array.from({ length: Math.min(4, queue.length) }, async () => {
          for (let item = queue.shift(); item; item = queue.shift()) {
            const [key, m] = item
            urls.set(`${MEDIA_REF}${key}`, await uploadMedia(slug, m.blob, m.name, m.contentType))
            onProgress({ label: `${prefix}Uploading media`, done: ++done, total: entries.length })
          }
        }),
      )

      const swap = (src?: string) => (src && src.startsWith(MEDIA_REF) ? urls.get(src) : src)
      for (const s of deck.slides) {
        const elements = s.elements
          .map((el): SlideElement | null => {
            if (el.type === "image") {
              const src = swap(el.src)
              return src ? { ...el, src } : null
            }
            if (el.type === "video") {
              const src = swap(el.src)
              return src ? { ...el, src, poster: swap(el.poster) } : null
            }
            return el
          })
          .filter((el): el is SlideElement => el !== null)
        const bgImage = swap(s.background?.image)
        slides.push({
          ...s,
          id: newId(),
          background: bgImage ? { image: bgImage } : s.background,
          elements,
        })
      }
      continue
    }

    const kind = file.type.startsWith("image/") ? "image" : file.type.startsWith("video/") ? "video" : null
    if (!kind) {
      warnings.push(`${file.name} was skipped — only .pptx, images and videos are supported.`)
      continue
    }
    onProgress({ label: `${prefix}Uploading ${file.name}`, done: 0, total: 1 })
    const src = await uploadMedia(slug, file, file.name, file.type)
    const title = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ")
    const el: SlideElement =
      kind === "image"
        ? { type: "image", x: 0, y: 0, w: 100, h: 100, src, fit: "contain", backdrop: true }
        : { type: "video", x: 0, y: 0, w: 100, h: 100, src, fit: "contain" }
    slides.push({ id: newId(), title, background: { color: STANDALONE_BG }, elements: [el] })
    onProgress({ label: `${prefix}Uploading ${file.name}`, done: 1, total: 1 })
  }

  return { slides, aspect, warnings: Array.from(new Set(warnings)) }
}
