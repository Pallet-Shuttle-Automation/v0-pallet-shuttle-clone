import { BatteryCharging, Wrench } from "lucide-react"
import { cn } from "@/lib/utils"

export function ShuttleTrack({
  positionMm,
  laneLengthMm,
  targetMm,
  chargerMm,
  maintenanceMm,
  faulted,
}: {
  positionMm: number
  laneLengthMm: number
  targetMm: number | null
  chargerMm: number
  maintenanceMm: number
  faulted: boolean
}) {
  const pct = (mm: number) => `${(mm / laneLengthMm) * 100}%`
  const ticks = Array.from({ length: 13 }, (_, i) => i)

  return (
    <figure className="flex flex-col gap-2">
      <figcaption className="flex justify-between text-xs font-semibold uppercase tracking-wider opacity-70">
        <span className="flex items-center gap-1">
          <BatteryCharging aria-hidden="true" className="size-3.5" /> Charger
        </span>
        <span className="hidden sm:inline">Lane position</span>
        <span className="flex items-center gap-1">
          <span className="sm:hidden">Maint.</span>
          <span className="hidden sm:inline">Maintenance access</span> <Wrench aria-hidden="true" className="size-3.5" />
        </span>
      </figcaption>

      <div
        role="meter"
        aria-label="Shuttle position in lane"
        aria-valuemin={0}
        aria-valuemax={laneLengthMm}
        aria-valuenow={positionMm}
        aria-valuetext={`${positionMm.toLocaleString()} of ${laneLengthMm.toLocaleString()} millimeters`}
        className="relative h-16 rounded-sm border border-hmi-line bg-hmi"
      >
        <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 bg-hmi-line" />
        <div className="absolute inset-y-2 w-2 bg-hmi-ink/30" style={{ left: pct(chargerMm) }} />
        <div className="absolute inset-y-2 w-2 -translate-x-full bg-hmi-ink/30" style={{ left: pct(maintenanceMm) }} />

        {targetMm !== null && (
          <div
            aria-hidden="true"
            className="absolute inset-y-0 w-0.5 border-l-2 border-dashed border-hmi-active"
            style={{ left: pct(targetMm) }}
          />
        )}

        <div
          aria-hidden="true"
          className={cn(
            "absolute top-1/2 flex h-10 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-sm border-2 font-mono text-[10px] font-bold transition-[left] duration-100 ease-linear",
            faulted ? "border-hmi-alarm bg-hmi-alarm text-hmi-panel" : "border-hmi-ink bg-hmi-ink text-hmi-panel",
          )}
          style={{ left: `clamp(28px, ${pct(positionMm)}, calc(100% - 28px))` }}
        >
          SHTL
        </div>
      </div>

      <div aria-hidden="true" className="flex justify-between font-mono text-[10px] opacity-60">
        {ticks.map((i) => (
          <span key={i} className={cn(i % 2 === 1 && "hidden sm:inline")}>
            {((laneLengthMm / 12) * i / 1000).toFixed(0)}m
          </span>
        ))}
      </div>
    </figure>
  )
}
