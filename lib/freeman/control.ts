export type Direction = "outbound" | "inbound"
export type Floor = "second" | "first"

export interface Lane {
  id: string
  code: string
  direction: Direction
  floor: Floor
  row: number
  count: number
  fault: boolean
}

export const LANE_CAPACITY = 12
export const LANE_HARD_LIMIT = 16

export const FLOORS: { floor: Floor; label: string }[] = [
  { floor: "second", label: "Second floor" },
  { floor: "first", label: "First floor" },
]

const LAYOUT: Record<Floor, string[]> = {
  second: ["NCSM", "NCSL", "NCSL", "NCSP", "NDKC", "NDKC", "NCTY"],
  first: ["NCSM", "NCSL", "NCSQ", "NCSP", "NDKC", "NDKC"],
}

const INBOUND_SEED: Record<Floor, { count: number; fault?: boolean }[]> = {
  second: [{ count: 8 }, { count: 4 }, { count: 9 }, { count: 10, fault: true }, { count: 9, fault: true }, { count: 8 }, { count: 7 }],
  first: [{ count: 10 }, { count: 7 }, { count: 14 }, { count: 10, fault: true }, { count: 9 }, { count: 9 }],
}

export function laneId(direction: Direction, floor: Floor, row: number) {
  return `${direction === "inbound" ? "I" : "O"}${floor === "second" ? 2 : 1}-${row}`
}

export function buildInitialLanes(): Lane[] {
  const lanes: Lane[] = []
  for (const direction of ["outbound", "inbound"] as const) {
    for (const { floor } of FLOORS) {
      LAYOUT[floor].forEach((code, index) => {
        const row = index + 1
        const seed = direction === "inbound" ? INBOUND_SEED[floor][index] : undefined
        lanes.push({
          id: laneId(direction, floor, row),
          code,
          direction,
          floor,
          row,
          count: seed?.count ?? 0,
          fault: seed?.fault ?? false,
        })
      })
    }
  }
  return lanes
}

export function describeLane(lane: Lane) {
  return `${lane.code}, ${lane.floor} floor row ${lane.row}`
}
