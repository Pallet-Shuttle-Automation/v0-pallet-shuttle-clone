"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { ControlHeader } from "@/components/freeman/control/control-header"
import { EventLog, type ControlEvent } from "@/components/freeman/control/event-log"
import { BatteryPanel } from "@/components/freeman/shuttles/battery-panel"
import { ShuttleCard, type ShuttleAction } from "@/components/freeman/shuttles/shuttle-card"
import {
  BATTERY_CRITICAL,
  BATTERY_FULL,
  BATTERY_LOW,
  CHARGER_FOR_FLOOR,
  ROWS_PER_FLOOR,
  buildInitialShuttles,
  canSendToCharger,
  type Shuttle,
} from "@/lib/freeman/shuttles"

const TICK_MS = 1000
const MAX_EVENTS = 60
const CODES = ["NCSM", "NCSL", "NCSQ", "NCSP", "NDKC", "NCTY"]

function timestamp() {
  return new Date().toLocaleTimeString([], { hour12: false })
}

function chargerTask(shuttle: Shuttle) {
  return `Travel to charger ${CHARGER_FOR_FLOOR[shuttle.floor]}`
}

type EventDraft = Omit<ControlEvent, "id" | "time">

function advance(shuttle: Shuttle, autoRun: boolean, events: EventDraft[]): Shuttle {
  switch (shuttle.status) {
    case "working": {
      const battery = Math.max(0, shuttle.battery - 1.2)
      if (battery <= BATTERY_CRITICAL) {
        events.push({ text: `Shuttle ${shuttle.id}: battery ${Math.round(battery)}%, auto-sent to charger`, tone: "warn" })
        return { ...shuttle, battery, status: "to-charger", task: chargerTask(shuttle) }
      }
      if (Math.random() < 0.18) {
        events.push({ text: `Shuttle ${shuttle.id}: task complete at row ${shuttle.row}`, tone: "info" })
        return { ...shuttle, battery, status: "idle", task: null, carrying: false }
      }
      return { ...shuttle, battery }
    }
    case "idle": {
      const battery = Math.max(0, shuttle.battery - 0.2)
      if (autoRun && battery > BATTERY_CRITICAL && Math.random() < 0.3) {
        const row = 1 + Math.floor(Math.random() * ROWS_PER_FLOOR[shuttle.floor])
        const code = CODES[Math.floor(Math.random() * CODES.length)]
        const inbound = Math.random() < 0.5
        const task = inbound ? `Store ${code} in to row ${row}` : `Retrieve ${code} out of row ${row}`
        events.push({ text: `Shuttle ${shuttle.id}: ${task}`, tone: "info" })
        return { ...shuttle, battery, row, status: "working", task, carrying: true }
      }
      return { ...shuttle, battery }
    }
    case "to-charger": {
      const battery = Math.max(0, shuttle.battery - 0.5)
      const row = Math.max(0, shuttle.row - 1)
      if (row === 0) {
        events.push({ text: `Shuttle ${shuttle.id}: docked at charger ${CHARGER_FOR_FLOOR[shuttle.floor]}`, tone: "info" })
        return {
          ...shuttle,
          battery,
          row,
          status: "charging",
          task: `Charging at ${CHARGER_FOR_FLOOR[shuttle.floor]}`,
          carrying: false,
        }
      }
      return { ...shuttle, battery, row }
    }
    case "charging": {
      const battery = Math.min(BATTERY_FULL, shuttle.battery + 3)
      if (battery >= BATTERY_FULL) {
        events.push({ text: `Shuttle ${shuttle.id}: fully charged, back in service`, tone: "info" })
        return { ...shuttle, battery, status: "idle", task: null }
      }
      return { ...shuttle, battery }
    }
    default:
      return shuttle
  }
}

