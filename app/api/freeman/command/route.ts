import { NextResponse } from "next/server"
import { sparkplugTopic, type CommandAck, type CommandType } from "@/lib/freeman/system"

const LOCATION_PATTERN = /^L[1-9]-R\d{2}-B\d{2}$/

const METRICS: Record<CommandType, string> = {
  PutAway: "Commands/PutAway",
  Retrieve: "Commands/Retrieve",
  SendToCharge: "Commands/SendToCharge",
  AutoIndexing: "Commands/AutoIndexing",
}

export async function POST(req: Request) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 })
  }

  const { type, locationId, enabled } = (body ?? {}) as Record<string, unknown>
  if (typeof type !== "string" || !(type in METRICS)) {
    return NextResponse.json({ ok: false, error: "Unknown command" }, { status: 400 })
  }
  const command = type as CommandType

  if ((command === "PutAway" || command === "Retrieve") &&
      (typeof locationId !== "string" || !LOCATION_PATTERN.test(locationId))) {
    return NextResponse.json({ ok: false, error: "Invalid location" }, { status: 400 })
  }
  if (command === "AutoIndexing" && typeof enabled !== "boolean") {
    return NextResponse.json({ ok: false, error: "Missing enabled flag" }, { status: 400 })
  }

  // Simulated acknowledgement until the Ignition Sparkplug B gateway endpoint is wired up.
  // The topic/metric returned here is what the gateway will publish as a DCMD.
  const ack: CommandAck = {
    ok: true,
    commandId: crypto.randomUUID().slice(0, 8).toUpperCase(),
    topic: sparkplugTopic(),
    metric: METRICS[command],
    simulated: true,
  }
  return NextResponse.json(ack)
}
