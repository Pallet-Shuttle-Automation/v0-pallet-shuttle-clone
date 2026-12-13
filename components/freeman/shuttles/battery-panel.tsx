import { BatteryCharging, PlugZap, Unplug } from "lucide-react"
import { cn } from "@/lib/utils"
import { BatteryGauge } from "@/components/freeman/shuttles/battery-gauge"
import {
  BATTERY_CRITICAL,
  BATTERY_LOW,
  CHARGER_FOR_FLOOR,
  STATUS_LABEL,
  batteryTone,
  canSendToCharger,
  estimateMinutes,
  type Shuttle,
} from "@/lib/freeman/shuttles"

interface BatteryPanelProps {
  shuttles: Shuttle[]
  onSendToCharger: (shuttle: Shuttle) => void
  onRelease: (shuttle: Shuttle) => void
  onSendAllLow: () => void
}

function chargeState(shuttle: Shuttle) {
  if (shuttle.status === "charging") return `Charging at ${CHARGER_FOR_FLOOR[shuttle.floor]}`
  if (shuttle.status === "to-charger") return `En route to ${CHARGER_FOR_FLOOR[shuttle.floor]}`
  return `${STATUS_LABEL[shuttle.status]} · ~${estimateMinutes(shuttle.battery)} min left`
}

export function BatteryPanel({ shuttles, onSendToCharger, onRelease, onSendAllLow }: BatteryPanelProps) {
  const lowCount = shuttles.filter((s) => s.battery <= BATTERY_LOW && canSendToCharger(s)).length

  return (
    <section aria-labelledby="battery-heading" className="flex flex-col rounded-lg border border-fc-line bg-fc-panel">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-fc-line px-3 py-3 md:px-4">
        <div className="flex flex-col">
          <h2 id="battery-heading" className="text-lg font-bold">
            Battery state
          </h2>
          <p className="text-xs text-fc-ink/60">
            Low at {BATTERY_LOW}% · auto-charge at {BATTERY_CRITICAL}%
          </p>
        </div>
        <button
          type="button"
          onClick={onSendAllLow}
          disabled={lowCount === 0}
          className="flex items-center gap-2 rounded-md border border-fc-line bg-fc-bg px-3 py-2 text-sm font-semibold transition hover:border-fc-ink/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-ink disabled:pointer-events-none disabled:opacity-40"
        >
          <PlugZap className="size-4" aria-hidden="true" />
          Send all low to charger{lowCount > 0 ? ` (${lowCount})` : ""}
        </button>
      </div>

      <ul className="flex flex-col">
        {shuttles.map((shuttle) => {
          const tone = batteryTone(shuttle.battery)
          const charging = shuttle.status === "charging"
          return (
            <li
              key={shuttle.id}
              className="flex flex-col gap-3 border-b border-fc-line px-3 py-3 last:border-b-0 md:flex-row md:items-center md:gap-4 md:px-4"
            >
              <div className="flex items-center gap-3 md:w-56">
                <span className="font-mono text-2xl font-bold">{shuttle.id}</span>
                <span className="text-sm text-fc-ink/70">{chargeState(shuttle)}</span>
              </div>

              <div className="flex flex-1 items-center gap-3">
                <div className="flex-1">
                  <BatteryGauge
                    battery={shuttle.battery}
                    charging={charging}
                    size="lg"
                    label={`Shuttle ${shuttle.id} battery level`}
                  />
                </div>
                <span
                  className={cn(
                    "w-14 text-right font-mono text-xl font-bold",
                    !charging && tone === "critical" && "text-fc-alarm",
                    !charging && tone === "low" && "text-fc-warn",
                  )}
                >
                  {Math.round(shuttle.battery)}%
                </span>
              </div>

              {charging ? (
                <button
                  type="button"
                  onClick={() => onRelease(shuttle)}
                  className="flex items-center justify-center gap-2 rounded-md border border-fc-line bg-fc-bg px-3 py-2 text-sm font-semibold transition hover:border-fc-ink/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-ink md:w-48"
                >
                  <Unplug className="size-4" aria-hidden="true" />
                  Release from charger
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onSendToCharger(shuttle)}
                  disabled={!canSendToCharger(shuttle)}
                  aria-label={`Send shuttle ${shuttle.id} to charger`}
                  className="flex items-center justify-center gap-2 rounded-md border border-fc-ink/25 bg-fc-in px-3 py-2 text-sm font-bold shadow-[inset_0_-3px_0_oklch(0_0_0/0.25)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-ink focus-visible:ring-offset-2 focus-visible:ring-offset-fc-panel disabled:pointer-events-none disabled:opacity-40 md:w-48"
                >
                  <BatteryCharging className="size-4" aria-hidden="true" />
                  Send to charger
                </button>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
