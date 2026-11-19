import { tagSections } from "@/lib/triumph/tags"

export function StatusBar() {
  const allTags = tagSections.flatMap((s) => s.groups.flatMap((g) => g.tags))
  const alarms = allTags.filter((t) => t.state === "alarm").length
  const warnings = allTags.filter((t) => t.state === "warn").length
  const badQuality = allTags.filter((t) => t.quality !== "Good").length

  return (
    <div className="flex items-center gap-x-6 gap-y-2 overflow-x-auto whitespace-nowrap border-b md:flex-wrap border-hmi-line bg-hmi-ink px-4 py-2 font-mono text-xs text-hmi-panel md:px-6">
      <span className="rounded-sm bg-hmi-warn px-2 py-0.5 font-sans font-bold uppercase tracking-wider text-hmi-ink">
        Draft
      </span>
      <span>Gateway: not connected (mock data)</span>
      <span>Tags: {allTags.length}</span>
      <span className="flex items-center gap-2">
        <span aria-hidden="true" className="size-2 rounded-full bg-hmi-alarm" />
        Alarms: {alarms}
      </span>
      <span className="flex items-center gap-2">
        <span aria-hidden="true" className="size-2 rounded-full bg-hmi-warn" />
        Warnings: {warnings}
      </span>
      <span>Bad quality: {badQuality}</span>
    </div>
  )
}
