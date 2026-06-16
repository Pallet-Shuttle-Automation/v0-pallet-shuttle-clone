import { NextRequest, NextResponse } from "next/server"
import { uploadToBlobStorage } from "@/lib/blob-upload"

export const runtime = "nodejs"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    const buffer = await file.arrayBuffer()
    const result = await uploadToBlobStorage(
      buffer,
      file.name,
      file.type
    )

    return NextResponse.json({
      url: result.url,
      filename: result.filename,
    })
  } catch (error) {
    console.error("[Upload API] Error:", error)
    return NextResponse.json(
      { error: "Failed to upload file" },
      { status: 500 }
    )
  }
}
