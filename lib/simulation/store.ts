import { del, list, put } from "@vercel/blob"
import {
  PresentationSchema,
  SLUG_PATTERN,
  generationState,
  isPublished,
  mediaFolder,
  slugify,
  type Presentation,
  type PresentationSummary,
  type PresentationUpdate,
} from "./types"

const MANIFEST_PREFIX = "simulation/manifests/"
const manifestPath = (slug: string) => `${MANIFEST_PREFIX}${slug}.json`

// Media uploaded within this window may belong to a save that hasn't landed yet.
const ORPHAN_GRACE_MS = 10 * 60 * 1000

async function readManifest(blobUrl: string, uploadedAt: Date) {
  // Public blobs are CDN cached; the version query guarantees a fresh read after each save.
  const res = await fetch(`${blobUrl}?v=${uploadedAt.getTime()}`, { cache: "no-store" })
  if (!res.ok) return null
  const parsed = PresentationSchema.safeParse(await res.json())
  return parsed.success ? parsed.data : null
}

export async function getPresentation(slug: string): Promise<Presentation | null> {
  if (!SLUG_PATTERN.test(slug)) return null
  const path = manifestPath(slug)
  const { blobs } = await list({ prefix: path, limit: 5 })
  const blob = blobs.find((b) => b.pathname === path)
  return blob ? readManifest(blob.url, new Date(blob.uploadedAt)) : null
}

export async function listPresentations(): Promise<PresentationSummary[]> {
  const { blobs } = await list({ prefix: MANIFEST_PREFIX, limit: 1000 })
  const manifests = await Promise.all(
    blobs.map((b) => readManifest(b.url, new Date(b.uploadedAt)).catch(() => null)),
  )
  return manifests
    .filter((p): p is Presentation => p !== null)
    .map((p) => ({
      slug: p.slug,
      title: p.title,
      slideCount: p.slides.length,
      aspect: p.aspect,
      firstSlide: p.slides[0] ?? null,
      updatedAt: p.updatedAt,
      published: isPublished(p),
      generating: generationState(p.generation) === "running",
    }))
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
}

async function writeManifest(presentation: Presentation) {
  await put(manifestPath(presentation.slug), JSON.stringify(presentation), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
    cacheControlMaxAge: 60,
  })
}

export async function presentationExists(slug: string) {
  const path = manifestPath(slug)
  const { blobs } = await list({ prefix: path, limit: 5 })
  return blobs.some((b) => b.pathname === path)
}

export async function savePresentation(presentation: Presentation) {
  const next = { ...presentation, updatedAt: new Date().toISOString() }
  await writeManifest(next)
  return next
}

export async function setPublished(slug: string, published: boolean) {
  const existing = await getPresentation(slug)
  if (!existing) return null
  return savePresentation({
    ...existing,
    status: published ? "published" : "draft",
    publishedAt: published ? new Date().toISOString() : existing.publishedAt,
  })
}

export async function createPresentation(
  title: string,
  extra: Pick<Presentation, "status" | "generation"> = {},
): Promise<Presentation> {
  const base = slugify(title)
  const { blobs } = await list({ prefix: `${MANIFEST_PREFIX}${base}`, limit: 1000 })
  const taken = new Set(blobs.map((b) => b.pathname))
  let slug = base
  for (let n = 2; taken.has(manifestPath(slug)); n++) slug = `${base}-${n}`

  const now = new Date().toISOString()
  const presentation: Presentation = {
    slug,
    title,
    aspect: 16 / 9,
    interval: 3,
    transition: "fade",
    slides: [],
    ...extra,
    createdAt: now,
    updatedAt: now,
  }
  await writeManifest(presentation)
  return presentation
}

async function listMedia(slug: string) {
  const all: { url: string; uploadedAt: Date }[] = []
  let cursor: string | undefined
  do {
    const page = await list({ prefix: mediaFolder(slug), cursor, limit: 1000 })
    all.push(...page.blobs.map((b) => ({ url: b.url, uploadedAt: new Date(b.uploadedAt) })))
    cursor = page.hasMore ? page.cursor : undefined
  } while (cursor)
  return all
}

function referencedUrls(presentation: Presentation) {
  const urls = new Set<string>()
  for (const slide of presentation.slides) {
    if (slide.background?.image) urls.add(slide.background.image)
    for (const el of slide.elements) {
      if (el.type === "image" || el.type === "video" || el.type === "file") urls.add(el.src)
      if (el.type === "video" && el.poster) urls.add(el.poster)
    }
  }
  return urls
}

export async function updatePresentation(
  slug: string,
  update: PresentationUpdate,
): Promise<Presentation | null> {
  const existing = await getPresentation(slug)
  if (!existing) return null
  const next: Presentation = { ...existing, ...update, updatedAt: new Date().toISOString() }
  await writeManifest(next)

  const keep = referencedUrls(next)
  const cutoff = Date.now() - ORPHAN_GRACE_MS
  const orphans = (await listMedia(slug))
    .filter((m) => !keep.has(m.url) && m.uploadedAt.getTime() < cutoff)
    .map((m) => m.url)
  if (orphans.length) await del(orphans).catch(() => undefined)

  return next
}

export async function deletePresentation(slug: string) {
  if (!SLUG_PATTERN.test(slug)) return
  const media = (await listMedia(slug)).map((m) => m.url)
  for (let i = 0; i < media.length; i += 500) await del(media.slice(i, i + 500))
  const { blobs } = await list({ prefix: manifestPath(slug), limit: 5 })
  const manifest = blobs.filter((b) => b.pathname === manifestPath(slug)).map((b) => b.url)
  if (manifest.length) await del(manifest)
}
