import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"

export interface ControlEvent {
  id: string
  time: string
  text: string
  tone: "info" | "warn" | "alarm"
}

interface EventLogProps {
  events: ControlEvent[]
  autoRun: boolean
  onAutoRunChange: (value: boolean) => void
  emptyMessage?: string
}

export function EventLog({
  events,
  autoRun,
  onAutoRunChange,
  emptyMessage = "No events yet. Tap a lane or start the simulation.",
}: EventLogProps) {
  return (
    <section aria-labelledby="event-log-heading" className="flex flex-col rounded-lg border border-fc-line bg-fc-panel">
      <div className="flex items-center justify-between gap-4 border-b border-fc-line px-3 py-2 md:px-4">
        <h2 id="event-log-heading" className="text-sm font-bold">
          Shuttle events
        </h2>
        <label className="flex cursor-pointer items-center gap-2 text-sm text-fc-ink/80">
          <span className={cn("size-2 rounded-full", autoRun ? "animate-pulse bg-fc-out" : "bg-fc-ink/30")} aria-hidden="true" />
          Auto-run simulation
          <Switch checked={autoRun} onCheckedChange={onAutoRunChange} />
        </label>
      </div>
      <ol className="flex max-h-40 flex-col overflow-y-auto px-3 py-2 font-mono text-xs leading-relaxed md:px-4 md:text-sm" aria-live="polite">
        {events.length === 0 && <li className="text-fc-ink/50">{emptyMessage}</li>}
        {events.map((event) => (
          <li
            key={event.id}
            className={cn(
              "flex gap-3",
              event.tone === "warn" && "text-fc-warn",
              event.tone === "alarm" && "text-fc-alarm",
              event.tone === "info" && "text-fc-ink/80",
            )}
          >
            <time className="shrink-0 text-fc-ink/40">{event.time}</time>
            <span>{event.text}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}
