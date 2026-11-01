import { handleUpload, type HandleUploadBody } from "@vercel/blob/client"
import { NextResponse } from "next/server"
import { isSimulationAuthenticated } from "@/lib/simulation/auth"

const MEDIA_PATH = /^simulation\/presentations\/[a-z0-9-]{1,64}\/media\/[A-Za-z0-9._-]{1,160}$/

const ALLOWED_TYPES = [
  "image/png",
  "image/jpeg",
  "image/gif",
  "image/webp",
  "image/avif",
  "image/svg+xml",
  "video/mp4",
  "video/webm",
  "video/quicktime",
  "video/ogg",
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/msword",
  "application/vnd.ms-excel",
  "application/vnd.ms-powerpoint",
  "application/zip",
  "application/octet-stream",
  "text/plain",
  "text/csv",
  "text/markdown",
]

export async function POST(request: Request) {
  const body = (await request.json()) as HandleUploadBody
  try {
    const result = await handleUpload({
      body,
      request,
      // Checked here rather than for the whole route: Blob's signed completion callback arrives without the session cookie.
      onBeforeGenerateToken: async (pathname) => {
        if (!(await isSimulationAuthenticated())) throw new Error("Unauthorized")
        if (!MEDIA_PATH.test(pathname)) throw new Error("Invalid upload path")
        return {
          allowedContentTypes: ALLOWED_TYPES,
          maximumSizeInBytes: 500 * 1024 * 1024,
          addRandomSuffix: true,
          cacheControlMaxAge: 60 * 60 * 24 * 365,
        }
      },
      onUploadCompleted: async () => {},
    })
    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Upload failed" },
      { status: 400 },
    )
  }
}
