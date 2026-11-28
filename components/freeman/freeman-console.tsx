"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Boxes, Map as MapIcon, Radio } from "lucide-react"
import { SystemMap } from "@/components/freeman/system-map"
import { TaskPanel } from "@/components/freeman/task-panel"
import { InventoryTable } from "@/components/freeman/inventory-table"
import {
  FIXED_POINTS,
  buildInitialLocations,
  initialShuttle,
  sparkplugTopic,
  type CommandAck,
  type CommandRequest,
  type Level,
  type ShuttleStatus,
  type StorageLocation,
} from "@/lib/freeman/system"
import { cn } from "@/lib/utils"

type Tab = "operations" | "inventory"

interface LogEntry {
  id: string
  time: string
  text: string
  tone: "info" | "ok" | "alarm"
}

const MOVE_MS = 3500
const CHARGER = FIXED_POINTS.find((p) => p.kind === "charger")!

export function FreemanConsole() {
  const [tab, setTab] = useState<Tab>("operations")
  const [locations, setLocations] = useState<StorageLocation[]>(buildInitialLocations)
  const [shuttle, setShuttle] = useState<ShuttleStatus>(initialShuttle)
  const [level, setLevel] = useState<Level>(1)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [log, setLog] = useState<LogEntry[]>([])
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  const byId = useMemo(() => new Map(locations.map((l) => [l.id, l])), [locations])
  const selected = selectedId ? byId.get(selectedId) ?? null : null

  const shuttleRef = useRef(shuttle)
  useEffect(() => {
    shuttleRef.current = shuttle
  }, [shuttle])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  useEffect(() => {
    if (shuttle.state !== "Charging") return
    const t = setInterval(() => {
      setShuttle((s) => (s.batteryPct >= 100 ? { ...s, batteryPct: 100, state: "Idle" } : { ...s, batteryPct: s.batteryPct + 1 }))
    }, 1000)
    return () => clearInterval(t)
  }, [shuttle.state])

  function addLog(text: string, tone: LogEntry["tone"] = "info") {
    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })
    setLog((prev) => [{ id: crypto.randomUUID(), time, text, tone }, ...prev].slice(0, 30))
  }

  function later(fn: () => void, ms = MOVE_MS) {
    timers.current.push(setTimeout(fn, ms))
  }

  async function send(cmd: CommandRequest): Promise<CommandAck | null> {
    setBusy(true)
    try {
      const res = await fetch("/api/freeman/command", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cmd),
      })
      const ack = (await res.json()) as CommandAck
      if (!res.ok || !ack.ok) {
        addLog(`${cmd.type} rejected: ${ack.error ?? res.statusText}`, "alarm")
        return null
      }
      addLog(`${cmd.type}${cmd.locationId ? ` ${cmd.locationId}` : ""} sent (${ack.commandId}) to ${ack.metric}`)
      return ack
    } catch {
      addLog(`${cmd.type} failed: gateway unreachable`, "alarm")
      return null
    } finally {
      setBusy(false)
    }
  }

  function updateLocation(id: string, patch: Partial<StorageLocation>) {
    setLocations((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)))
  }

  function nextEmptyAfter(loc: StorageLocation, list: StorageLocation[]) {
    const sameLevel = list.filter((l) => l.level === loc.level)
    const idx = sameLevel.findIndex((l) => l.id === loc.id)
    return [...sameLevel.slice(idx + 1), ...sameLevel.slice(0, idx)].find((l) => l.status === "empty") ?? null
  }

  async function runMove(kind: "PutAway" | "Retrieve") {
    if (!selected) return
    const target = selected
    const ack = await send({ type: kind, locationId: target.id })
    if (!ack) return
    updateLocation(target.id, { status: "reserved" })
    setShuttle((s) => ({ ...s, state: "Working" }))
    later(() => {
      setShuttle((s) => ({
        ...s,
        state: "Idle",
        level: target.level,
        row: target.row,
        bay: target.bay,
        batteryPct: Math.max(0, s.batteryPct - 2),
      }))
      setLocations((prev) => {
        const next = prev.map((l) => {
          if (l.id !== target.id) return l
          if (kind === "Retrieve") return { ...l, status: "empty" as const, pallet: null }
          const n = Math.floor(Math.random() * 900000) + 100000
          return {
            ...l,
            status: "occupied" as const,
            pallet: { lpn: `LPN${n}`, sku: "FRM-NEW", description: "Inbound pallet from I/O station", storedAt: new Date().toISOString().slice(0, 10) },
          }
        })
        if (kind === "PutAway" && shuttleRef.current.autoIndexing) {
          const nxt = nextEmptyAfter(target, next)
          if (nxt) setSelectedId(nxt.id)
        }
        return next
      })
      addLog(`${kind === "PutAway" ? "Put away" : "Retrieval"} complete at ${target.id}`, "ok")
    })
  }

  async function sendToCharge() {
    const ack = await send({ type: "SendToCharge" })
    if (!ack) return
    setShuttle((s) => ({ ...s, state: "Working" }))
    later(() => {
      setShuttle((s) => ({ ...s, state: "Charging", row: CHARGER.row, bay: CHARGER.bay }))
      addLog("Shuttle docked at charger", "ok")
    })
  }

  async function setAutoIndexing(enabled: boolean) {
    const ack = await send({ type: "AutoIndexing", enabled })
    if (!ack) return
    setShuttle((s) => ({ ...s, autoIndexing: enabled }))
  }

  function locate(id: string) {
    const loc = byId.get(id)
    if (!loc) return
    setLevel(loc.level)
    setSelectedId(id)
    setTab("operations")
  }

  return (
    <div className="flex flex-1 flex-col">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hmi-line bg-hmi px-4 py-2 md:px-6">
        <div role="tablist" aria-label="Console views" className="flex gap-1">
          <TabButton id="operations" current={tab} onSelect={setTab} icon={<MapIcon className="size-4" aria-hidden="true" />}>
            Operations
          </TabButton>
          <TabButton id="inventory" current={tab} onSelect={setTab} icon={<Boxes className="size-4" aria-hidden="true" />}>
            Current Inventory
          </TabButton>
        </div>
        <p className="flex items-center gap-2 text-xs text-hmi-ink/70">
          <Radio className="size-4 text-hmi-warn" aria-hidden="true" />
          <span>
            Ignition Sparkplug B <span className="font-semibold text-hmi-ink">simulated</span>
            <span className="hidden font-mono lg:inline"> {sparkplugTopic()}</span>
          </span>
        </p>
      </div>

      <main className="flex-1 px-4 py-4 md:px-6">
        {tab === "operations" ? (
          <div id="panel-operations" role="tabpanel" aria-labelledby="tab-operations" className="grid gap-4 lg:grid-cols-[1fr_22rem]">
            <div className="flex flex-col gap-4">
              <SystemMap
                level={level}
                onLevelChange={setLevel}
                locations={byId}
                selectedId={selectedId}
                onSelect={setSelectedId}
                shuttle={shuttle}
              />
              <section aria-labelledby="log-heading" className="rounded-md border border-hmi-line bg-hmi-panel p-4">
                <h2 id="log-heading" className="mb-2 text-base font-bold">Command Log</h2>
                {log.length === 0 ? (
                  <p className="text-sm text-hmi-ink/60">No commands sent yet.</p>
                ) : (
                  <ol className="flex max-h-48 flex-col gap-1 overflow-y-auto font-mono text-xs" aria-live="polite">
                    {log.map((e) => (
                      <li key={e.id} className="flex gap-3">
                        <span className="text-hmi-ink/50">{e.time}</span>
                        <span className={cn(e.tone === "ok" && "text-hmi-ok", e.tone === "alarm" && "text-hmi-alarm")}>{e.text}</span>
                      </li>
                    ))}
                  </ol>
                )}
              </section>
            </div>
            <TaskPanel
              location={selected}
              shuttle={shuttle}
              busy={busy}
              onPutAway={() => runMove("PutAway")}
              onRetrieve={() => runMove("Retrieve")}
              onSendToCharge={sendToCharge}
              onAutoIndexing={setAutoIndexing}
            />
          </div>
        ) : (
          <div id="panel-inventory" role="tabpanel" aria-labelledby="tab-inventory">
            <InventoryTable locations={locations} onLocate={locate} />
          </div>
        )}
      </main>
    </div>
  )
}

function TabButton({
  id,
  current,
  onSelect,
  icon,
  children,
}: {
  id: Tab
  current: Tab
  onSelect: (t: Tab) => void
  icon: React.ReactNode
  children: React.ReactNode
}) {
  const active = id === current
  return (
    <button
      type="button"
      role="tab"
      id={`tab-${id}`}
      aria-selected={active}
      aria-controls={`panel-${id}`}
      onClick={() => onSelect(id)}
      className={cn(
        "flex min-h-11 items-center gap-2 rounded-md px-4 text-sm font-bold transition-colors",
        active ? "bg-hmi-ink text-hmi-panel" : "text-hmi-ink hover:bg-hmi-panel",
      )}
    >
      {icon}
      {children}
    </button>
  )
}
