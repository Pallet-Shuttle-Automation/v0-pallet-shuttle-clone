"use client"

import { BatteryCharging, ArrowUpDown, LogIn, Truck } from "lucide-react"
import {
  BAYS,
  LEVELS,
  ROWS,
  fixedPointAt,
  locationId,
  type Level,
  type LocationStatus,
  type ShuttleStatus,
  type StorageLocation,
} from "@/lib/freeman/system"
import { cn } from "@/lib/utils"

const STATUS_STYLE: Record<LocationStatus, string> = {
  empty: "border-hmi-line bg-hmi-panel text-hmi-ink/50 hover:border-hmi-active",
  occupied: "border-hmi-ink/40 bg-hmi-ink/80 text-hmi-panel hover:bg-hmi-ink",
  reserved: "border-hmi-warn bg-hmi-warn/30 text-hmi-ink animate-pulse",
  blocked: "border-hmi-alarm/50 bg-hmi-alarm/15 text-hmi-alarm cursor-not-allowed",
}

const FIXED_ICON = { lift: ArrowUpDown, charger: BatteryCharging, io: LogIn }

export function SystemMap({
  level,
  onLevelChange,
  locations,
  selectedId,
  onSelect,
  shuttle,
}: {
  level: Level
  onLevelChange: (level: Level) => void
  locations: Map<string, StorageLocation>
  selectedId: string | null
  onSelect: (id: string) => void
  shuttle: ShuttleStatus
}) {
  return (
    <section aria-labelledby="map-heading" className="flex flex-col gap-3 rounded-md border border-hmi-line bg-hmi-panel p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id="map-heading" className="text-base font-bold">System Map</h2>
          <p className="text-xs text-hmi-ink/60">Tap a location to stage a put away or retrieval.</p>
        </div>
        <div role="radiogroup" aria-label="Rack level" className="flex rounded-md border border-hmi-line bg-hmi p-1">
          {LEVELS.map((l) => (
            <button
              key={l}
              type="button"
              role="radio"
              aria-checked={level === l}
              onClick={() => onLevelChange(l)}
              className={cn(
                "min-h-11 min-w-16 rounded px-3 text-sm font-bold transition-colors",
                level === l ? "bg-hmi-active text-hmi-panel" : "text-hmi-ink hover:bg-hmi-panel",
              )}
            >
              Level {l}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <div
          className="grid min-w-[560px] gap-1.5"
          style={{ gridTemplateColumns: `2rem repeat(${BAYS}, minmax(0, 1fr))` }}
        >
          <span aria-hidden="true" />
          {Array.from({ length: BAYS }, (_, b) => (
            <span key={b} aria-hidden="true" className="text-center font-mono text-[10px] text-hmi-ink/50">
              B{String(b + 1).padStart(2, "0")}
            </span>
          ))}
          {Array.from({ length: ROWS }, (_, r) => {
            const row = r + 1
            return (
              <Row key={row} row={row}>
                {Array.from({ length: BAYS }, (_, b) => {
                  const bay = b + 1
                  const hasShuttle = shuttle.level === level && shuttle.row === row && shuttle.bay === bay
                  const fixed = fixedPointAt(row, bay)
                  if (fixed) {
                    const Icon = FIXED_ICON[fixed.kind]
                    return (
                      <div
                        key={bay}
                        className="relative flex aspect-square flex-col items-center justify-center gap-0.5 rounded border-2 border-dashed border-hmi-active/60 bg-hmi-active/10 text-hmi-active"
                        title={fixed.label}
                      >
                        <Icon className="size-4" aria-hidden="true" />
                        <span className="text-[10px] font-bold uppercase">{fixed.label}</span>
                        {hasShuttle && <ShuttleMarker />}
                      </div>
                    )
                  }
                  const id = locationId(level, row, bay)
                  const loc = locations.get(id)
                  if (!loc) return <span key={bay} />
                  const selected = selectedId === id
                  return (
                    <button
                      key={bay}
                      type="button"
                      disabled={loc.status === "blocked"}
                      onClick={() => onSelect(id)}
                      aria-pressed={selected}
                      aria-label={`${id}, ${loc.status}${loc.pallet ? `, ${loc.pallet.sku}` : ""}`}
                      className={cn(
                        "relative flex aspect-square items-center justify-center rounded border-2 font-mono text-[10px] font-semibold transition-colors",
                        STATUS_STYLE[loc.status],
                        selected && "ring-4 ring-hmi-active ring-offset-2 ring-offset-hmi-panel",
                      )}
                    >
                      {loc.status === "occupied" ? "P" : loc.status === "blocked" ? "X" : ""}
                      {hasShuttle && <ShuttleMarker />}
                    </button>
                  )
                })}
              </Row>
            )
          })}
        </div>
      </div>

      <ul className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-hmi-ink/70">
        <Legend className="border-hmi-line bg-hmi-panel" label="Empty" />
        <Legend className="border-hmi-ink/40 bg-hmi-ink/80" label="Occupied" />
        <Legend className="border-hmi-warn bg-hmi-warn/30" label="In progress" />
        <Legend className="border-hmi-alarm/50 bg-hmi-alarm/15" label="Blocked" />
        <li className="flex items-center gap-1.5">
          <span className="flex size-4 items-center justify-center rounded-full bg-hmi-ok text-hmi-panel">
            <Truck className="size-2.5" aria-hidden="true" />
          </span>
          Shuttle
        </li>
      </ul>
    </section>
  )
}

function Row({ row, children }: { row: number; children: React.ReactNode }) {
  return (
    <>
      <span aria-hidden="true" className="flex items-center font-mono text-[10px] text-hmi-ink/50">
        R{String(row).padStart(2, "0")}
      </span>
      {children}
    </>
  )
}

function ShuttleMarker() {
  return (
    <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full border-2 border-hmi-panel bg-hmi-ok text-hmi-panel">
      <Truck className="size-3" aria-hidden="true" />
      <span className="sr-only">Shuttle here</span>
    </span>
  )
}

function Legend({ className, label }: { className: string; label: string }) {
  return (
    <li className="flex items-center gap-1.5">
      <span className={cn("size-4 rounded border-2", className)} aria-hidden="true" />
      {label}
    </li>
  )
}
