import type { Metadata } from "next"
import { ShuttleControlPanel } from "@/components/triumph/shuttle-control-panel"

export const metadata: Metadata = {
  title: "Shuttle Control",
}

export default function TriumphShuttlesPage() {
  return (
    <div className="mx-auto flex max-w-[1600px] flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-balance">Shuttle Maintenance Control</h1>
        <p className="text-sm leading-relaxed opacity-70">
          Manually move shuttles for maintenance, or send them to the charger or maintenance access point.
        </p>
      </div>
      <ShuttleControlPanel />
    </div>
  )
}
