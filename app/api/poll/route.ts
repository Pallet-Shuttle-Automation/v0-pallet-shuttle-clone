import { NextRequest, NextResponse } from "next/server"

export async function GET(req: NextRequest) {
  try {
    const secret = process.env.DIRECT_LINE_SECRET
    if (!secret) {
      return NextResponse.json(
        { error: "Direct Line secret is not configured" },
        { status: 500 }
      )
    }

    const { searchParams } = new URL(req.url)
    const conversationId = searchParams.get("conversationId")
    const watermark = searchParams.get("watermark")

    if (!conversationId) {
      return NextResponse.json(
        { error: "conversationId is required" },
        { status: 400 }
      )
    }

    let url = `https://directline.botframework.com/v3/directline/conversations/${conversationId}/activities`
    if (watermark) url += `?watermark=${encodeURIComponent(watermark)}`

    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${secret}`,
      },
    })

    if (!res.ok) {
      const text = await res.text()
      return NextResponse.json(
        { error: "Failed to poll activities", detail: text },
        { status: res.status }
      )
    }

    const data = await res.json()

    // Find the latest bot message.
    // Direct Line v3 sets from.role === "bot" on token-initiated conversations;
    // some channels use from.id !== "user" instead — we accept both.
    const botActivities = (data.activities ?? []).filter(
      (a: { type: string; from?: { id?: string; role?: string }; text?: string }) =>
        a.type === "message" &&
        a.text &&
        (a.from?.role === "bot" || (a.from?.id != null && a.from.id !== "user"))
    )

    if (botActivities.length === 0) {
      return NextResponse.json({ text: null, watermark: data.watermark ?? null })
    }

    const latest = botActivities[botActivities.length - 1]
    return NextResponse.json({
      text: latest.text,
      watermark: data.watermark ?? null,
    })
  } catch (err) {
    console.error("[poll] Error:", err)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
