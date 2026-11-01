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

export function renderSlide(content: SlideContent, id: string): Slide {
  return {
    id,
    title: content.title,
    background: { color: THEME.background },
    elements: build(content),
  }
}
