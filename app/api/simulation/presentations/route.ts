import { NextResponse } from "next/server"
import { z } from "zod"
import { createPresentation, listPresentations } from "@/lib/simulation/store"
import { isSimulationAuthenticated, unauthorizedResponse } from "@/lib/simulation/auth"

export const dynamic = "force-dynamic"

export async function GET() {
  if (!(await isSimulationAuthenticated())) return unauthorizedResponse()
  try {
    return NextResponse.json(await listPresentations())
  } catch (error) {
    console.error("[simulation] list failed", error)
    return NextResponse.json({ error: "Could not load presentations" }, { status: 500 })
  }
}

const CreateSchema = z.object({ title: z.string().trim().min(1).max(120) })

export async function POST(request: Request) {
  if (!(await isSimulationAuthenticated())) return unauthorizedResponse()
  const parsed = CreateSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) {
    return NextResponse.json({ error: "A presentation name is required" }, { status: 400 })
  }
  try {
    return NextResponse.json(await createPresentation(parsed.data.title), { status: 201 })
  } catch (error) {
    console.error("[simulation] create failed", error)
    return NextResponse.json({ error: "Could not create presentation" }, { status: 500 })
  }
}
