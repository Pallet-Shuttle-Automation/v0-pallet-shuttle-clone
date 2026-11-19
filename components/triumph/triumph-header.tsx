"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const NAV = [
  { href: "/triumph", label: "Dashboard" },
  { href: "/triumph/shuttles", label: "Shuttle Control" },
  { href: "/triumph/map", label: "Live Map" },
]

export function TriumphHeader() {
  const pathname = usePathname()

  return (
    <header className="border-b border-hmi-line bg-hmi-panel">
      <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6">
        <Link href="/triumph" className="flex shrink-0 items-center" aria-label="Triumph Foods dashboard home">
          <Image
            src="/images/triumph-foods-logo.png"
            alt="Triumph Foods"
            width={278}
            height={67}
            priority
            className="h-8 w-auto md:h-11"
          />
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

        <div
          translate="no"
          className="notranslate flex shrink-0 items-center gap-2"
          aria-label="Powered by TRAK-iT Warehouse Control System"
        >
          <span className="text-[10px] font-semibold uppercase leading-none tracking-widest text-hmi-ink/70 md:text-xs">
            Powered by
          </span>
          <Image
            src="/images/trak-it-logo.png"
            alt="TRAK-iT Warehouse Control System"
            width={1438}
            height={959}
            priority
            className="h-9 w-auto md:h-12"
          />
        </div>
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
                    "block px-1 py-3 text-center text-sm font-medium",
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
