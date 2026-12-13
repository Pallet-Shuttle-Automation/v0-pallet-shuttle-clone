import type { Floor } from "@/lib/freeman/control"

export type ShuttleStatus = "idle" | "working" | "to-charger" | "charging" | "paused" | "fault"

export interface Shuttle {
  id: string
  floor: Floor
  /** 0 = at the charger dock, otherwise the storage row the shuttle is in. */
  row: number
  battery: number
  status: ShuttleStatus
  task: string | null
  carrying: boolean
}

export const BATTERY_LOW = 30
export const BATTERY_CRITICAL = 15
export const BATTERY_FULL = 100

export const ROWS_PER_FLOOR: Record<Floor, number> = { second: 7, first: 6 }
export const CHARGER_FOR_FLOOR: Record<Floor, string> = { second: "C2", first: "C1" }

export const STATUS_LABEL: Record<ShuttleStatus, string> = {
  idle: "Idle",
  working: "Working",
  "to-charger": "To charger",
  charging: "Charging",
  paused: "Paused",
  fault: "Fault",
}

export function buildInitialShuttles(): Shuttle[] {
  return [
    { id: "01", floor: "second", row: 3, battery: 82, status: "working", task: "Store NCSL in to row 3", carrying: true },
    { id: "02", floor: "second", row: 5, battery: 46, status: "idle", task: null, carrying: false },
    { id: "03", floor: "first", row: 0, battery: 22, status: "charging", task: "Charging at C1", carrying: false },
    { id: "04", floor: "first", row: 4, battery: 18, status: "working", task: "Retrieve NCSP out of row 4", carrying: true },
  ]
}

export function batteryTone(battery: number) {
  if (battery <= BATTERY_CRITICAL) return "critical" as const
  if (battery <= BATTERY_LOW) return "low" as const
  return "ok" as const
}

export function describePosition(shuttle: Shuttle) {
  const floor = shuttle.floor === "second" ? "Second floor" : "First floor"
  return shuttle.row === 0 ? `${floor}, charger ${CHARGER_FOR_FLOOR[shuttle.floor]}` : `${floor}, row ${shuttle.row}`
}

export function canSendToCharger(shuttle: Shuttle) {
  return shuttle.status !== "charging" && shuttle.status !== "to-charger" && shuttle.status !== "fault"
}

/** Rough runtime estimate at the working drain rate used by the simulation. */
export function estimateMinutes(battery: number) {
  return Math.round(battery * 1.4)
}
