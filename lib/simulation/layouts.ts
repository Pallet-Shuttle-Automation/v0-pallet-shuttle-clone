import { z } from "zod"
import type { Paragraph, Slide, SlideElement } from "./types"

const line = z.string().max(220)

export const SlideContentSchema = z.object({
  layout: z
    .enum(["title", "bullets", "two-column", "stats", "statement", "closing"])
    .describe(
      "title: opening slide. bullets: heading with 3-6 points. two-column: compare or pair two ideas. stats: 2-4 key figures. statement: one bold sentence or quote. closing: summary or call to action.",
    ),
  kicker: z.string().max(40).describe("Short uppercase eyebrow label, 1-3 words"),
  title: z.string().max(90).describe("Slide heading, under 10 words"),
  // OpenAI strict structured output requires every key, so unused fields are null rather than omitted.
  subtitle: z.string().max(200).nullable().describe("Supporting line for title, statement and closing slides, else null"),
  bullets: z.array(line).max(6).nullable().describe("For bullets layout: concise points, under 16 words each, else null"),
  columns: z
    .array(z.object({ heading: z.string().max(50), bullets: z.array(line).max(4) }))
    .max(2)
    .nullable()
    .describe("For two-column layout: exactly two columns, else null"),
  stats: z
    .array(z.object({ value: z.string().max(12), label: z.string().max(60) }))
    .max(4)
    .nullable()
    .describe("For stats layout: short figures like '40%' or '3x' with a label. Only use figures given in or implied by the brief."),
})

export type SlideContent = z.infer<typeof SlideContentSchema>

const THEME = {
  background: "#121A28",
  panel: "#1C2638",
  text: "#F3F5F9",
  muted: "#A2ACBC",
  accent: "#F07A2B",
}

type Box = { x: number; y: number; w: number; h: number }

const text = (
  box: Box,
  paragraphs: Paragraph[],
  anchor: "top" | "middle" | "bottom" = "top",
): SlideElement => ({ type: "text", ...box, paragraphs, anchor })

const para = (
  value: string,
  size: number,
  opts: { color?: string; bold?: boolean; align?: Paragraph["align"]; bullet?: boolean } = {},
): Paragraph => ({
  align: opts.align ?? "left",
  bullet: opts.bullet || undefined,
  runs: [{ text: value, size, bold: opts.bold || undefined, color: opts.color ?? THEME.text }],
})

const shape = (box: Box, fill: string, rounded = false): SlideElement => ({ type: "shape", ...box, fill, rounded: rounded || undefined })

const kicker = (value: string, box: Box, align: Paragraph["align"] = "left") =>
  text(box, [para(value.toUpperCase(), 1.3, { color: THEME.accent, bold: true, align })])

function header(c: SlideContent): SlideElement[] {
  return [
    kicker(c.kicker, { x: 6, y: 7, w: 88, h: 6 }),
    text({ x: 6, y: 12, w: 88, h: 14 }, [para(c.title, 3.4, { bold: true })]),
    shape({ x: 6.6, y: 27, w: 5, h: 0.8 }, THEME.accent),
  ]
}

function build(c: SlideContent): SlideElement[] {
  switch (c.layout) {
    case "title":
      return [
        shape({ x: 0, y: 0, w: 1.2, h: 100 }, THEME.accent),
        kicker(c.kicker, { x: 8, y: 26, w: 80, h: 6 }),
        text({ x: 8, y: 32, w: 80, h: 30 }, [para(c.title, 5.4, { bold: true })], "bottom"),
        shape({ x: 8.6, y: 64, w: 7, h: 0.9 }, THEME.accent),
        text({ x: 8, y: 68, w: 70, h: 20 }, [para(c.subtitle ?? "", 2, { color: THEME.muted })]),
      ]
    case "closing":
      return [
        kicker(c.kicker, { x: 10, y: 24, w: 80, h: 6 }, "center"),
        text({ x: 10, y: 30, w: 80, h: 26 }, [para(c.title, 4.6, { bold: true, align: "center" })], "middle"),
        shape({ x: 46, y: 59, w: 8, h: 0.9 }, THEME.accent),
        text({ x: 14, y: 63, w: 72, h: 22 }, [para(c.subtitle ?? "", 2, { color: THEME.muted, align: "center" })]),
      ]
    case "statement":
      return [
        shape({ x: 8, y: 22, w: 0.8, h: 46 }, THEME.accent),
        kicker(c.kicker, { x: 11, y: 16, w: 80, h: 6 }),
        text({ x: 11, y: 22, w: 80, h: 46 }, [para(c.title, 4.2, { bold: true })], "middle"),
        text({ x: 11, y: 72, w: 76, h: 16 }, [para(c.subtitle ?? "", 1.9, { color: THEME.muted })]),
      ]
    case "two-column": {
      const cols = (c.columns ?? []).slice(0, 2)
      return [
        ...header(c),
        ...cols.flatMap((col, i) => {
          const x = 6 + i * 45
          return [
            shape({ x, y: 33, w: 43, h: 58 }, THEME.panel, true),
            text({ x: x + 2, y: 36, w: 39, h: 52 }, [
              para(col.heading, 2.1, { bold: true, color: THEME.accent }),
              ...col.bullets.map((b) => para(b, 1.75, { bullet: true })),
            ]),
          ]
        }),
      ]
    }
    case "stats": {
      const stats = (c.stats ?? []).slice(0, 4)
      const gap = 2
      const w = (88 - gap * (stats.length - 1)) / Math.max(stats.length, 1)
      return [
        ...header(c),
        ...stats.flatMap((s, i) => {
          const x = 6 + i * (w + gap)
          return [
            shape({ x, y: 38, w, h: 44 }, THEME.panel, true),
            text({ x: x + 1.5, y: 42, w: w - 3, h: 36 }, [
              para(s.value, 5, { bold: true, color: THEME.accent }),
              para(s.label, 1.7, { color: THEME.muted }),
            ], "middle"),
          ]
        }),
      ]
    }
    default:
      return [
        ...header(c),
        text({ x: 6, y: 33, w: 86, h: 60 }, (c.bullets ?? []).map((b) => para(b, 2.1, { bullet: true }))),
      ]
  }
}

