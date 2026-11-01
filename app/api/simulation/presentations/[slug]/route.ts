import { NextResponse } from "next/server"
import { PresentationUpdateSchema, isPublished } from "@/lib/simulation/types"
import {
  deletePresentation,
  getPresentation,
  updatePresentation,
} from "@/lib/simulation/store"
import { isSimulationAuthenticated, unauthorizedResponse } from "@/lib/simulation/auth"

export const dynamic = "force-dynamic"

type Context = { params: Promise<{ slug: string }> }

export async function GET(_request: Request, { params }: Context) {
  const { slug } = await params
  const presentation = await getPresentation(slug)
  if (!presentation || (!isPublished(presentation) && !(await isSimulationAuthenticated()))) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }
  return NextResponse.json(presentation)
}

export async function PUT(request: Request, { params }: Context) {
  if (!(await isSimulationAuthenticated())) return unauthorizedResponse()
  const { slug } = await params
  const parsed = PresentationUpdateSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid presentation data" }, { status: 400 })
  }
  try {
    const updated = await updatePresentation(slug, parsed.data)
    if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 })
    return NextResponse.json(updated)
  } catch (error) {
    console.error("[simulation] update failed", error)
    return NextResponse.json({ error: "Could not save presentation" }, { status: 500 })
  }
}

export async function DELETE(_request: Request, { params }: Context) {
  if (!(await isSimulationAuthenticated())) return unauthorizedResponse()
  const { slug } = await params
  try {
    await deletePresentation(slug)
    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error("[simulation] delete failed", error)
    return NextResponse.json({ error: "Could not delete presentation" }, { status: 500 })
  }
}
