import { generateText, Output } from "ai"
import { NextResponse } from "next/server"
import { z } from "zod"
import { getPresentation } from "@/lib/simulation/store"
import { MODEL, SYSTEM } from "@/lib/simulation/generate"
import { PAGE_LAYOUTS, PageDraftSchema } from "@/lib/simulation/layouts"
import { isSimulationAuthenticated, unauthorizedResponse } from "@/lib/simulation/auth"

export const dynamic = "force-dynamic"
export const maxDuration = 60

const WritePageSchema = z.object({
  brief: z.string().trim().min(5).max(4000),
  layout: z.enum([...PAGE_LAYOUTS, "auto"]),
  reference: z.object({ name: z.string().max(200), text: z.string().max(20000) }).nullable(),
  current: z.object({ kicker: z.string().max(40), title: z.string().max(90), body: z.array(z.string().max(220)).max(6) }).nullable(),
  media: z.array(z.object({ kind: z.enum(["image", "video", "file"]), name: z.string().max(200) })).max(8),
})

export async function POST(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  if (!(await isSimulationAuthenticated())) return unauthorizedResponse()
  const { slug } = await params
  const parsed = WritePageSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) {
    return NextResponse.json({ error: "Describe what this page should say in at least a few words." }, { status: 400 })
  }
  const { brief, layout, reference, current, media } = parsed.data

  const deck = await getPresentation(slug)
  if (!deck) return NextResponse.json({ error: "Not found" }, { status: 404 })

  const sections = [
    `Write one page for the presentation "${deck.title}".`,
    deck.slides.length
      ? `Existing pages (don't repeat them):\n${deck.slides.map((s, i) => `${i + 1}. ${s.title}`).join("\n")}`
      : "This is the first page.",
    layout === "auto" ? "Pick the layout that best fits the brief." : `Use the "${layout}" layout.`,
    media.length
      ? `The page will show these attachments beside the text, so the copy can refer to them: ${media.map((m) => `${m.kind} "${m.name}"`).join(", ")}. Keep body text short since space is shared.`
      : "",
    current?.title ? `Current draft to improve:\n${JSON.stringify(current)}` : "",
    reference?.text ? `Source material from "${reference.name}" (use facts from here):\n${reference.text}` : "",
    `Brief:\n${brief}`,
  ]

  try {
    const { output } = await generateText({
      model: MODEL,
      system: SYSTEM,
      output: Output.object({ schema: PageDraftSchema }),
      prompt: sections.filter(Boolean).join("\n\n"),
    })
    return NextResponse.json(output)
  } catch (error) {
    console.error("[simulation] write page failed", error)
    return NextResponse.json({ error: "AI couldn't write this page. Try again or edit it by hand." }, { status: 502 })
  }
}
