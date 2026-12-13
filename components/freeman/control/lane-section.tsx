import { LaneTile, type LaneAction } from "@/components/freeman/control/lane-tile"
import { FLOORS, type Direction, type Lane } from "@/lib/freeman/control"

interface LaneSectionProps {
  title: string
  direction: Direction
  lanes: Lane[]
  onAction: (lane: Lane, action: LaneAction) => void
}

export function LaneSection({ title, direction, lanes, onAction }: LaneSectionProps) {
  const total = lanes.reduce((sum, lane) => sum + lane.count, 0)
  const headingId = `${direction}-heading`

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-3 rounded-lg border border-fc-line bg-fc-panel p-3 md:p-4">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id={headingId} className="text-base font-bold md:text-lg">
          {title}
        </h2>
        <p className="text-sm text-fc-ink/60">
          <span className="font-mono font-semibold tabular-nums text-fc-ink">{total}</span> pallets
        </p>
      </div>
      <div className="flex flex-col gap-4">
        {FLOORS.map(({ floor, label }) => (
          <div key={floor} className="flex items-end gap-3 md:gap-4">
            <p className="w-14 shrink-0 pb-4 text-xs font-medium leading-snug text-fc-ink/70 md:w-20 md:text-sm">{label}</p>
            <div className="grid flex-1 grid-cols-7 gap-1.5 sm:gap-2 md:gap-3">
              {lanes
                .filter((lane) => lane.floor === floor)
                .map((lane) => (
                  <LaneTile key={lane.id} lane={lane} onAction={onAction} />
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
