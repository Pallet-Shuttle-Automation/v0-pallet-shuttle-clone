// Draft system model for the Freeman 4D Lite rack. The grid below is a placeholder
// until the real system map is supplied; replace LEVELS/ROWS/BAYS and FIXED_POINTS
// with the as-built layout. Live values will come from Ignition via Sparkplug B.

export const SPARKPLUG_GROUP = "Freeman"
export const SPARKPLUG_EDGE_NODE = "4DLite"
export const SPARKPLUG_DEVICE = "Shuttle01"

export const LEVELS = [1, 2, 3] as const
export const ROWS = 6
export const BAYS = 10

export type Level = (typeof LEVELS)[number]
export type LocationStatus = "empty" | "occupied" | "reserved" | "blocked"
export type FixedPointKind = "lift" | "charger" | "io"

export interface Pallet {
  lpn: string
  sku: string
  description: string
  storedAt: string
}

export interface StorageLocation {
  id: string
  level: Level
  row: number
  bay: number
  status: LocationStatus
  pallet: Pallet | null
}

export interface FixedPoint {
  kind: FixedPointKind
  label: string
  row: number
  bay: number
}

// Fixed points are present on every level at the same row/bay.
export const FIXED_POINTS: FixedPoint[] = [
  { kind: "io", label: "I/O", row: 1, bay: 1 },
  { kind: "lift", label: "Lift", row: 3, bay: 1 },
  { kind: "charger", label: "Chg", row: 6, bay: 1 },
]

export type ShuttleState = "Idle" | "Working" | "Charging" | "Faulted"

export interface ShuttleStatus {
  id: string
  state: ShuttleState
  batteryPct: number
  level: Level
  row: number
  bay: number
  autoIndexing: boolean
}

export const initialShuttle: ShuttleStatus = {
  id: SPARKPLUG_DEVICE,
  state: "Idle",
  batteryPct: 68,
  level: 1,
  row: 3,
  bay: 2,
  autoIndexing: true,
}

export function locationId(level: number, row: number, bay: number) {
  return `L${level}-R${String(row).padStart(2, "0")}-B${String(bay).padStart(2, "0")}`
}

export function fixedPointAt(row: number, bay: number) {
  return FIXED_POINTS.find((p) => p.row === row && p.bay === bay) ?? null
}

const SAMPLE_ITEMS = [
  ["FRM-10422", "Booth carpet roll, charcoal 10x20"],
  ["FRM-20817", "Aluminum truss segment 2m"],
  ["FRM-31005", "LED light bar kit"],
  ["FRM-40290", "Graphic panel crate 8ft"],
  ["FRM-51133", "Furniture pack, lounge set"],
  ["FRM-62740", "Pipe and drape bundle"],
  ["FRM-70318", "Counter module, white laminate"],
  ["FRM-88012", "AV cable case"],
] as const

// Deterministic pseudo-random seed so server and client render the same mock rack.
function seeded(n: number) {
  const x = Math.sin(n * 9301 + 49297) * 233280
  return x - Math.floor(x)
}

export function buildInitialLocations(): StorageLocation[] {
  const out: StorageLocation[] = []
  let i = 0
  for (const level of LEVELS) {
    for (let row = 1; row <= ROWS; row++) {
      for (let bay = 1; bay <= BAYS; bay++) {
        if (fixedPointAt(row, bay)) continue
        i++
        const r = seeded(i)
        const id = locationId(level, row, bay)
        if (r < 0.04) {
          out.push({ id, level, row, bay, status: "blocked", pallet: null })
        } else if (r < 0.55) {
          const [sku, description] = SAMPLE_ITEMS[i % SAMPLE_ITEMS.length]
          const day = 1 + (i % 27)
          out.push({
            id,
            level,
            row,
            bay,
            status: "occupied",
            pallet: {
              lpn: `LPN${String(100000 + i * 37).slice(-6)}`,
              sku,
              description,
              storedAt: `2026-11-${String(day).padStart(2, "0")}`,
            },
          })
        } else {
          out.push({ id, level, row, bay, status: "empty", pallet: null })
        }
      }
    }
  }
  return out
}

export type CommandType = "PutAway" | "Retrieve" | "SendToCharge" | "AutoIndexing"

export interface CommandRequest {
  type: CommandType
  locationId?: string
  enabled?: boolean
}

export interface CommandAck {
  ok: boolean
  commandId: string
  topic: string
  metric: string
  simulated: boolean
  error?: string
}

export function sparkplugTopic() {
  return `spBv1.0/${SPARKPLUG_GROUP}/DCMD/${SPARKPLUG_EDGE_NODE}/${SPARKPLUG_DEVICE}`
}
