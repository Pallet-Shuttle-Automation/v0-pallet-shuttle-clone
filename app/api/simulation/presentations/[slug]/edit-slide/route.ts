import { generateText } from "ai"
import { NextResponse } from "next/server"
import { z } from "zod"
import { getPresentation } from "@/lib/simulation/store"
import { MODEL, SYSTEM } from "@/lib/simulation/generate"
import { SlideSchema, type Slide } from "@/lib/simulation/types"
import { isSimulationAuthenticated, unauthorizedResponse } from "@/lib/simulation/auth"

export const dynamic = "force-dynamic"
export const maxDuration = 60

const EditSlideSchema = z.object({
  slideId: z.string().min(1).max(64),
  instruction: z.string().trim().min(3).max(2000),
})

const FORMAT = `A slide is JSON: { "id", "title", "background"?: { "color"?: "#rrggbb", "image"?: url }, "elements": [...], "duration"? }.
Every element has a box x, y, w, h in percent of the slide (0-100, top-left origin). Element types:
- { "type": "text", box, "paragraphs": [{ "align": "left"|"center"|"right"|"justify", "runs": [{ "text", "size", "bold"?, "italic"?, "underline"?, "color"?: "#rrggbb" }], "bullet"?, "level"? }], "anchor"?: "top"|"middle"|"bottom", "fill"?: "#rrggbb", "rotation"? }
  "size" is the font size in percent of slide height (title ~6-9, body ~3-4.5).
- { "type": "shape", box, "fill": "#rrggbb", "rounded"?, "ellipse"?, "rotation"? }
- { "type": "image", box, "src", "fit"?: "fill"|"contain"|"cover", "backdrop"?, "rotation"?, "crop"? }
- { "type": "video", box, "src", "poster"?, "fit"? }
- { "type": "file", box, "src", "name", "size"? }
Elements are drawn in array order (later ones on top).`

function extractJson(text: string) {
  const start = text.indexOf("{")
  const end = text.lastIndexOf("}")
  if (start < 0 || end <= start) throw new Error("No JSON object in response")
  return JSON.parse(text.slice(start, end + 1))
}

function mediaSources(slide: Slide) {
  const srcs = new Set<string>()
  if (slide.background?.image) srcs.add(slide.background.image)
  for (const el of slide.elements) {
    if (el.type === "image" || el.type === "video" || el.type === "file") srcs.add(el.src)
    if (el.type === "video" && el.poster) srcs.add(el.poster)
  }
  return srcs
}

// The model may only rearrange media that is already on the slide; anything it invents is dropped.
function keepKnownMedia(next: Slide, original: Slide): Slide {
  const known = mediaSources(original)
  const elements = next.elements.filter((el) => {
    if (el.type === "image" || el.type === "video" || el.type === "file") return known.has(el.src)
    return true
  }).map((el) => (el.type === "video" && el.poster && !known.has(el.poster) ? { ...el, poster: undefined } : el))
  const background = next.background
    ? { ...next.background, image: next.background.image && known.has(next.background.image) ? next.background.image : undefined }
    : undefined
  return { ...next, id: original.id, duration: original.duration, background, elements }
}

export async function POST(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  if (!(await isSimulationAuthenticated())) return unauthorizedResponse()
  const { slug } = await params
  const parsed = EditSlideSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) {
    return NextResponse.json({ error: "Describe the change you want in a few words." }, { status: 400 })
  }
  const { slideId, instruction } = parsed.data

  const deck = await getPresentation(slug)
  if (!deck) return NextResponse.json({ error: "Not found" }, { status: 404 })
  const original = deck.slides.find((s) => s.id === slideId)
  if (!original) return NextResponse.json({ error: "That page no longer exists. Refresh and try again." }, { status: 404 })

  const pageNumber = deck.slides.indexOf(original) + 1
  const prompt = [
    `You are editing page ${pageNumber} of ${deck.slides.length} in the presentation "${deck.title}" (aspect ratio ${deck.aspect.toFixed(2)}:1).`,
    FORMAT,
    "Apply the requested change and return the COMPLETE updated slide as a single JSON object, with no commentary or code fences.",
    "Keep everything the request doesn't mention unchanged. Reuse existing media src URLs exactly; never invent new URLs. Keep text inside the slide (boxes within 0-100) and readable against its background.",
    `Current slide:\n${JSON.stringify(original)}`,
    `Requested change:\n${instruction}`,
  ].join("\n\n")

  let lastError = ""
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const { text } = await generateText({
        model: MODEL,
        system: SYSTEM,
        prompt: attempt === 0 ? prompt : `${prompt}\n\nYour previous answer was invalid (${lastError}). Return only valid slide JSON.`,
      })
      const result = SlideSchema.safeParse({ ...extractJson(text), id: original.id })
      if (!result.success) {
        lastError = result.error.issues.slice(0, 3).map((i) => `${i.path.join(".")}: ${i.message}`).join("; ")
        continue
      }
      return NextResponse.json({ slide: keepKnownMedia(result.data, original) })
    } catch (error) {
      lastError = error instanceof Error ? error.message : "unknown error"
      console.error("[simulation] edit slide failed", error)
    }
  }
  return NextResponse.json({ error: "AI couldn't apply that change. Try rephrasing it." }, { status: 502 })
}
