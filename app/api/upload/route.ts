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

    console.log("[Upload API] Processing file:", file.name, "Type:", file.type, "Size:", file.size)

    const buffer = await file.arrayBuffer()
    console.log("[Upload API] File buffer created, size:", buffer.byteLength)

    const result = await uploadToBlobStorage(
      buffer,
      file.name,
      file.type
    )

    console.log("[Upload API] File uploaded successfully:", result.url)

    return NextResponse.json({
      url: result.url,
      filename: result.filename,
    })
  } catch (error) {
    console.error("[Upload API] Error:", error)
    const errorMessage = error instanceof Error ? error.message : "Unknown error"
    return NextResponse.json(
      { error: "Failed to upload file", details: errorMessage },
      { status: 500 }
    )
  }
}
