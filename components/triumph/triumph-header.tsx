"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const NAV = [
  { href: "/triumph", label: "Dashboard" },
  { href: "/triumph/shuttles", label: "Shuttle Control" },
]

export function TriumphHeader() {
  const pathname = usePathname()

  return (
    <header className="border-b border-hmi-line bg-hmi-panel">
      <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6">
        <Link href="/triumph" className="flex items-center gap-3" aria-label="Triumph dashboard home">
          {/* Placeholder wordmark until the Triumph logo file is provided */}
          <span className="flex h-11 items-center rounded-sm border-2 border-hmi-ink px-3 font-sans text-xl font-black tracking-[0.2em] text-hmi-ink">
            TRIUMPH
          </span>
        </Link>

        <nav aria-label="Triumph sections" className="hidden md:block">
          <ul className="flex items-center gap-1 rounded-md border border-hmi-line bg-hmi p-1">
            {NAV.map((item) => {
              const active = pathname === item.href
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block rounded px-4 py-1.5 text-sm font-medium transition-colors",
                      active ? "bg-hmi-ink text-hmi-panel" : "text-hmi-ink hover:bg-hmi-panel",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <Image
          src="/images/trak-it-logo.png"
          alt="Trak-IT Warehouse Control System"
          width={1438}
          height={959}
          priority
          className="h-12 w-auto"
        />
      </div>

      <nav aria-label="Triumph sections" className="border-t border-hmi-line md:hidden">
        <ul className="flex">
          {NAV.map((item) => {
            const active = pathname === item.href
            return (
              <li key={item.href} className="flex-1">
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "block py-2.5 text-center text-sm font-medium",
                    active ? "bg-hmi-ink text-hmi-panel" : "text-hmi-ink",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