export const PAGE_LAYOUTS = ["title", "bullets", "statement", "closing"] as const

export const PageDraftSchema = z.object({
  layout: z
    .enum(PAGE_LAYOUTS)
    .describe("title: opening page. bullets: heading with 3-6 points. statement: one bold sentence. closing: summary or call to action."),
  kicker: z.string().max(40).describe("Short uppercase eyebrow label, 1-3 words"),
  title: z.string().max(90).describe("Page heading, under 10 words"),
  body: z
    .array(line)
    .max(6)
    .describe("bullets layout: 3-6 concise points under 16 words each. Other layouts: zero or one supporting sentence."),
})

export type PageDraft = z.infer<typeof PageDraftSchema>
export type PageMedia = { kind: "image" | "video" | "file"; src: string; name: string; size?: number }

export const MAX_PAGE_VISUALS = 4
export const MAX_PAGE_FILES = 4

const draftToContent = (d: PageDraft): SlideContent => ({
  layout: d.layout,
  kicker: d.kicker,
  title: d.title,
  subtitle: d.layout === "bullets" ? null : d.body.join(" ") || null,
  bullets: d.layout === "bullets" ? d.body : null,
  columns: null,
  stats: null,
})

function gridBoxes(n: number, area: Box, gap = 2): Box[] {
  const { x, y, w, h } = area
  const half = (size: number) => (size - gap) / 2
  if (n <= 1) return [area]
  if (n === 2) return [{ x, y, w, h: half(h) }, { x, y: y + half(h) + gap, w, h: half(h) }]
  const cell = (col: number, row: number, span = 1): Box => ({
    x: x + col * (half(w) + gap),
    y: y + row * (half(h) + gap),
    w: span === 2 ? w : half(w),
    h: half(h),
  })
  return n === 3 ? [cell(0, 0, 2), cell(0, 1), cell(1, 1)] : [cell(0, 0), cell(1, 0), cell(0, 1), cell(1, 1)]
}

/** Builds a single authored page. With media attached, text sits on the left and media fills the right. */
export function renderPage(draft: PageDraft, media: PageMedia[], id: string): Slide {
  const visuals = media.filter((m) => m.kind !== "file").slice(0, MAX_PAGE_VISUALS)
  const files = media.filter((m) => m.kind === "file").slice(0, MAX_PAGE_FILES)
  const title = draft.title.trim() || "Untitled page"
  if (!visuals.length && !files.length) return renderSlide({ ...draftToContent(draft), title }, id)

  const elements: SlideElement[] = [
    kicker(draft.kicker, { x: 6, y: 10, w: 40, h: 6 }),
    text({ x: 6, y: 16, w: 40, h: 26 }, [para(title, draft.layout === "title" ? 3.4 : 2.8, { bold: true })], "bottom"),
    shape({ x: 6.6, y: 45, w: 5, h: 0.8 }, THEME.accent),
    text(
      { x: 6, y: 49, w: 40, h: 43 },
      draft.layout === "bullets"
        ? draft.body.map((b) => para(b, 1.6, { bullet: true }))
        : draft.body.length
          ? [para(draft.body.join(" "), 1.7, { color: THEME.muted })]
          : [],
    ),
  ]

  const right = { x: 50, w: 44 }
  if (visuals.length) {
    const visualBottom = files.length ? 70 : 90
    gridBoxes(visuals.length, { ...right, y: 10, h: visualBottom - 10 }).forEach((b, i) => {
      const m = visuals[i]
      elements.push(shape(b, THEME.panel, true))
      elements.push(
        m.kind === "image"
          ? { type: "image", ...b, src: m.src, fit: "cover" }
          : { type: "video", ...b, src: m.src, fit: "contain" },
      )
    })
    const rows = files.length > 2 ? 2 : 1
    const h = rows === 2 ? 8 : 14
    files.forEach((f, i) => {
      const perRow = Math.min(files.length, 2)
      const w = (right.w - 2 * (perRow - 1)) / perRow
      elements.push({ type: "file", x: right.x + (i % 2) * (w + 2), y: 74 + Math.floor(i / 2) * (h + 2), w, h, src: f.src, name: f.name, size: f.size })
    })
  } else {
    const h = 13
    const total = files.length * h + (files.length - 1) * 3
    const top = 50 - total / 2
    files.forEach((f, i) => {
      elements.push({ type: "file", ...right, y: top + i * (h + 3), h, src: f.src, name: f.name, size: f.size })
    })
  }

  return { id, title, background: { color: THEME.background }, elements }
}

export function renderSlide(content: SlideContent, id: string): Slide {
  return {
    id,
    title: content.title,
    background: { color: THEME.background },
    elements: build(content),
  }
}
