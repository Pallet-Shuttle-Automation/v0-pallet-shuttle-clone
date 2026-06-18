import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  try {
    const secret = process.env.DIRECT_LINE_SECRET
    if (!secret) {
      return NextResponse.json(
        { error: "Direct Line secret is not configured" },
        { status: 500 }
      )
    }

    const res = await fetch(
      "https://directline.botframework.com/v3/directline/conversations",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${secret}`,
          "Content-Type": "application/json",
        },
      }
    )

    if (!res.ok) {
      const text = await res.text()
      return NextResponse.json(
        { error: "Failed to start conversation", detail: text },
        { status: res.status }
      )
    }

    const data = await res.json()
    return NextResponse.json({ conversationId: data.conversationId })
  } catch (err) {
    console.error("[directline] Error:", err)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
