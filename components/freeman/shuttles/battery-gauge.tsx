import { cn } from "@/lib/utils"
import { batteryTone } from "@/lib/freeman/shuttles"

interface BatteryGaugeProps {
  battery: number
  charging?: boolean
  size?: "sm" | "lg"
  label: string
}

export function BatteryGauge({ battery, charging = false, size = "sm", label }: BatteryGaugeProps) {
  const tone = batteryTone(battery)
  const value = Math.round(battery)

  return (
    <div className="flex w-full flex-1 items-center gap-1">
      <div
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        aria-valuetext={`${value}%${charging ? ", charging" : ""}`}
        className={cn(
          "relative flex-1 overflow-hidden rounded-sm border-2 border-fc-ink/40 bg-fc-bg p-0.5",
          size === "lg" ? "h-8" : "h-4",
        )}
      >
        <div
          className={cn(
            "h-full rounded-[1px] transition-[width] duration-700 ease-out",
            charging ? "bg-fc-in" : tone === "critical" ? "bg-fc-alarm" : tone === "low" ? "bg-fc-warn" : "bg-fc-out",
            charging && "animate-pulse",
          )}
          style={{ width: `${Math.max(2, value)}%` }}
        />
      </div>
      <span aria-hidden="true" className={cn("rounded-r-sm bg-fc-ink/40", size === "lg" ? "h-4 w-1.5" : "h-2 w-1")} />
    </div>
  )
}
