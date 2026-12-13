import type { Metadata, Viewport } from "next"
import { ShuttleControlDashboard } from "@/components/freeman/shuttles/shuttle-control-dashboard"

export const metadata: Metadata = {
  title: "Freeman Shuttle Control",
  description: "Monitor shuttles 01-04, battery state, and send shuttles to the charger in the Freeman warehouse simulation.",
  robots: { index: false, follow: false },
}

export const viewport: Viewport = {
  themeColor: "#1c1f26",
}

export default function FreemanShuttlesPage() {
  return <ShuttleControlDashboard />
}
