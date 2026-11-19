import type { TagState } from "@/lib/triumph/tags"
import { cn } from "@/lib/utils"

const LABEL: Record<TagState, string> = {
  normal: "Normal",
  active: "Active",
  ok: "Healthy",
  warn: "Warning",
  alarm: "Alarm",
}

// ISA-101: shape + color so state is readable without relying on color alone.
export function StateIndicator({ state, className }: { state: TagState; className?: string }) {
  return (
    <span className={cn("inline-flex items-center", className)} title={LABEL[state]}>
      <span
        aria-hidden="true"
        className={cn(
          "block size-2.5",
          state === "normal" && "rounded-full border border-hmi-line",
          state === "active" && "rounded-full bg-hmi-active",
          state === "ok" && "rounded-full bg-hmi-ok",
          state === "warn" && "rotate-45 bg-hmi-warn",
          state === "alarm" && "bg-hmi-alarm",
        )}
      />
      <span className="sr-only">{LABEL[state]}</span>
    </span>
  )
}
