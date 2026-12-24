"use client"

import type { ReactNode } from "react"
import { usePathname } from "next/navigation"

// Full-screen surfaces (like the in-world slideshow) must not show floating site widgets.
const BARE_PREFIXES = ["/simulation/view", "/presentation", "/triumph", "/freeman", "/shuttle-3d"]

export function SiteChromeGate({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? ""
  if (BARE_PREFIXES.some((p) => pathname.startsWith(p))) return null
  return <>{children}</>
}
