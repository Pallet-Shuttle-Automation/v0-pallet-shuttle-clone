"use client"

import { useEffect, useRef, useState } from "react"
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  Move,
  Square,
  BatteryCharging,
  Wrench,
} from "lucide-react"
import { shuttles as initialShuttles, type ShuttleSnapshot } from "@/lib/triumph/tags"
import { ShuttleTrack } from "@/components/triumph/shuttle-track"
import { CommandLog, type LogEntry } from "@/components/triumph/command-log"
import { ConfirmCommand } from "@/components/triumph/confirm-command"
import { cn } from "@/lib/utils"

const LIFT_LEVELS = ["Bottom", "Middle", "Top"] as const
type LiftLevel = (typeof LIFT_LEVELS)[number]

type Shuttle = ShuttleSnapshot & { target: number | null; liftLevel: LiftLevel }
type Speed = "creep" | "slow"

const SPEED_MM_PER_TICK: Record<Speed, number> = { creep: 50, slow: 200 }
const TICK_MS = 100
export const CHARGER_MM = 0

function isOutOfService(status: ShuttleSnapshot["status"]) {
  return status === "Faulted" || status === "Offline for Maintenance"
}

export function ShuttleControlPanel() {
  const [fleet, setFleet] = useState<Shuttle[]>(() =>
    initialShuttles.map((s) => ({ ...s, target: null, liftLevel: s.palletPresent ? "Top" : "Bottom" })),
  )
  const [selectedId, setSelectedId] = useState(fleet[0].id)
  const [speed, setSpeed] = useState<Speed>("creep")
  const [log, setLog] = useState<LogEntry[]>([])
  const [manualOpen, setManualOpen] = useState(false)
  const jogTimer = useRef<ReturnType<typeof setInterval> | null>(null)

  // The mobile manual screen is a full-screen layer; lock page scroll and close it on Escape or when widening to tablet.
  useEffect(() => {
    if (!manualOpen) return
    const desktop = window.matchMedia("(min-width: 768px)")
    const close = () => setManualOpen(false)
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close()
    const onResize = () => desktop.matches && close()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    desktop.addEventListener("change", onResize)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKey)
      desktop.removeEventListener("change", onResize)
    }
  }, [manualOpen])

  const shuttle = fleet.find((s) => s.id === selectedId)!
  const manual = shuttle.mode === "Manual"
  const maintenanceMm = shuttle.laneLengthMm

  function addLog(message: string) {
    setLog((prev) => [{ id: crypto.randomUUID(), time: new Date(), shuttle: selectedId, message }, ...prev].slice(0, 50))
  }

  function update(id: string, patch: Partial<Shuttle> | ((s: Shuttle) => Partial<Shuttle>)) {
    setFleet((prev) => prev.map((s) => (s.id === id ? { ...s, ...(typeof patch === "function" ? patch(s) : patch) } : s)))
  }

  // Drive any shuttle that has a target toward it (simulated motion for the draft).
  useEffect(() => {
    if (!fleet.some((s) => s.target !== null)) return
    const timer = setInterval(() => {
      setFleet((prev) =>
        prev.map((s) => {
          if (s.target === null) return s
          const step = SPEED_MM_PER_TICK.slow * 2
          const diff = s.target - s.positionMm
          if (Math.abs(diff) <= step) {
            const atCharger = s.target === CHARGER_MM
            return { ...s, positionMm: s.target, target: null, status: atCharger ? "Charging" : "Offline for Maintenance" }
          }
          return { ...s, positionMm: s.positionMm + Math.sign(diff) * step, status: "Working" }
        }),
      )
    }, TICK_MS)
    return () => clearInterval(timer)
  }, [fleet])

  function startJog(direction: 1 | -1) {
    if (!manual || shuttle.target !== null) return
    stopJog()
    const id = shuttle.id
    addLog(`Jog ${direction > 0 ? "forward" : "reverse"} (${speed})`)
    jogTimer.current = setInterval(() => {
      update(id, (s) => ({
        status: "Working",
        positionMm: Math.min(s.laneLengthMm, Math.max(0, s.positionMm + direction * SPEED_MM_PER_TICK[speed])),
      }))
    }, TICK_MS)
  }

  function stopJog() {
    if (!jogTimer.current) return
    clearInterval(jogTimer.current)
    jogTimer.current = null
    update(selectedId, { status: "Idle" })
  }

  useEffect(() => () => {
    if (jogTimer.current) clearInterval(jogTimer.current)
  }, [])

  function setMode(mode: Shuttle["mode"]) {
    update(shuttle.id, { mode })
    addLog(`Mode set to ${mode}`)
  }

  function stopAll() {
    stopJog()
    update(shuttle.id, { target: null, status: "Idle" })
    addLog("STOP issued")
  }

  const liftIndex = LIFT_LEVELS.indexOf(shuttle.liftLevel)

  function setLift(level: LiftLevel) {
    if (!manual || level === shuttle.liftLevel) return
    update(shuttle.id, { liftLevel: level })
    addLog(`Lift to ${level.toLowerCase()}`)
  }

  function stepLift(direction: 1 | -1) {
    const next = LIFT_LEVELS[liftIndex + direction]
    if (!manual || !next) return
    update(shuttle.id, { liftLevel: next })
    addLog(`Lift ${direction > 0 ? "up" : "down"} to ${next.toLowerCase()}`)
  }

  function sendTo(destination: "charger" | "maintenance") {
    const target = destination === "charger" ? CHARGER_MM : maintenanceMm
    update(shuttle.id, { target, status: "Working" })
    addLog(destination === "charger" ? "Send to charger" : "Send to maintenance access")
  }

  const modeToggle = (
    <div role="group" aria-label="Control mode" className="flex rounded-md border border-hmi-line bg-hmi p-1">
      {(["Auto", "Manual"] as const).map((m) => (
        <button
          key={m}
          type="button"
          onClick={() => setMode(m)}
          aria-pressed={shuttle.mode === m}
          className={cn(
            "rounded px-4 py-2 text-sm font-semibold md:py-1",
            shuttle.mode === m
              ? m === "Manual"
                ? "bg-hmi-warn text-hmi-ink"
                : "bg-hmi-ink text-hmi-panel"
              : "text-hmi-ink",
          )}
        >
          {m}
        </button>
      ))}
    </div>
  )

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[220px_1fr] xl:grid-cols-[220px_1fr_340px]">
      <nav aria-label="Select shuttle" className="flex flex-col overflow-hidden rounded-md border border-hmi-line bg-hmi-panel">
        <h2 className="border-b border-hmi-line px-4 py-3 text-sm font-bold uppercase tracking-wider">Shuttles</h2>
        <ul className="flex flex-row overflow-x-auto lg:flex-col">
          {fleet.map((s) => (
            <li key={s.id} className="min-w-36 flex-1 lg:min-w-0">
              <button
                type="button"
                onClick={() => {
                  stopJog()
                  setSelectedId(s.id)
                }}
                aria-current={s.id === selectedId ? "true" : undefined}
                className={cn(
                  "flex w-full flex-col items-start gap-0.5 border-b border-hmi-line px-4 py-3 text-left transition-colors",
                  s.id === selectedId ? "bg-hmi-ink text-hmi-panel" : "hover:bg-hmi",
                )}
              >
                <span className="flex w-full items-center justify-between font-mono text-sm font-bold">
                  {s.id}
                  {s.status === "Faulted" ? (
                    <span className="rounded-sm bg-hmi-alarm px-1.5 text-[10px] text-hmi-panel">FLT</span>
                  ) : s.status === "Offline for Maintenance" ? (
                    <span className="rounded-sm bg-hmi-alarm px-1.5 text-[10px] text-hmi-panel">OFF</span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-hmi-ok">
                      <span aria-hidden="true" className="size-2 rounded-full bg-hmi-ok" />
                      OK
                    </span>
                  )}
                </span>
                <span
                  className={cn(
                    "text-xs font-semibold",
                    isOutOfService(s.status) ? "text-hmi-alarm" : "text-hmi-ok",
                  )}
                >
                  {s.status}
                </span>
                <span className="text-xs opacity-75">
                  {s.mode} &middot; {s.batteryPct}%
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex flex-col gap-5">
        <section aria-labelledby="shuttle-status" className="rounded-md border border-hmi-line bg-hmi-panel">
          <header className="flex flex-wrap items-center justify-between gap-3 border-b border-hmi-line px-4 py-3">
            <h2 id="shuttle-status" className="font-mono text-lg font-bold">
              {shuttle.id} <span className="font-sans text-sm font-normal opacity-70">Lane {shuttle.lane}</span>
            </h2>
            {modeToggle}
          </header>

          <div className="flex flex-col gap-6 p-4">
            <ShuttleTrack
              positionMm={shuttle.positionMm}
              laneLengthMm={shuttle.laneLengthMm}
              targetMm={shuttle.target}
              chargerMm={CHARGER_MM}
              maintenanceMm={maintenanceMm}
              faulted={shuttle.status === "Faulted"}
            />

            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-hmi-line bg-hmi-line sm:grid-cols-4">
              {[
                {
                  label: "Status",
                  value: shuttle.status,
                  alarm: isOutOfService(shuttle.status),
                  ok: !isOutOfService(shuttle.status),
                },
                { label: "Position", value: `${shuttle.positionMm.toLocaleString()} mm` },
                { label: "Battery", value: `${shuttle.batteryPct}%`, alarm: shuttle.batteryPct < 20 },
                { label: "Lift", value: shuttle.liftLevel.toUpperCase() },
                { label: "Pallet", value: shuttle.palletPresent ? "Present" : "Empty" },
                { label: "Fault code", value: shuttle.faultCode || "None", alarm: shuttle.faultCode > 0 },
                { label: "Speed", value: speed === "creep" ? "Creep" : "Slow" },
                { label: "Target", value: shuttle.target === null ? "—" : `${shuttle.target.toLocaleString()} mm` },
              ].map((item) => (
                <div key={item.label} className={cn("flex flex-col gap-0.5 bg-hmi-panel px-3 py-2", item.alarm && "bg-hmi-alarm/10")}>
                  <dt className="text-xs uppercase tracking-wider opacity-60">{item.label}</dt>
                  <dd
                    className={cn(
                      "flex items-center gap-2 font-mono text-base font-semibold tabular-nums",
                      item.alarm && "text-hmi-alarm",
                      "ok" in item && item.ok && "text-hmi-ok",
                    )}
                  >
                    {"ok" in item && item.ok && <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-hmi-ok" />}
                  {item.label === "Status" && item.alarm && (
                    <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-hmi-alarm" />
                  )}
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <button
          type="button"
          onClick={() => setManualOpen(true)}
          className="flex items-center justify-between gap-3 rounded-md border-2 border-hmi-ink bg-hmi-panel px-4 py-4 text-left transition-colors active:bg-hmi md:hidden"
        >
          <span className="flex items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-hmi-ink text-hmi-panel">
              <Move aria-hidden="true" className="size-5" />
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="font-bold">Manual Movement</span>
              <span className="text-xs leading-relaxed opacity-70">Jog, lift, and send-to controls for {shuttle.id}</span>
            </span>
          </span>
          <ChevronRight aria-hidden="true" className="size-5 shrink-0" />
        </button>

        <CommandLog entries={log} className="hidden xl:flex" />
      </div>

      <aside
        aria-label={`${shuttle.id} manual controls`}
        className={cn(
          "flex-col gap-5 md:grid md:grid-cols-2 md:items-start lg:col-span-2 xl:col-span-1 xl:flex",
          manualOpen
            ? "fixed inset-0 z-[60] flex overflow-y-auto overscroll-contain bg-hmi p-4 pb-10 md:static md:z-auto md:overflow-visible md:bg-transparent md:p-0"
            : "hidden",
        )}
      >
        <div className="flex flex-col gap-4 md:hidden">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setManualOpen(false)}
              className="flex items-center gap-1.5 rounded-md border border-hmi-line bg-hmi-panel px-3 py-2.5 text-sm font-semibold"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              Back
            </button>
            {modeToggle}
          </div>

          <div className="flex flex-col gap-1">
            <h2 className="flex items-baseline gap-2 text-xl font-bold">
              <span className="font-mono">{shuttle.id}</span>
              <span className="text-base font-semibold">Manual Movement</span>
            </h2>
            <p className="text-sm opacity-70">
              Lane {shuttle.lane} &middot;{" "}
              <span className={cn("font-semibold", isOutOfService(shuttle.status) ? "text-hmi-alarm" : "text-hmi-ok")}>
                {shuttle.status}
              </span>
            </p>
          </div>

          <div className="flex flex-col gap-3 rounded-md border border-hmi-line bg-hmi-panel p-3">
            <ShuttleTrack
              positionMm={shuttle.positionMm}
              laneLengthMm={shuttle.laneLengthMm}
              targetMm={shuttle.target}
              chargerMm={CHARGER_MM}
              maintenanceMm={maintenanceMm}
              faulted={shuttle.status === "Faulted"}
            />
            <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-sm border border-hmi-line bg-hmi-line">
              {[
                { label: "Position", value: `${shuttle.positionMm.toLocaleString()} mm` },
                { label: "Lift", value: shuttle.liftLevel.toUpperCase() },
                { label: "Battery", value: `${shuttle.batteryPct}%` },
              ].map((item) => (
                <div key={item.label} className="flex flex-col gap-0.5 bg-hmi-panel px-2 py-1.5">
                  <dt className="text-[10px] uppercase tracking-wider opacity-60">{item.label}</dt>
                  <dd className="font-mono text-sm font-semibold tabular-nums">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <section className="flex flex-col gap-4 rounded-md border border-hmi-line bg-hmi-panel p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider">Manual Jog</h2>
            <div role="group" aria-label="Jog speed" className="flex rounded-md border border-hmi-line bg-hmi p-0.5 text-xs">
              {(["creep", "slow"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSpeed(s)}
                  aria-pressed={speed === s}
                  className={cn("rounded px-3 py-2 font-semibold capitalize md:py-1", speed === s && "bg-hmi-ink text-hmi-panel")}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {!manual && (
            <p className="rounded-sm border border-hmi-warn bg-hmi-warn/15 px-3 py-2 text-xs leading-relaxed">
              Switch {shuttle.id} to <strong>Manual</strong> mode to enable jog controls.
            </p>
          )}

          <div className="mx-auto grid w-full max-w-80 grid-cols-3 gap-3 md:max-w-64 md:gap-2">
            <JogButton label="Jog reverse (hold)" disabled={!manual} onHoldStart={() => startJog(-1)} onHoldEnd={stopJog}>
              <ChevronLeft aria-hidden="true" className="size-6" />
            </JogButton>
            <button
              type="button"
              onClick={stopAll}
              className="flex aspect-square flex-col items-center justify-center gap-1 rounded-md bg-hmi-alarm text-xs font-black uppercase tracking-wider text-hmi-panel hover:bg-hmi-alarm/90"
            >
              <Square aria-hidden="true" className="size-5 fill-current" />
              Stop
            </button>
            <JogButton label="Jog forward (hold)" disabled={!manual} onHoldStart={() => startJog(1)} onHoldEnd={stopJog}>
              <ChevronRight aria-hidden="true" className="size-6" />
            </JogButton>
          </div>
          <p className="text-xs leading-relaxed opacity-70">Hold the arrow buttons to jog along the lane. Release to stop.</p>
        </section>

        <section aria-labelledby="lift-heading" className="flex flex-col gap-4 rounded-md border border-hmi-line bg-hmi-panel p-4">
          <div className="flex items-center justify-between">
            <h2 id="lift-heading" className="text-sm font-bold uppercase tracking-wider">Lift</h2>
            <span className="font-mono text-xs font-semibold">{shuttle.liftLevel.toUpperCase()}</span>
          </div>

          <div className="flex gap-3">
            <div role="group" aria-label="Lift position" className="flex flex-1 flex-col gap-2">
              {[...LIFT_LEVELS].reverse().map((level) => {
                const active = shuttle.liftLevel === level
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setLift(level)}
                    disabled={!manual}
                    aria-pressed={active}
                    className={cn(
                      "flex items-center justify-between rounded-md border-2 px-3 py-3.5 text-sm md:py-2.5 font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40",
                      active
                        ? "border-hmi-ink bg-hmi-ink text-hmi-panel"
                        : "border-hmi-ink bg-hmi text-hmi-ink hover:bg-hmi-line disabled:border-hmi-line disabled:hover:bg-hmi",
                    )}
                  >
                    {level}
                    <span
                      aria-hidden="true"
                      className={cn("size-2 rounded-full", active ? "bg-hmi-active" : "bg-hmi-line")}
                    />
                  </button>
                )
              })}
            </div>

            <div className="flex w-16 flex-col gap-2">
              <JogButton label="Lift up one level" disabled={!manual || liftIndex === LIFT_LEVELS.length - 1} onClick={() => stepLift(1)}>
                <span className="flex flex-col items-center text-[10px] font-bold uppercase">
                  <ChevronUp aria-hidden="true" className="size-5" />
                  Up
                </span>
              </JogButton>
              <JogButton label="Lift down one level" disabled={!manual || liftIndex === 0} onClick={() => stepLift(-1)}>
                <span className="flex flex-col items-center text-[10px] font-bold uppercase">
                  Down
                  <ChevronDown aria-hidden="true" className="size-5" />
                </span>
              </JogButton>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-3 rounded-md border border-hmi-line bg-hmi-panel p-4">
          <h2 className="text-sm font-bold uppercase tracking-wider">Send To</h2>
          <ConfirmCommand
            title={`Send ${shuttle.id} to charger?`}
            description={`${shuttle.id} will travel to the charger at the lane entrance and begin charging.`}
            confirmLabel="Send to charger"
            disabled={shuttle.target !== null}
            onConfirm={() => sendTo("charger")}
          >
            <BatteryCharging aria-hidden="true" className="size-5" />
            Send to Charger
          </ConfirmCommand>
          <ConfirmCommand
            title={`Send ${shuttle.id} to maintenance access?`}
            description={`${shuttle.id} will travel to the maintenance access point and be locked out of automatic operation until released.`}
            confirmLabel="Send to maintenance"
            disabled={shuttle.target !== null}
            onConfirm={() => sendTo("maintenance")}
          >
            <Wrench aria-hidden="true" className="size-5" />
            Send to Maintenance Access
          </ConfirmCommand>
        </section>

        <CommandLog entries={log} className="md:col-span-2 xl:hidden" />
      </aside>
    </div>
  )
}

function JogButton({
  label,
  disabled,
  onClick,
  onHoldStart,
  onHoldEnd,
  children,
}: {
  label: string
  disabled?: boolean
  onClick?: () => void
  onHoldStart?: () => void
  onHoldEnd?: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      onPointerDown={onHoldStart}
      onPointerUp={onHoldEnd}
      onPointerLeave={onHoldEnd}
      onPointerCancel={onHoldEnd}
      onKeyDown={(e) => {
        if (onHoldStart && (e.key === " " || e.key === "Enter") && !e.repeat) onHoldStart()
      }}
      onKeyUp={(e) => {
        if (onHoldEnd && (e.key === " " || e.key === "Enter")) onHoldEnd()
      }}
      className="flex aspect-square touch-none select-none items-center justify-center rounded-md border-2 border-hmi-ink bg-hmi text-hmi-ink transition-colors hover:bg-hmi-line active:bg-hmi-ink active:text-hmi-panel disabled:cursor-not-allowed disabled:border-hmi-line disabled:opacity-40 disabled:hover:bg-hmi"
    >
      {children}
    </button>
  )
}
