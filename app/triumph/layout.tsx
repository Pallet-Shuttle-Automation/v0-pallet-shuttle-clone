import type { Metadata } from "next"
import type { ReactNode } from "react"
import { TriumphHeader } from "@/components/triumph/triumph-header"
import { StatusBar } from "@/components/triumph/status-bar"
import { TechSupportAgent } from "@/components/triumph/tech-support-agent"

export const metadata: Metadata = {
  title: {
    default: "Triumph Dashboard",
    template: "%s | Triumph Dashboard",
  },
  description: "Triumph Ignition dashboard powered by Trak-IT Warehouse Control System.",
  robots: { index: false, follow: false },
}

export default function TriumphLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-hmi font-sans text-hmi-ink">
      <TriumphHeader />
      <StatusBar />
      <main className="flex-1 px-4 py-6 pb-24 md:px-6">{children}</main>
      <TechSupportAgent />
    </div>
  )
}
