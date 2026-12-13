"use client"

import type { ReactNode } from "react"
import { AlertTriangle, Eraser, Minus, Plus, Wrench } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { LANE_CAPACITY, LANE_HARD_LIMIT, type Lane } from "@/lib/freeman/control"
import { cn } from "@/lib/utils"

export type LaneAction = "add" | "remove" | "toggle-fault" | "clear"

interface LaneTileProps {
  lane: Lane
  onAction: (lane: Lane, action: LaneAction) => void
}

export function LaneTile({ lane, onAction }: LaneTileProps) {
  const overCapacity = lane.count > LANE_CAPACITY
  const tone = lane.fault ? "bg-fc-alarm" : lane.direction === "inbound" ? "bg-fc-in" : "bg-fc-out"
  const directionLabel = lane.direction === "inbound" ? "Inbound" : "Outbound"

  return (
    <div className="flex flex-col items-center gap-1">
      <span
        className={cn(
          "font-mono text-lg font-bold tabular-nums leading-none md:text-xl",
          overCapacity ? "text-fc-alarm" : "text-fc-ink/80",
        )}
        aria-hidden="true"
      >
        {lane.count}
      </span>
      <Popover>
        <PopoverTrigger asChild>
          <button
            type="button"
            className={cn(
              "flex aspect-[4/3] w-full items-center justify-center rounded-md border border-fc-ink/25 text-sm font-bold tracking-wide text-fc-ink shadow-[inset_0_-3px_0_oklch(0_0_0/0.25)] transition",
              "hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-ink focus-visible:ring-offset-2 focus-visible:ring-offset-fc-panel active:translate-y-px md:text-base",
              tone,
            )}
            aria-label={`${directionLabel} ${lane.floor} floor row ${lane.row}, ${lane.code}, ${lane.count} pallets${lane.fault ? ", fault" : ""}${overCapacity ? ", over capacity" : ""}`}
          >
            {lane.code}
          </button>
        </PopoverTrigger>
        <PopoverContent className="w-64 border-fc-line bg-fc-panel p-0 text-fc-ink" align="center">
          <div className="flex flex-col gap-1 border-b border-fc-line p-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-fc-ink/60">
              {directionLabel} · {lane.id}
            </p>
            <p className="text-lg font-bold leading-tight">{lane.code}</p>
            <p className="text-sm text-fc-ink/70">
              <span className="capitalize">{lane.floor}</span> floor, row {lane.row} ·{" "}
              <span className={cn("font-mono tabular-nums", overCapacity && "text-fc-alarm")}>
                {lane.count}/{LANE_CAPACITY}
              </span>{" "}
              pallets
            </p>
            {lane.fault && (
              <p className="flex items-center gap-1.5 text-sm font-semibold text-fc-alarm">
                <AlertTriangle className="size-4" aria-hidden="true" />
                Lane in fault
              </p>
            )}
          </div>
          <div className="grid grid-cols-2 gap-2 p-3">
            <ActionButton
              icon={<Plus className="size-4" aria-hidden="true" />}
              label="Add pallet"
              disabled={lane.fault || lane.count >= LANE_HARD_LIMIT}
              onClick={() => onAction(lane, "add")}
            />
            <ActionButton
              icon={<Minus className="size-4" aria-hidden="true" />}
              label="Remove"
              disabled={lane.fault || lane.count === 0}
              onClick={() => onAction(lane, "remove")}
            />
            <ActionButton
              icon={<Wrench className="size-4" aria-hidden="true" />}
              label={lane.fault ? "Clear fault" : "Set fault"}
              onClick={() => onAction(lane, "toggle-fault")}
            />
            <ActionButton
              icon={<Eraser className="size-4" aria-hidden="true" />}
              label="Clear lane"
              disabled={lane.count === 0}
              onClick={() => onAction(lane, "clear")}
            />
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}

function ActionButton({
  icon,
  label,
  disabled,
  onClick,
}: {
  icon: ReactNode
  label: string
  disabled?: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="flex items-center justify-center gap-1.5 rounded-md border border-fc-line bg-fc-bg px-2 py-2 text-sm font-semibold text-fc-ink transition hover:border-fc-ink/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-ink disabled:cursor-not-allowed disabled:opacity-40"
    >
      {icon}
      {label}
    </button>
  )
}
