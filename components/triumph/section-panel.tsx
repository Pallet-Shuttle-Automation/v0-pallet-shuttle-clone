import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { formatTagValue, type TagSection } from "@/lib/triumph/tags"
import { StateIndicator } from "@/components/triumph/state-indicator"
import { cn } from "@/lib/utils"

const columnClasses = {
  wide: "sm:grid-cols-2 lg:grid-cols-3",
  half: "sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2",
} as const

export function SectionPanel({
  section,
  layout = "wide",
}: {
  section: TagSection
  layout?: keyof typeof columnClasses
}) {
  const tags = section.groups.flatMap((g) => g.tags)
  const alarms = tags.filter((t) => t.state === "alarm").length

  return (
    <section
      aria-labelledby={`section-${section.id}`}
      className="flex flex-col overflow-hidden rounded-md border border-hmi-line bg-hmi-panel"
    >
      <header className="flex items-center justify-between gap-3 border-b border-hmi-line px-4 py-3">
        <div className="flex flex-col">
          <h2 id={`section-${section.id}`} className="text-base font-bold uppercase tracking-wider">
            {section.title}
          </h2>
          <p className="font-mono text-xs opacity-60">{section.provider}</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs">{tags.length} tags</span>
          {alarms > 0 && (
            <span className="rounded-sm bg-hmi-alarm px-2 py-0.5 font-mono text-xs font-bold text-hmi-panel">
              {alarms} ALM
            </span>
          )}
          {section.id === "shuttles" && (
            <Link
              href="/triumph/shuttles"
              className="flex items-center gap-1 rounded-md border border-hmi-ink px-2.5 py-1 text-xs font-semibold hover:bg-hmi-ink hover:text-hmi-panel"
            >
              Controls
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </Link>
          )}
        </div>
      </header>

      <div className={cn("grid flex-1 grid-cols-1 gap-px bg-hmi-line", columnClasses[layout])}>
        {section.groups.map((group) => (
          <div key={group.name} className="flex flex-col bg-hmi-panel px-4 py-3">
            <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider opacity-70">{group.name}</h3>
            <dl className="flex flex-col">
              {group.tags.map((t) => (
                <div
                  key={t.path}
                  title={`${t.path} (${t.dataType}, ${t.quality})`}
                  className={cn(
                    "flex items-center justify-between gap-3 border-b border-dashed border-hmi-line py-1.5 last:border-b-0",
                    t.state === "alarm" && "-mx-2 rounded-sm bg-hmi-alarm/10 px-2",
                  )}
                >
                  <dt className="flex items-center gap-2 text-sm">
                    <StateIndicator state={t.state} />
                    {t.name}
                  </dt>
                  <dd className="flex items-center gap-2 font-mono text-sm font-semibold tabular-nums">
                    {t.quality !== "Good" && (
                      <span className="rounded-sm border border-hmi-alarm px-1 text-[10px] font-bold uppercase text-hmi-alarm">
                        {t.quality}
                      </span>
                    )}
                    {formatTagValue(t)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  )
}
