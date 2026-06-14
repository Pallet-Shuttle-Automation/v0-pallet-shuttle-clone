import { put } from "@vercel/blob"
import { type NextRequest, NextResponse } from "next/server"

export const runtime = "nodejs"

// 25 MB per-file limit
const MAX_BYTES = 25 * 1024 * 1024

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File | null

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: `"${file.name}" exceeds the 25 MB limit.` }, { status: 413 })
    }

    // Namespace uploads by date so files stay organized in the store.
    const datePrefix = new Date().toISOString().slice(0, 10)
    const safeName = file.name.replace(/[^a-z0-9.\-_]/gi, "_")
    const pathname = `rfi-uploads/${datePrefix}/${Date.now()}-${safeName}`

    // Private store — confidential project files, not publicly accessible.
    const blob = await put(pathname, file, {
      access: "private",
      addRandomSuffix: false,
    })

    return NextResponse.json({
      pathname: blob.pathname,
      name: file.name,
      size: file.size,
    })
  } catch (error) {
    console.error("[RFI] Upload error:", error)
    return NextResponse.json({ error: "Upload failed" }, { status: 500 })
  }
}
