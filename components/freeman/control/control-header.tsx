"use client"

import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const NAV = [
  { href: "/freeman/control", label: "Control Dashboard" },
  { href: "/freeman/shuttles", label: "Shuttle Control" },
]

interface ControlHeaderProps {
  status: ReactNode
  actions?: ReactNode
}

export function ControlHeader({ status, actions }: ControlHeaderProps) {
  const pathname = usePathname()

  return (
    <header className="flex flex-col border-b border-fc-line">
      <div className="flex items-center justify-between gap-3 px-3 py-2 md:px-6">
        <Image
          src="/images/trak-it-logo.png"
          alt="Trak-IT Warehouse Control System"
          width={1438}
          height={959}
          priority
          className="h-12 w-auto md:h-16"
        />
        <div className="flex min-w-0 flex-col items-center">
          <h1 className="text-balance text-center text-xl font-bold md:text-3xl">Freeman control</h1>
          <p className="text-xs text-fc-ink/60 md:text-sm">{status}</p>
        </div>
        <div className="flex shrink-0 justify-end md:min-w-40">{actions}</div>
      </div>
      <nav aria-label="Freeman control pages" className="flex gap-1 px-3 md:px-6">
        {NAV.map((item) => {
          const active = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "-mb-px border-b-2 px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-ink",
                active ? "border-fc-in text-fc-ink" : "border-transparent text-fc-ink/60 hover:text-fc-ink",
              )}
            >
              {item.label}
            </Link>
          )
        })}
      </nav>
    </header>
  )
}
