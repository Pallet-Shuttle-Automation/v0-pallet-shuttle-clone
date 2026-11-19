"use client"

import { useMemo, useState } from "react"
import { Search } from "lucide-react"
import { tagSections, type SectionId } from "@/lib/triumph/tags"
import { SectionPanel } from "@/components/triumph/section-panel"
import { cn } from "@/lib/utils"

type Filter = SectionId | "all"

export function TagExplorer() {
  const [filter, setFilter] = useState<Filter>("all")
  const [query, setQuery] = useState("")

  const sections = useMemo(() => {
    const q = query.trim().toLowerCase()
    return tagSections
      .filter((s) => filter === "all" || s.id === filter)
      .map((s) => ({
        ...s,
        groups: s.groups
          .map((g) => ({
            ...g,
            tags: q ? g.tags.filter((t) => t.path.toLowerCase().includes(q)) : g.tags,
          }))
          .filter((g) => g.tags.length > 0),
      }))
      .filter((s) => s.groups.length > 0)
  }, [filter, query])

  const shuttleSection = sections.find((s) => s.id === "shuttles")
  const sideSections = sections.filter((s) => s.id === "vtu" || s.id === "sizer")
  const otherSections = sections.filter((s) => s.id !== "shuttles" && s.id !== "vtu" && s.id !== "sizer")

  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: "All tags" },
    ...tagSections.map((s) => ({ id: s.id, label: s.title })),
  ]

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by section" className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              aria-pressed={filter === f.id}
              className={cn(
                "rounded-md border px-3 py-1.5 text-sm font-medium transition-colors",
                filter === f.id
                  ? "border-hmi-ink bg-hmi-ink text-hmi-panel"
                  : "border-hmi-line bg-hmi-panel text-hmi-ink hover:border-hmi-ink",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <label className="relative block lg:w-80">
          <span className="sr-only">Search tag paths</span>
          <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 opacity-60" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tag path, e.g. SH-01/Battery"
            className="w-full rounded-md border border-hmi-line bg-hmi-panel py-2 pl-9 pr-3 font-mono text-sm text-hmi-ink placeholder:text-hmi-ink/50 focus:border-hmi-active focus:outline-none"
          />
        </label>
      </div>

      {sections.length === 0 ? (
        <p className="rounded-md border border-dashed border-hmi-line bg-hmi-panel p-8 text-center text-sm">
          No tags match &ldquo;{query}&rdquo;.
        </p>
      ) : (
        <div className="flex flex-col gap-5">
          {(shuttleSection || sideSections.length > 0) && (
            <div
              className={cn(
                "grid grid-cols-1 items-start gap-5",
                shuttleSection && sideSections.length > 0 && "md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]",
              )}
            >
              {shuttleSection && <SectionPanel section={shuttleSection} />}
              {sideSections.length > 0 && (
                <div
                  className={cn(
                    "grid grid-cols-1 gap-5",
                    !shuttleSection && "xl:grid-cols-2",
                  )}
                >
                  {sideSections.map((s) => (
                    <SectionPanel key={s.id} section={s} singleColumn={Boolean(shuttleSection)} />
                  ))}
                </div>
              )}
            </div>
          )}
          {otherSections.length > 0 && (
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
              {otherSections.map((s) => (
                <SectionPanel key={s.id} section={s} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
