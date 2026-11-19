"use client"

import { useSyncExternalStore } from "react"
import { LogOut } from "lucide-react"
import { triumphLogout } from "@/app/triumph/login/actions"

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 60_000)
  return () => clearInterval(timer)
}

const centralHourFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Chicago",
  hour: "numeric",
  hourCycle: "h23",
})

const getHour = () => Number(centralHourFormat.format(new Date()))
const getServerHour = () => null

function greetingFor(hour: number | null) {
  if (hour === null) return "Welcome"
  if (hour < 12) return "Good morning"
  if (hour < 17) return "Good afternoon"
  return "Good evening"
}

export function UserGreeting({ name }: { name: string }) {
  const hour = useSyncExternalStore(subscribe, getHour, getServerHour)

  return (
    <div className="mx-auto mb-5 flex max-w-[1600px] items-center justify-between gap-4">
      <p className="text-lg font-semibold text-balance md:text-xl">
        {greetingFor(hour)}, {name}
      </p>
      <form action={triumphLogout}>
        <button
          type="submit"
          className="flex items-center gap-2 rounded-md border border-hmi-line bg-hmi-panel px-3 py-1.5 text-sm font-medium transition-colors hover:border-hmi-ink"
        >
          <LogOut className="size-4" aria-hidden="true" />
          Sign out
        </button>
      </form>
    </div>
  )
}
