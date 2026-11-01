import { after, NextResponse } from "next/server"
import { z } from "zod"
import { createPresentation } from "@/lib/simulation/store"
import { runGeneration } from "@/lib/simulation/generate"
import { isSimulationAuthenticated, unauthorizedResponse } from "@/lib/simulation/auth"

export const dynamic = "force-dynamic"
// Slides are written one at a time after the response is sent; this bounds that background work.
export const maxDuration = 300

const GenerateSchema = z.object({
  prompt: z.string().trim().min(10).max(4000),
  slideCount: z.number().int().min(2).max(12),
})

export async function POST(request: Request) {
  if (!(await isSimulationAuthenticated())) return unauthorizedResponse()
  const parsed = GenerateSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) {
    return NextResponse.json({ error: "Describe the presentation in at least a sentence." }, { status: 400 })
  }
  const { prompt, slideCount } = parsed.data

  try {
    const provisionalTitle = prompt.split(/[.\n]/)[0].slice(0, 60).trim() || "AI presentation"
    const deck = await createPresentation(provisionalTitle, {
      status: "draft",
      generation: { state: "running", prompt, total: slideCount, done: 0, startedAt: new Date().toISOString() },
    })
    after(() => runGeneration(deck.slug, prompt, slideCount))
    return NextResponse.json(deck, { status: 202 })
  } catch (error) {
    console.error("[simulation] generate start failed", error)
    return NextResponse.json({ error: "Could not start generation" }, { status: 500 })
  }
}
