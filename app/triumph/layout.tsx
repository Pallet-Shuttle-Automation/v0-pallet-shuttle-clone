import type { Metadata } from "next"
import type { ReactNode } from "react"

export const metadata: Metadata = {
  title: {
    default: "Triumph Dashboard",
    template: "%s | Triumph Dashboard",
  },
  description: "Triumph Ignition dashboard powered by Trak-IT Warehouse Control System.",
  robots: { index: false, follow: false },
}

export default function TriumphLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-dvh bg-hmi font-sans text-hmi-ink">{children}</div>
}
