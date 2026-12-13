import type { Metadata, Viewport } from "next"
import { ControlDashboard } from "@/components/freeman/control/control-dashboard"

export const metadata: Metadata = {
  title: "Freeman Control Dashboard",
  description: "Control inbound and outbound shuttle lanes in the Freeman warehouse simulation, powered by Trak-IT.",
  robots: { index: false, follow: false },
}

export const viewport: Viewport = {
  themeColor: "#1c1f26",
}

export default function FreemanControlPage() {
  return <ControlDashboard />
}
