import JSZip from "jszip"
import type { Paragraph, Slide, SlideElement, TextRun } from "./types"

/**
 * Client-side PowerPoint (.pptx) reader. A .pptx is a zip of XML parts; this walks
 * presentation -> slides -> layout -> master, pulling every picture, embedded video,
 * text box and solid shape with its position so each slide can be rebuilt as HTML.
 *
 * Media sources are returned as `media:<zip path>` placeholders; the caller uploads
 * the extracted files and swaps in their public URLs.
 */

export type ExtractedMedia = { blob: Blob; name: string; contentType: string }

export type ParsedDeck = {
  aspect: number
  slides: Omit<Slide, "id">[]
  media: Map<string, ExtractedMedia>
  warnings: string[]
}

export const MEDIA_REF = "media:"

const MIME: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  svg: "image/svg+xml",
  mp4: "video/mp4",
  m4v: "video/mp4",
  mov: "video/quicktime",
  webm: "video/webm",
}

const THEME_ALIASES: Record<string, string> = { tx1: "dk1", bg1: "lt1", tx2: "dk2", bg2: "lt2" }

type Rel = { target: string; external: boolean }
type Part = { path: string; doc: Document; rels: Map<string, Rel> }
type Xfrm = { x: number; y: number; w: number; h: number; rot: number }
type Transform = (x: Xfrm) => Xfrm
type Placeholder = { xfrm?: Xfrm; size?: number; color?: string; anchor?: string }
type PlaceholderSet = { byIdx: Map<string, Placeholder>; byType: Map<string, Placeholder> }

const kids = (el: Element | null | undefined, name?: string) =>
  el ? Array.from(el.children).filter((c) => !name || c.localName === name) : []
const kid = (el: Element | null | undefined, name: string) => kids(el, name)[0] ?? null
const path = (el: Element | null | undefined, ...names: string[]) => {
  let cur: Element | null | undefined = el
  for (const n of names) cur = kid(cur, n)
  return cur ?? null
}
const descendants = (el: Element | null | undefined, name: string) =>
  el ? Array.from(el.getElementsByTagNameNS("*", name)) : []
const attr = (el: Element | null | undefined, name: string) => {
  if (!el) return null
  const direct = el.getAttribute(name)
  if (direct !== null) return direct
  for (const a of Array.from(el.attributes)) if (a.localName === name.split(":").pop()) return a.value
  return null
}
const relId = (el: Element | null | undefined, name: "embed" | "link" | "id") => {
  if (!el) return null
  for (const a of Array.from(el.attributes)) if (a.localName === name && a.prefix === "r") return a.value
  return null
}

function resolve(baseDir: string, target: string) {
  if (target.startsWith("/")) return target.slice(1)
  const parts = baseDir.split("/").filter(Boolean)
  for (const seg of target.split("/")) {
    if (seg === "..") parts.pop()
    else if (seg !== ".") parts.push(seg)
  }
  return parts.join("/")
}

const relsPathFor = (partPath: string) => {
  const i = partPath.lastIndexOf("/")
  return `${partPath.slice(0, i)}/_rels/${partPath.slice(i + 1)}.rels`
}

