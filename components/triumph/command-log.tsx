import { cn } from "@/lib/utils"

export interface LogEntry {
  id: string
  time: Date
  shuttle: string
  message: string
}

export function CommandLog({ entries, className }: { entries: LogEntry[]; className?: string }) {
  return (
    <section
      aria-labelledby="command-log-heading"
      className={cn("flex flex-col overflow-hidden rounded-md border border-hmi-line bg-hmi-panel", className)}
    >
      <h2 id="command-log-heading" className="border-b border-hmi-line px-4 py-3 text-sm font-bold uppercase tracking-wider">
        Command Log
      </h2>
      <ol aria-live="polite" className="flex max-h-56 flex-col overflow-y-auto font-mono text-xs">
        {entries.length === 0 ? (
          <li className="px-4 py-3 opacity-60">No commands issued this session.</li>
        ) : (
          entries.map((e) => (
            <li key={e.id} className="flex gap-3 border-b border-dashed border-hmi-line px-4 py-1.5 last:border-b-0">
              <time dateTime={e.time.toISOString()} className="opacity-60">
                {e.time.toLocaleTimeString("en-US", { hour12: false })}
              </time>
              <span className="font-bold">{e.shuttle}</span>
              <span>{e.message}</span>
            </li>
          ))
        )}
      </ol>
    </section>
  )
}
