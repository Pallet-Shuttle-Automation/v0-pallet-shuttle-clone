import { generateText, Output } from "ai"
import { z } from "zod"
import { getPresentation, presentationExists, savePresentation } from "./store"
import { SlideContentSchema, renderSlide, type SlideContent } from "./layouts"
import type { Presentation } from "./types"

// Free-tier AI Gateway accounts can't use premium models; switch to a stronger one after adding credits.
export const MODEL = "openai/gpt-5-mini"

export const SYSTEM = `You write slide decks for Pallet Shuttle, a warehouse automation company (pallet shuttles, AGVs, robotics, AI-driven simulation and digital twins).
Write clear, specific, professional content for business audiences. Keep slides scannable: short headings, concise points, no filler.
Never invent precise statistics, customer names or prices that are not in the brief; use qualitative wording instead.`

const OutlineSchema = z.object({
  title: z.string().max(80).describe("Deck title, under 8 words"),
  slides: z
    .array(
      z.object({
        layout: SlideContentSchema.shape.layout,
        heading: z.string().max(90),
        purpose: z.string().max(240).describe("What this slide must communicate"),
      }),
    )
    .min(3)
    .max(16),
})

class DeckDeletedError extends Error {}

function failMessage(error: unknown) {
  const message = error instanceof Error ? error.message : String(error)
  return message.slice(0, 300) || "Generation failed"
}

export async function runGeneration(slug: string, prompt: string, slideCount: number) {
  let deck = await getPresentation(slug)
  if (!deck?.generation) return
  const generation = deck.generation

  const save = async (next: Presentation) => {
    if (!(await presentationExists(slug))) throw new DeckDeletedError()
    deck = await savePresentation(next)
    return deck
  }

  try {
    const { output: outline } = await generateText({
      model: MODEL,
      system: SYSTEM,
      output: Output.object({ schema: OutlineSchema }),
      prompt: `Plan a ${slideCount}-slide presentation. Start with a "title" slide and end with a "closing" slide; vary the layouts in between.

Brief:
${prompt}`,
    })

    const plan = outline.slides.slice(0, slideCount)
    await save({
      ...deck,
      title: outline.title || deck.title,
      generation: { ...generation, total: plan.length, done: 0 },
    })

    const written: SlideContent[] = []
    for (const [i, item] of plan.entries()) {
      const { output: content } = await generateText({
        model: MODEL,
        system: SYSTEM,
        output: Output.object({ schema: SlideContentSchema }),
        prompt: `Write slide ${i + 1} of ${plan.length} for the deck "${outline.title}".

Brief:
${prompt}

Full outline:
${plan.map((s, n) => `${n + 1}. [${s.layout}] ${s.heading} — ${s.purpose}`).join("\n")}

Already written (avoid repeating these points):
${written.map((s, n) => `${n + 1}. ${s.title}`).join("\n") || "none"}

Use the "${item.layout}" layout and cover: ${item.purpose}`,
      })
      written.push(content)

      // Build on the in-memory deck: Blob reads are CDN-cached and can return a stale manifest,
      // which would drop earlier slides. Editing is locked while generating, so this copy is authoritative.
      await save({
        ...deck,
        slides: [...deck.slides, renderSlide(content, `ai-${Date.now().toString(36)}-${i}`)],
        generation: { ...generation, total: plan.length, done: i + 1 },
      })
    }

    await save({ ...deck, generation: { ...generation, state: "done", total: plan.length, done: plan.length } })
  } catch (error) {
    if (error instanceof DeckDeletedError) return
    console.error("[simulation] generation failed", error)
    await save({
      ...deck,
      generation: { ...(deck.generation ?? generation), state: "failed", error: failMessage(error) },
    }).catch(() => undefined)
  }
}
