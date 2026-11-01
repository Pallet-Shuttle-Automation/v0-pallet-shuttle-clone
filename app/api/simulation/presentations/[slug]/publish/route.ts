import { NextResponse } from "next/server"
import { z } from "zod"
import { setPublished } from "@/lib/simulation/store"
import { isSimulationAuthenticated, unauthorizedResponse } from "@/lib/simulation/auth"

export const dynamic = "force-dynamic"

const PublishSchema = z.object({ published: z.boolean() })

export async function POST(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  if (!(await isSimulationAuthenticated())) return unauthorizedResponse()
  const { slug } = await params
  const parsed = PublishSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 })
  try {
    const updated = await setPublished(slug, parsed.data.published)
    if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 })
    return NextResponse.json(updated)
  } catch (error) {
    console.error("[simulation] publish failed", error)
    return NextResponse.json({ error: "Could not update publish status" }, { status: 500 })
  }
}
