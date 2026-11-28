import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"

export const metadata: Metadata = {
  title: "Freeman 4D Lite Control",
  description: "Tablet operator console for the Freeman 4D Lite shuttle system, powered by Trak-IT and Ignition Sparkplug B.",
  robots: { index: false, follow: false },
}

export const viewport: Viewport = {
  themeColor: "#f4f5f7",
}

export default function FreemanLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-dvh bg-hmi font-sans text-hmi-ink">{children}</div>
}
