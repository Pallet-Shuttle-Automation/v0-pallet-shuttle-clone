import { Pause, Play, TriangleAlert, Wrench } from "lucide-react"
import { cn } from "@/lib/utils"
import { BatteryGauge } from "@/components/freeman/shuttles/battery-gauge"
import { STATUS_LABEL, describePosition, type Shuttle, type ShuttleStatus } from "@/lib/freeman/shuttles"

export type ShuttleAction = "pause" | "resume" | "set-fault" | "clear-fault"

const STATUS_STYLE: Record<ShuttleStatus, string> = {
  idle: "bg-fc-ink/15 text-fc-ink",
  working: "bg-fc-out text-fc-ink",
  "to-charger": "bg-fc-warn text-fc-bg",
  charging: "bg-fc-in text-fc-ink",
  paused: "bg-fc-ink/15 text-fc-ink",
  fault: "bg-fc-alarm text-fc-ink",
}

const buttonClass =
  "flex flex-1 items-center justify-center gap-1.5 rounded-md border border-fc-line bg-fc-bg px-2 py-2 text-sm font-semibold transition hover:border-fc-ink/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-ink disabled:pointer-events-none disabled:opacity-40"

interface ShuttleCardProps {
  shuttle: Shuttle
  onAction: (shuttle: Shuttle, action: ShuttleAction) => void
}

export function ShuttleCard({ shuttle, onAction }: ShuttleCardProps) {
  const isFault = shuttle.status === "fault"
  const isPaused = shuttle.status === "paused"
  const headingId = `shuttle-${shuttle.id}-heading`

  return (
    <article
      aria-labelledby={headingId}
      className={cn(
        "flex flex-col gap-3 rounded-lg border bg-fc-panel p-3 md:p-4",
        isFault ? "border-fc-alarm" : "border-fc-line",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col">
          <span className="text-xs font-semibold uppercase tracking-wider text-fc-ink/50">Shuttle</span>
          <h3 id={headingId} className="font-mono text-4xl font-bold leading-none">
            {shuttle.id}
          </h3>
        </div>
        <span className={cn("rounded px-2 py-1 text-xs font-bold uppercase tracking-wide", STATUS_STYLE[shuttle.status])}>
          {STATUS_LABEL[shuttle.status]}
        </span>
      </div>

      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
        <dt className="text-fc-ink/50">Position</dt>
        <dd className="text-pretty">{describePosition(shuttle)}</dd>
        <dt className="text-fc-ink/50">Task</dt>
        <dd className="text-pretty">{shuttle.task ?? "Waiting for task"}</dd>
        <dt className="text-fc-ink/50">Load</dt>
        <dd>{shuttle.carrying ? "Carrying pallet" : "Empty"}</dd>
      </dl>

      <div className="flex items-center gap-2">
        <BatteryGauge
          battery={shuttle.battery}
          charging={shuttle.status === "charging"}
          label={`Shuttle ${shuttle.id} battery`}
        />
        <span className="w-10 text-right font-mono text-sm font-bold">{Math.round(shuttle.battery)}%</span>
      </div>

      <div className="mt-auto flex gap-2">
        {isPaused ? (
          <button type="button" className={buttonClass} onClick={() => onAction(shuttle, "resume")}>
            <Play className="size-4" aria-hidden="true" />
            Resume
          </button>
        ) : (
          <button
            type="button"
            className={buttonClass}
            disabled={isFault}
            onClick={() => onAction(shuttle, "pause")}
          >
            <Pause className="size-4" aria-hidden="true" />
            Pause
          </button>
        )}
        {isFault ? (
          <button type="button" className={buttonClass} onClick={() => onAction(shuttle, "clear-fault")}>
            <Wrench className="size-4" aria-hidden="true" />
            Clear fault
          </button>
        ) : (
          <button type="button" className={buttonClass} onClick={() => onAction(shuttle, "set-fault")}>
            <TriangleAlert className="size-4" aria-hidden="true" />
            Set fault
          </button>
        )}
      </div>
    </article>
  )
}
