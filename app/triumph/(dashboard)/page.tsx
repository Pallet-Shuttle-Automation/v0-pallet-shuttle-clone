import type { Metadata } from "next"
import { TagExplorer } from "@/components/triumph/tag-explorer"

export const metadata: Metadata = {
  title: { absolute: "Triumph Dashboard" },
}

export default function TriumphDashboardPage() {
  return (
    <div className="mx-auto flex max-w-[1600px] flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-balance">System Overview</h1>
        <p className="text-sm leading-relaxed opacity-70">
          Live Ignition tags across shuttles, VTUs, sizer, sensors, and lights.
        </p>
      </div>
      <TagExplorer />
    </div>
  )
}
