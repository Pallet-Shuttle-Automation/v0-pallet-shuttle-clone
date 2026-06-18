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

    const body = await req.json()
    const { conversationId, message } = body

    if (!conversationId || !message) {
      return NextResponse.json(
        { error: "conversationId and message are required" },
        { status: 400 }
      )
    }

    const res = await fetch(
      `https://directline.botframework.com/v3/directline/conversations/${conversationId}/activities`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${secret}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: "message",
          from: { id: "user" },
          text: message,
        }),
      }
    )

    if (!res.ok) {
      const text = await res.text()
      return NextResponse.json(
        { error: "Failed to send message", detail: text },
        { status: res.status }
      )
    }

    const data = await res.json()
    return NextResponse.json({ id: data.id })
  } catch (err) {
    console.error("[send] Error:", err)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