export function ShuttleControlDashboard() {
  const [shuttles, setShuttles] = useState<Shuttle[]>(buildInitialShuttles)
  const [events, setEvents] = useState<ControlEvent[]>([])
  const [autoRun, setAutoRun] = useState(true)
  const shuttlesRef = useRef(shuttles)
  const autoRunRef = useRef(autoRun)
  const eventSeq = useRef(0)

  useEffect(() => {
    shuttlesRef.current = shuttles
  }, [shuttles])

  useEffect(() => {
    autoRunRef.current = autoRun
  }, [autoRun])

  const pushEvents = useCallback((drafts: EventDraft[]) => {
    if (drafts.length === 0) return
    const time = timestamp()
    const entries = drafts.map((draft) => {
      eventSeq.current += 1
      return { ...draft, id: `s${eventSeq.current}`, time }
    })
    setEvents((prev) => [...entries.reverse(), ...prev].slice(0, MAX_EVENTS))
  }, [])

  const update = useCallback((id: string, patch: Partial<Shuttle>) => {
    const next = shuttlesRef.current.map((s) => (s.id === id ? { ...s, ...patch } : s))
    shuttlesRef.current = next
    setShuttles(next)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      const drafts: EventDraft[] = []
      const next = shuttlesRef.current.map((s) => advance(s, autoRunRef.current, drafts))
      shuttlesRef.current = next
      setShuttles(next)
      pushEvents(drafts)
    }, TICK_MS)
    return () => clearInterval(timer)
  }, [pushEvents])

  const sendToCharger = useCallback(
    (shuttle: Shuttle) => {
      if (!canSendToCharger(shuttle)) return
      update(shuttle.id, { status: "to-charger", task: chargerTask(shuttle) })
      pushEvents([
        {
          text: `Shuttle ${shuttle.id}: MANUAL send to charger ${CHARGER_FOR_FLOOR[shuttle.floor]} (${Math.round(shuttle.battery)}%)`,
          tone: "warn",
        },
      ])
    },
    [pushEvents, update],
  )

  const sendAllLow = useCallback(() => {
    shuttlesRef.current
      .filter((s) => s.battery <= BATTERY_LOW && canSendToCharger(s))
      .forEach((s) => sendToCharger(s))
  }, [sendToCharger])

  const release = useCallback(
    (shuttle: Shuttle) => {
      update(shuttle.id, { status: "idle", task: null })
      pushEvents([{ text: `Shuttle ${shuttle.id}: released from charger at ${Math.round(shuttle.battery)}%`, tone: "info" }])
    },
    [pushEvents, update],
  )

  const handleAction = useCallback(
    (shuttle: Shuttle, action: ShuttleAction) => {
      switch (action) {
        case "pause":
          update(shuttle.id, { status: "paused" })
          pushEvents([{ text: `Shuttle ${shuttle.id}: paused by operator`, tone: "warn" }])
          break
        case "resume":
          update(shuttle.id, { status: shuttle.task ? "working" : "idle" })
          pushEvents([{ text: `Shuttle ${shuttle.id}: resumed`, tone: "info" }])
          break
        case "set-fault":
          update(shuttle.id, { status: "fault" })
          pushEvents([{ text: `Shuttle ${shuttle.id}: FAULT set at ${shuttle.row === 0 ? "charger" : `row ${shuttle.row}`}`, tone: "alarm" }])
          break
        case "clear-fault":
          update(shuttle.id, { status: "idle", task: null, carrying: false })
          pushEvents([{ text: `Shuttle ${shuttle.id}: fault cleared`, tone: "info" }])
          break
      }
    },
    [pushEvents, update],
  )

  const faultCount = shuttles.filter((s) => s.status === "fault").length
  const chargingCount = shuttles.filter((s) => s.status === "charging" || s.status === "to-charger").length

  return (
    <div className="flex min-h-dvh flex-col bg-fc-bg text-fc-ink">
      <ControlHeader
        status={
          <>
            Shuttle Control · {chargingCount} charging ·{" "}
            <span className={faultCount > 0 ? "font-semibold text-fc-alarm" : undefined}>
              {faultCount} {faultCount === 1 ? "fault" : "faults"}
            </span>
          </>
        }
      />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-3 p-3 md:gap-4 md:p-6">
        <section aria-labelledby="shuttles-heading" className="flex flex-col gap-3">
          <h2 id="shuttles-heading" className="sr-only">
            Shuttles
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {shuttles.map((shuttle) => (
              <ShuttleCard key={shuttle.id} shuttle={shuttle} onAction={handleAction} />
            ))}
          </div>
        </section>

        <BatteryPanel shuttles={shuttles} onSendToCharger={sendToCharger} onRelease={release} onSendAllLow={sendAllLow} />

        <EventLog
          events={events}
          autoRun={autoRun}
          onAutoRunChange={setAutoRun}
          emptyMessage="No events yet. Send a shuttle to the charger or let the simulation run."
        />
      </main>
    </div>
  )
}
