"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { EventLog, type ControlEvent } from "@/components/freeman/control/event-log"
import { LaneSection } from "@/components/freeman/control/lane-section"
import type { LaneAction } from "@/components/freeman/control/lane-tile"
import { LANE_CAPACITY, LANE_HARD_LIMIT, buildInitialLanes, describeLane, type Lane } from "@/lib/freeman/control"

const TICK_MS = 1600
const MAX_EVENTS = 60

function timestamp() {
  return new Date().toLocaleTimeString([], { hour12: false })
}

export function ControlDashboard() {
  const [lanes, setLanes] = useState<Lane[]>(buildInitialLanes)
  const [events, setEvents] = useState<ControlEvent[]>([])
  const [autoRun, setAutoRun] = useState(false)
  const lanesRef = useRef(lanes)
  const eventSeq = useRef(0)

  useEffect(() => {
    lanesRef.current = lanes
  }, [lanes])

  const outbound = useMemo(() => lanes.filter((l) => l.direction === "outbound"), [lanes])
  const inbound = useMemo(() => lanes.filter((l) => l.direction === "inbound"), [lanes])
  const faultCount = lanes.filter((l) => l.fault).length

  const pushEvent = useCallback((text: string, tone: ControlEvent["tone"] = "info") => {
    eventSeq.current += 1
    const entry = { id: `e${eventSeq.current}`, time: timestamp(), text, tone }
    setEvents((prev) => [entry, ...prev].slice(0, MAX_EVENTS))
  }, [])

  const patchLane = useCallback((id: string, patch: (lane: Lane) => Partial<Lane>) => {
    setLanes((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch(l) } : l)))
  }, [])

  const handleAction = useCallback(
    (lane: Lane, action: LaneAction) => {
      switch (action) {
        case "add": {
          const next = lane.count + 1
          patchLane(lane.id, () => ({ count: next }))
          pushEvent(
            `${lane.id}: ${describeLane(lane)} ${lane.direction === "inbound" ? "in to" : "queued out of"} lane (${next})`,
            next > LANE_CAPACITY ? "warn" : "info",
          )
          break
        }
        case "remove":
          patchLane(lane.id, (l) => ({ count: Math.max(0, l.count - 1) }))
          pushEvent(`${lane.id}: ${describeLane(lane)} pallet removed (${Math.max(0, lane.count - 1)})`)
          break
        case "toggle-fault":
          patchLane(lane.id, (l) => ({ fault: !l.fault }))
          pushEvent(`${lane.id}: ${describeLane(lane)} ${lane.fault ? "fault cleared" : "FAULT set"}`, lane.fault ? "info" : "alarm")
          break
        case "clear":
          patchLane(lane.id, () => ({ count: 0 }))
          pushEvent(`${lane.id}: ${describeLane(lane)} lane cleared`, "warn")
          break
      }
    },
    [patchLane, pushEvent],
  )

  const totalReset = () => {
    setLanes((prev) => prev.map((l) => ({ ...l, count: 0, fault: false })))
    setAutoRun(false)
    pushEvent("TOTAL RESET: all lanes cleared and faults acknowledged", "alarm")
  }

  useEffect(() => {
    if (!autoRun) return
    const timer = setInterval(() => {
      const current = lanesRef.current
      const healthy = current.filter((l) => !l.fault)
      const roll = Math.random()

      if (roll < 0.45) {
        const candidates = healthy.filter((l) => l.direction === "inbound" && l.count < LANE_HARD_LIMIT)
        const lane = candidates[Math.floor(Math.random() * candidates.length)]
        if (!lane) return
        patchLane(lane.id, (l) => ({ count: l.count + 1 }))
        pushEvent(`${lane.id}: ${describeLane(lane)} in to row ${lane.row}`, lane.count + 1 > LANE_CAPACITY ? "warn" : "info")
        return
      }

      if (roll < 0.8) {
        const sources = healthy.filter((l) => l.direction === "inbound" && l.count > 0)
        const source = sources[Math.floor(Math.random() * sources.length)]
        if (!source) return
        const target = healthy.find(
          (l) => l.direction === "outbound" && l.floor === source.floor && l.code === source.code && l.count < LANE_HARD_LIMIT,
        )
        if (!target) return
        setLanes((prev) =>
          prev.map((l) =>
            l.id === source.id ? { ...l, count: l.count - 1 } : l.id === target.id ? { ...l, count: l.count + 1 } : l,
          ),
        )
        pushEvent(`${source.id} → ${target.id}: shuttle moved ${source.code}, ${source.floor} floor out to row ${target.row}`)
        return
      }

      const outbound = healthy.filter((l) => l.direction === "outbound" && l.count > 0)
      const lane = outbound[Math.floor(Math.random() * outbound.length)]
      if (!lane) return
      patchLane(lane.id, (l) => ({ count: l.count - 1 }))
      pushEvent(`${lane.id}: ${describeLane(lane)} picked up for dispatch`)
    }, TICK_MS)
    return () => clearInterval(timer)
  }, [autoRun, patchLane, pushEvent])

  return (
    <div className="flex min-h-dvh flex-col bg-fc-bg text-fc-ink">
      <header className="flex items-center justify-between gap-3 border-b border-fc-line px-3 py-2 md:px-6">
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
          <p className="text-xs text-fc-ink/60 md:text-sm">
            Control Dashboard ·{" "}
            <span className={faultCount > 0 ? "font-semibold text-fc-alarm" : undefined}>
              {faultCount} {faultCount === 1 ? "fault" : "faults"}
            </span>
          </p>
        </div>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <button
              type="button"
              className="shrink-0 rounded-md border border-fc-ink/25 bg-fc-alarm px-3 py-2 text-sm font-bold text-fc-ink shadow-[inset_0_-3px_0_oklch(0_0_0/0.25)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-ink focus-visible:ring-offset-2 focus-visible:ring-offset-fc-bg md:px-8 md:py-3 md:text-lg"
            >
              Total reset
            </button>
          </AlertDialogTrigger>
          <AlertDialogContent className="border-fc-line bg-fc-panel text-fc-ink">
            <AlertDialogHeader>
              <AlertDialogTitle>Reset the whole simulation?</AlertDialogTitle>
              <AlertDialogDescription className="text-fc-ink/70">
                Every inbound and outbound lane will be emptied, all faults cleared, and auto-run stopped.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="border-fc-line bg-fc-bg text-fc-ink hover:bg-fc-bg hover:text-fc-ink">
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction onClick={totalReset} className="bg-fc-alarm text-fc-ink hover:bg-fc-alarm/90">
                Total reset
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-3 p-3 md:gap-4 md:p-6">
        <LaneSection title="Outbound" direction="outbound" lanes={outbound} onAction={handleAction} />
        <LaneSection title="Inbound" direction="inbound" lanes={inbound} onAction={handleAction} />
        <EventLog events={events} autoRun={autoRun} onAutoRunChange={setAutoRun} />
      </main>
    </div>
  )
}
