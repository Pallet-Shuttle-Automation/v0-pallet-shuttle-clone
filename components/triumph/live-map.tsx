"use client"

import { useRef, useSyncExternalStore } from "react"
import { Maximize, Minimize, MapPinned } from "lucide-react"

function subscribeFullscreen(onChange: () => void) {
  document.addEventListener("fullscreenchange", onChange)
  return () => document.removeEventListener("fullscreenchange", onChange)
}

export function LiveMap() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canFullscreen = useSyncExternalStore(
    subscribeFullscreen,
    () => document.fullscreenEnabled,
    () => false,
  )
  const isFullscreen = useSyncExternalStore(
    subscribeFullscreen,
    () => document.fullscreenElement === containerRef.current && containerRef.current !== null,
    () => false,
  )

  function toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen()
    else containerRef.current?.requestFullscreen()
  }

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden bg-hmi-ink text-hmi-panel"
      style={{
        backgroundImage:
          "linear-gradient(to right, color-mix(in oklch, var(--hmi-panel) 8%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklch, var(--hmi-panel) 8%, transparent) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-3 md:p-4">
        <div className="flex flex-col gap-1 rounded-md border border-hmi-panel/15 bg-hmi-ink/90 px-3 py-2">
          <h1 className="text-sm font-bold uppercase tracking-wider">Live System Map</h1>
          <p className="flex items-center gap-2 font-mono text-xs opacity-80">
            <span aria-hidden="true" className="size-2 rounded-full bg-hmi-warn" />
            Feed not connected
          </p>
        </div>

        {canFullscreen && (
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "Exit full screen" : "Enter full screen"}
            className="flex size-11 items-center justify-center rounded-md border border-hmi-panel/15 bg-hmi-ink/90 transition-colors hover:bg-hmi-panel/10"
          >
            {isFullscreen ? <Minimize aria-hidden="true" className="size-5" /> : <Maximize aria-hidden="true" className="size-5" />}
          </button>
        )}
      </div>

      <div className="flex h-full items-center justify-center p-6">
        <div className="flex max-w-sm flex-col items-center gap-3 text-center">
          <span className="flex size-14 items-center justify-center rounded-full border border-hmi-panel/20">
            <MapPinned aria-hidden="true" className="size-6 opacity-80" />
          </span>
          <p className="text-lg font-semibold text-balance">Live map coming soon</p>
          <p className="text-sm leading-relaxed text-pretty opacity-70">
            This area will show real-time positions of shuttles, VTUs, and sizers once the map feed is connected.
          </p>
        </div>
      </div>
    </div>
  )
}
