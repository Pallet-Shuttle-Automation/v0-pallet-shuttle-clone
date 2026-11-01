"use client"

import type { ReactNode } from "react"
import { usePathname } from "next/navigation"

// The standalone Simulation app must not show the marketing site's floating widgets.
const BARE_PREFIXES = ["/simulation"]

export function SiteChromeGate({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? ""
  if (BARE_PREFIXES.some((p) => pathname.startsWith(p))) return null
  return <>{children}</>
}