export async function parsePptx(file: File | Blob): Promise<ParsedDeck> {
  const zip = await JSZip.loadAsync(file)
  const warnings = new Set<string>()
  const media = new Map<string, ExtractedMedia>()
  const partCache = new Map<string, Part | null>()

  const readXml = async (p: string) => {
    const entry = zip.file(p)
    if (!entry) return null
    return new DOMParser().parseFromString(await entry.async("string"), "application/xml")
  }

  const loadPart = async (p: string): Promise<Part | null> => {
    if (partCache.has(p)) return partCache.get(p) ?? null
    const doc = await readXml(p)
    if (!doc) {
      partCache.set(p, null)
      return null
    }
    const rels = new Map<string, Rel>()
    const relDoc = await readXml(relsPathFor(p))
    const baseDir = p.slice(0, p.lastIndexOf("/"))
    for (const r of descendants(relDoc?.documentElement, "Relationship")) {
      const external = r.getAttribute("TargetMode") === "External"
      const target = r.getAttribute("Target") ?? ""
      rels.set(r.getAttribute("Id") ?? "", {
        target: external ? target : resolve(baseDir, target),
        external,
      })
    }
    const part = { path: p, doc, rels }
    partCache.set(p, part)
    return part
  }

  const relOfType = async (partPath: string, typeSuffix: string) => {
    const relDoc = await readXml(relsPathFor(partPath))
    const baseDir = partPath.slice(0, partPath.lastIndexOf("/"))
    const r = descendants(relDoc?.documentElement, "Relationship").find((x) =>
      (x.getAttribute("Type") ?? "").endsWith(typeSuffix),
    )
    return r ? resolve(baseDir, r.getAttribute("Target") ?? "") : null
  }

  // ---- presentation & theme -------------------------------------------------
  const pres = await loadPart("ppt/presentation.xml")
  if (!pres) throw new Error("This file does not look like a PowerPoint (.pptx) deck.")
  const sldSz = descendants(pres.doc.documentElement, "sldSz")[0]
  const slideW = Number(attr(sldSz, "cx")) || 12192000
  const slideH = Number(attr(sldSz, "cy")) || 6858000

  const theme = new Map<string, string>()
  const themePath = await relOfType("ppt/presentation.xml", "/theme")
  const themeDoc = themePath ? await readXml(themePath) : null
  const clrScheme = descendants(themeDoc?.documentElement, "clrScheme")[0]
  for (const c of kids(clrScheme)) {
    const srgb = kid(c, "srgbClr")
    const sys = kid(c, "sysClr")
    const val = attr(srgb, "val") ?? attr(sys, "lastClr")
    if (val) theme.set(c.localName, `#${val.toUpperCase()}`)
  }

  const colorOf = (holder: Element | null): string | undefined => {
    if (!holder) return undefined
    const srgb = kid(holder, "srgbClr")
    if (srgb) return `#${(attr(srgb, "val") ?? "000000").toUpperCase()}`
    const scheme = kid(holder, "schemeClr")
    if (scheme) {
      const key = attr(scheme, "val") ?? ""
      return theme.get(THEME_ALIASES[key] ?? key)
    }
    const sys = kid(holder, "sysClr")
    if (sys) return `#${(attr(sys, "lastClr") ?? "000000").toUpperCase()}`
    const preset = kid(holder, "prstClr")
    if (preset) return attr(preset, "val") === "white" ? "#FFFFFF" : "#000000"
    return undefined
  }
  const solidFill = (el: Element | null) => colorOf(kid(el, "solidFill"))

  // ---- media ---------------------------------------------------------------
  const useMedia = async (part: Part, rid: string | null) => {
    if (!rid) return null
    const rel = part.rels.get(rid)
    if (!rel) return null
    if (rel.external) {
      warnings.add("Linked (non-embedded) media was skipped — embed it in PowerPoint to include it.")
      return null
    }
    const ext = rel.target.split(".").pop()?.toLowerCase() ?? ""
    const contentType = MIME[ext]
    if (!contentType) {
      warnings.add(`Unsupported media format .${ext} was skipped (use PNG, JPG, GIF, SVG, MP4 or WebM).`)
      return null
    }
    if (!media.has(rel.target)) {
      const entry = zip.file(rel.target)
      if (!entry) return null
      const data = await entry.async("blob")
      media.set(rel.target, {
        blob: new Blob([data], { type: contentType }),
        name: rel.target.split("/").pop() ?? `media.${ext}`,
        contentType,
      })
    }
    return `${MEDIA_REF}${rel.target}`
  }

  // ---- geometry ------------------------------------------------------------
  const readXfrm = (xfrm: Element | null): Xfrm | undefined => {
    const off = kid(xfrm, "off")
    const ext = kid(xfrm, "ext")
    if (!off || !ext) return undefined
    return {
      x: Number(attr(off, "x")) || 0,
      y: Number(attr(off, "y")) || 0,
      w: Number(attr(ext, "cx")) || 0,
      h: Number(attr(ext, "cy")) || 0,
      rot: (Number(attr(xfrm, "rot")) || 0) / 60000,
    }
  }
  const toBox = (x: Xfrm) => ({
    x: (x.x / slideW) * 100,
    y: (x.y / slideH) * 100,
    w: (x.w / slideW) * 100,
    h: (x.h / slideH) * 100,
  })
  const ptToCqw = (pt: number) => ((pt * 12700) / slideW) * 100

  // ---- placeholders --------------------------------------------------------
  const phInfo = (sp: Element) => {
    const ph = descendants(path(sp, "nvSpPr", "nvPr") ?? path(sp, "nvPicPr", "nvPr"), "ph")[0]
    if (!ph) return null
    return { type: attr(ph, "type") ?? "body", idx: attr(ph, "idx") }
  }
  const collectPlaceholders = (part: Part | null): PlaceholderSet => {
    const set: PlaceholderSet = { byIdx: new Map(), byType: new Map() }
    const tree = descendants(part?.doc.documentElement, "spTree")[0]
    for (const sp of kids(tree)) {
      const info = phInfo(sp)
      if (!info) continue
      const defRPr = path(kid(sp, "txBody"), "lstStyle", "lvl1pPr", "defRPr")
      const sz = Number(attr(defRPr, "sz"))
      const entry: Placeholder = {
        xfrm: readXfrm(path(sp, "spPr", "xfrm")),
        size: sz ? sz / 100 : undefined,
        color: solidFill(defRPr),
        anchor: attr(path(sp, "txBody", "bodyPr"), "anchor") ?? undefined,
      }
      if (info.idx) set.byIdx.set(info.idx, entry)
      if (!set.byType.has(info.type)) set.byType.set(info.type, entry)
    }
    return set
  }
  const masterTypeOf = (type: string) =>
    type === "title" || type === "ctrTitle" ? "title" : ["dt", "ftr", "sldNum"].includes(type) ? type : "body"

  // ---- shape tree walker ---------------------------------------------------
  type Ctx = {
    part: Part
    layout: PlaceholderSet
    master: PlaceholderSet
    masterStyles: { title?: number; body?: number; titleColor?: string; bodyColor?: string }
    skipPlaceholders: boolean
  }

  const lookupPh = (ctx: Ctx, info: { type: string; idx: string | null }) => {
    const fromLayout = (info.idx && ctx.layout.byIdx.get(info.idx)) || ctx.layout.byType.get(info.type)
    const fromMaster = ctx.master.byType.get(masterTypeOf(info.type))
    return {
      xfrm: fromLayout?.xfrm ?? fromMaster?.xfrm,
      size: fromLayout?.size ?? fromMaster?.size,
      color: fromLayout?.color ?? fromMaster?.color,
      anchor: fromLayout?.anchor ?? fromMaster?.anchor,
    }
  }

  const readText = (
    txBody: Element,
    defaults: { size: number; color?: string; bulletByDefault: boolean },
  ): Paragraph[] => {
    const autofit = path(txBody, "bodyPr", "normAutofit")
    const scale = (Number(attr(autofit, "fontScale")) || 100000) / 100000
    const paragraphs: Paragraph[] = []
    for (const p of kids(txBody, "p")) {
      const pPr = kid(p, "pPr")
      const algn = attr(pPr, "algn")
      const endSz = Number(attr(kid(p, "endParaRPr"), "sz"))
      const runs: TextRun[] = []
      for (const r of kids(p)) {
        if (r.localName === "br") {
          runs.push({ text: "\n", size: ptToCqw(defaults.size * scale) })
          continue
        }
        if (r.localName !== "r" && r.localName !== "fld") continue
        const rPr = kid(r, "rPr")
        const text = kid(r, "t")?.textContent ?? ""
        if (!text) continue
        const sz = Number(attr(rPr, "sz"))
        runs.push({
          text,
          size: ptToCqw((sz ? sz / 100 : defaults.size) * scale),
          bold: attr(rPr, "b") === "1" || undefined,
          italic: attr(rPr, "i") === "1" || undefined,
          underline: (attr(rPr, "u") ?? "none") !== "none" || undefined,
          color: solidFill(rPr) ?? defaults.color,
        })
      }
      const hasText = runs.some((r) => r.text.trim())
      const bullet =
        hasText && !kid(pPr, "buNone") && (!!kid(pPr, "buChar") || !!kid(pPr, "buAutoNum") || defaults.bulletByDefault)
      paragraphs.push({
        align: algn === "ctr" ? "center" : algn === "r" ? "right" : algn === "just" ? "justify" : "left",
        runs: hasText ? runs : [{ text: "", size: ptToCqw((endSz ? endSz / 100 : defaults.size) * scale) }],
        bullet: bullet || undefined,
        level: Number(attr(pPr, "lvl")) || undefined,
      })
    }
    while (paragraphs.length && !paragraphs[paragraphs.length - 1].runs.some((r) => r.text.trim())) paragraphs.pop()
    return paragraphs
  }

  const walk = async (container: Element | null, ctx: Ctx, transform: Transform, out: SlideElement[], titles: string[]) => {
    for (const node of kids(container)) {
      const name = node.localName

      if (name === "AlternateContent") {
        const branch = kid(node, "Choice") ?? kid(node, "Fallback")
        await walk(branch, ctx, transform, out, titles)
        continue
      }

      if (name === "grpSp") {
        const g = path(node, "grpSpPr", "xfrm")
        const off = readXfrm(g)
        const chOff = kid(g, "chOff")
        const chExt = kid(g, "chExt")
        if (!off || !chOff || !chExt) {
          await walk(node, ctx, transform, out, titles)
          continue
        }
        const cx = Number(attr(chOff, "x")) || 0
        const cy = Number(attr(chOff, "y")) || 0
        const sx = off.w / (Number(attr(chExt, "cx")) || off.w || 1)
        const sy = off.h / (Number(attr(chExt, "cy")) || off.h || 1)
        const inner: Transform = (c) =>
          transform({ x: off.x + (c.x - cx) * sx, y: off.y + (c.y - cy) * sy, w: c.w * sx, h: c.h * sy, rot: c.rot })
        await walk(node, ctx, inner, out, titles)
        continue
      }

      if (name === "graphicFrame") {
        warnings.add("Tables and charts aren't converted — paste them into PowerPoint as pictures to include them.")
        continue
      }

      if (name !== "sp" && name !== "pic") continue

      const ph = phInfo(node)
      if (ph && ctx.skipPlaceholders) continue
      const inherited = ph ? lookupPh(ctx, ph) : undefined
      const spPr = kid(node, "spPr")
      const own = readXfrm(kid(spPr, "xfrm"))
      const raw = own ?? inherited?.xfrm
      if (!raw) continue
      const xf = transform(raw)
      const b = toBox(xf)
      const rotation = xf.rot || undefined

      if (name === "pic") {
        const blip = descendants(kid(node, "blipFill"), "blip")[0]
        const nvPr = path(node, "nvPicPr", "nvPr")
        const videoRef = kid(nvPr, "videoFile")
        const mediaExt = descendants(nvPr, "media")[0]
        const poster = await useMedia(ctx.part, relId(blip, "embed"))
        const videoSrc =
          (await useMedia(ctx.part, relId(mediaExt, "embed"))) ??
          (videoRef ? await useMedia(ctx.part, relId(videoRef, "link")) : null)
        if (videoSrc) {
          out.push({ type: "video", ...b, src: videoSrc, poster: poster ?? undefined, fit: "contain" })
        } else if (poster) {
          const rect = kid(kid(node, "blipFill"), "srcRect")
          const crop = rect
            ? {
                l: (Number(attr(rect, "l")) || 0) / 1000,
                t: (Number(attr(rect, "t")) || 0) / 1000,
                r: (Number(attr(rect, "r")) || 0) / 1000,
                b: (Number(attr(rect, "b")) || 0) / 1000,
              }
            : undefined
          out.push({ type: "image", ...b, src: poster, fit: "fill", rotation, crop })
        }
        continue
      }

      // sp: picture fill, solid shape, and/or text
      const blipFill = kid(spPr, "blipFill")
      if (blipFill) {
        const src = await useMedia(ctx.part, relId(descendants(blipFill, "blip")[0], "embed"))
        if (src) out.push({ type: "image", ...b, src, fit: "cover", rotation })
      }
      const fill = solidFill(spPr)
      const geom = attr(kid(spPr, "prstGeom"), "prst") ?? "rect"
      const txBody = kid(node, "txBody")
      const isTitle = ph?.type === "title" || ph?.type === "ctrTitle"
      const defaultSize = inherited?.size ?? (isTitle ? ctx.masterStyles.title ?? 40 : ctx.masterStyles.body ?? 20)
      const defaultColor =
        inherited?.color ?? (isTitle ? ctx.masterStyles.titleColor : ctx.masterStyles.bodyColor) ?? theme.get("dk1")
      const paragraphs = txBody
        ? readText(txBody, {
            size: defaultSize,
            color: defaultColor,
            bulletByDefault: !!ph && !isTitle && ph.type !== "subTitle" && masterTypeOf(ph.type) === "body",
          })
        : []
      const hasText = paragraphs.some((p) => p.runs.some((r) => r.text.trim()))

      if (fill && !hasText) {
        out.push({ type: "shape", ...b, fill, rounded: geom === "roundRect" || undefined, ellipse: geom === "ellipse" || undefined, rotation })
      }
      if (hasText) {
        const anchor = attr(path(node, "txBody", "bodyPr"), "anchor") ?? inherited?.anchor
        if (isTitle) titles.push(paragraphs.flatMap((p) => p.runs.map((r) => r.text)).join(" ").trim())
        out.push({
          type: "text",
          ...b,
          paragraphs,
          anchor: anchor === "ctr" ? "middle" : anchor === "b" ? "bottom" : "top",
          fill,
          rotation,
        })
      }
    }
  }

  const backgroundOf = async (part: Part | null) => {
    const bg = descendants(part?.doc.documentElement, "bg")[0]
    if (!part || !bg) return undefined
    const bgPr = kid(bg, "bgPr")
    if (bgPr) {
      const blip = descendants(kid(bgPr, "blipFill"), "blip")[0]
      const image = blip ? await useMedia(part, relId(blip, "embed")) : null
      if (image) return { image }
      const color = solidFill(bgPr) ?? colorOf(descendants(kid(bgPr, "gradFill"), "gs")[0] ?? null)
      if (color) return { color }
    }
    const bgRef = kid(bg, "bgRef")
    if (bgRef) {
      const color = colorOf(bgRef)
      if (color) return { color }
    }
    return undefined
  }

  // ---- slides --------------------------------------------------------------
  const slidePaths: string[] = []
  for (const id of descendants(kid(pres.doc.documentElement, "sldIdLst"), "sldId")) {
    const rel = pres.rels.get(relId(id, "id") ?? "")
    if (rel) slidePaths.push(rel.target)
  }

  const slides: Omit<Slide, "id">[] = []
  for (const [index, slidePath] of slidePaths.entries()) {
    const slide = await loadPart(slidePath)
    if (!slide) continue
    if (attr(slide.doc.documentElement, "show") === "0") continue

    const layoutPath = await relOfType(slidePath, "/slideLayout")
    const layout = layoutPath ? await loadPart(layoutPath) : null
    const masterPath = layoutPath ? await relOfType(layoutPath, "/slideMaster") : null
    const master = masterPath ? await loadPart(masterPath) : null

    const txStyles = descendants(master?.doc.documentElement, "txStyles")[0]
    const titleRPr = path(kid(txStyles, "titleStyle"), "lvl1pPr", "defRPr")
    const bodyRPr = path(kid(txStyles, "bodyStyle"), "lvl1pPr", "defRPr")
    const masterStyles = {
      title: Number(attr(titleRPr, "sz")) / 100 || undefined,
      body: Number(attr(bodyRPr, "sz")) / 100 || undefined,
      titleColor: solidFill(titleRPr),
      bodyColor: solidFill(bodyRPr),
    }
    const layoutPh = collectPlaceholders(layout)
    const masterPh = collectPlaceholders(master)
    const identity: Transform = (x) => x
    const elements: SlideElement[] = []
    const titles: string[] = []

    const showMaster =
      attr(slide.doc.documentElement, "showMasterSp") !== "0" && attr(layout?.doc.documentElement, "showMasterSp") !== "0"
    const empty: PlaceholderSet = { byIdx: new Map(), byType: new Map() }
    if (master && showMaster) {
      await walk(descendants(master.doc.documentElement, "spTree")[0], { part: master, layout: empty, master: empty, masterStyles, skipPlaceholders: true }, identity, elements, [])
    }
    if (layout) {
      await walk(descendants(layout.doc.documentElement, "spTree")[0], { part: layout, layout: empty, master: masterPh, masterStyles, skipPlaceholders: true }, identity, elements, [])
    }
    await walk(descendants(slide.doc.documentElement, "spTree")[0], { part: slide, layout: layoutPh, master: masterPh, masterStyles, skipPlaceholders: false }, identity, elements, titles)

    const background =
      (await backgroundOf(slide)) ?? (await backgroundOf(layout)) ?? (await backgroundOf(master)) ?? { color: theme.get("lt1") ?? "#FFFFFF" }

    slides.push({
      title: titles.find(Boolean)?.slice(0, 300) ?? `Slide ${index + 1}`,
      background,
      elements,
    })
  }

  if (!slides.length) throw new Error("No visible slides were found in this deck.")

  return { aspect: slideW / slideH, slides, media, warnings: Array.from(warnings) }
}
