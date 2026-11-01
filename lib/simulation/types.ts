import { z } from "zod"

const percent = z.number().min(-200).max(400)
const color = z.string().regex(/^#[0-9a-fA-F]{6}$/)
const url = z.string().url().max(2048)

const TextRunSchema = z.object({
  text: z.string().max(5000),
  size: z.number().min(0.1).max(40),
  bold: z.boolean().optional(),
  italic: z.boolean().optional(),
  underline: z.boolean().optional(),
  color: color.optional(),
})

const ParagraphSchema = z.object({
  align: z.enum(["left", "center", "right", "justify"]),
  runs: z.array(TextRunSchema).max(200),
  bullet: z.boolean().optional(),
  level: z.number().int().min(0).max(8).optional(),
})

const box = { x: percent, y: percent, w: percent, h: percent }

const SlideElementSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("image"),
    ...box,
    src: url,
    fit: z.enum(["fill", "contain", "cover"]).optional(),
    backdrop: z.boolean().optional(),
    rotation: z.number().optional(),
    crop: z
      .object({ l: z.number(), t: z.number(), r: z.number(), b: z.number() })
      .optional(),
  }),
  z.object({
    type: z.literal("video"),
    ...box,
    src: url,
    poster: url.optional(),
    fit: z.enum(["fill", "contain", "cover"]).optional(),
  }),
  z.object({
    type: z.literal("file"),
    ...box,
    src: url,
    name: z.string().min(1).max(200),
    size: z.number().int().nonnegative().optional(),
  }),
  z.object({
    type: z.literal("text"),
    ...box,
    paragraphs: z.array(ParagraphSchema).max(200),
    anchor: z.enum(["top", "middle", "bottom"]).optional(),
    fill: color.optional(),
    rotation: z.number().optional(),
  }),
  z.object({
    type: z.literal("shape"),
    ...box,
    fill: color,
    rounded: z.boolean().optional(),
    ellipse: z.boolean().optional(),
    rotation: z.number().optional(),
  }),
])

export const SlideSchema = z.object({
  id: z.string().min(1).max(64),
  title: z.string().max(300),
  background: z
    .object({ color: color.optional(), image: url.optional() })
    .optional(),
  elements: z.array(SlideElementSchema).max(300),
  duration: z.number().int().min(2).max(600).optional(),
})

export const TRANSITIONS = ["fade", "slide", "zoom"] as const

const GenerationSchema = z.object({
  state: z.enum(["running", "done", "failed"]),
  prompt: z.string().max(4000),
  total: z.number().int().min(0).max(50),
  done: z.number().int().min(0).max(50),
  error: z.string().max(500).optional(),
  startedAt: z.string(),
})

export const PresentationSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]{1,64}$/),
  title: z.string().min(1).max(120),
  aspect: z.number().min(0.3).max(4),
  interval: z.number().int().min(2).max(600),
  transition: z.enum(TRANSITIONS),
  slides: z.array(SlideSchema).max(500),
  // Decks saved before drafts existed have no status and are treated as published.
  status: z.enum(["draft", "published"]).optional(),
  publishedAt: z.string().optional(),
  generation: GenerationSchema.optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
})

export type Generation = z.infer<typeof GenerationSchema>

// A run that never reported back (e.g. the function was stopped) shouldn't lock the deck forever.
const STALE_GENERATION_MS = 8 * 60 * 1000

export function generationState(g: Generation | undefined): Generation["state"] | undefined {
  if (!g) return undefined
  if (g.state === "running" && Date.now() - new Date(g.startedAt).getTime() > STALE_GENERATION_MS) return "failed"
  return g.state
}

export const isPublished = (p: { status?: "draft" | "published" }) => p.status !== "draft"

export const PresentationUpdateSchema = PresentationSchema.pick({
  title: true,
  aspect: true,
  interval: true,
  transition: true,
  slides: true,
})

export type TextRun = z.infer<typeof TextRunSchema>
export type Paragraph = z.infer<typeof ParagraphSchema>
export type SlideElement = z.infer<typeof SlideElementSchema>
export type Slide = z.infer<typeof SlideSchema>
export type Presentation = z.infer<typeof PresentationSchema>
export type PresentationUpdate = z.infer<typeof PresentationUpdateSchema>

export type PresentationSummary = {
  slug: string
  title: string
  slideCount: number
  aspect: number
  firstSlide: Slide | null
  updatedAt: string
  published: boolean
  generating: boolean
}

export const SLUG_PATTERN = /^[a-z0-9-]{1,64}$/

export function slugify(title: string) {
  return (
    title
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 56) || "presentation"
  )
}

export const viewerPath = (slug: string) => `/simulation/view/${slug}`
export const editorPath = (slug: string) => `/simulation/slides/${slug}`
export const mediaFolder = (slug: string) => `simulation/presentations/${slug}/media/`
