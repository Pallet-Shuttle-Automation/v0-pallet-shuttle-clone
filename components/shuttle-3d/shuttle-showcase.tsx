"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import Link from "next/link"
import { useProgress } from "@react-three/drei"
import { ArrowLeft, Pause, Play } from "lucide-react"
import { Slider } from "@/components/ui/slider"
import type { MotionMode } from "./shuttle-model"

const ShuttleScene = dynamic(() => import("./shuttle-scene").then((m) => m.ShuttleScene), { ssr: false })

const MODES: { value: MotionMode; label: string }[] = [
  { value: "spin", label: "Rotate in place" },
  { value: "orbit", label: "Drive circle" },
]

function LoadingVeil() {
  const { active, progress } = useProgress()
  if (!active && progress >= 100) return null
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-3">
        <div className="h-px w-48 overflow-hidden bg-stage-foreground/15">
          <div className="h-full bg-accent transition-[width] duration-300" style={{ width: `${progress}%` }} />
        </div>
        <p className="font-mono text-xs uppercase tracking-widest text-stage-foreground/60">
          Loading model {Math.round(progress)}%
        </p>
      </div>
    </div>
  )
}

export function ShuttleShowcase() {
  const [playing, setPlaying] = useState(true)
  const [mode, setMode] = useState<MotionMode>("spin")
  const [speed, setSpeed] = useState(1)

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-stage text-stage-foreground">
      <div className="absolute inset-0">
        <ShuttleScene playing={playing} mode={mode} speed={speed} />
      </div>
      <LoadingVeil />

      <header className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-5 md:p-8">
        <div className="flex flex-col gap-1">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">4D Pallet Shuttle</p>
          <h1 className="text-balance text-2xl font-semibold tracking-tight md:text-4xl">Wide Body Shuttle</h1>
          <p className="max-w-xs text-pretty text-sm leading-relaxed text-stage-foreground/65">
            Drag to orbit, scroll to zoom. Wheels roll with the chassis motion.
          </p>
        </div>
        <Link
          href="/shuttles"
          className="pointer-events-auto flex items-center gap-2 rounded-full border border-stage-foreground/15 px-4 py-2 text-sm text-stage-foreground/80 transition-colors hover:border-stage-foreground/40 hover:text-stage-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          <span className="hidden sm:inline">All shuttles</span>
          <span className="sm:hidden">Back</span>
        </Link>
      </header>

      <div className="absolute inset-x-0 bottom-0 flex justify-center p-4 md:p-8">
        <div className="flex w-full max-w-xl flex-col gap-4 rounded-2xl border border-stage-foreground/10 bg-stage/80 p-3 backdrop-blur-md sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause animation" : "Play animation"}
            className="flex size-11 shrink-0 items-center justify-center self-center rounded-full bg-accent text-accent-foreground transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stage-foreground"
          >
            {playing ? <Pause className="size-5" aria-hidden="true" /> : <Play className="size-5" aria-hidden="true" />}
          </button>

          <div role="radiogroup" aria-label="Motion" className="flex flex-1 rounded-full bg-stage-foreground/5 p-1">
            {MODES.map((m) => (
              <button
                key={m.value}
                type="button"
                role="radio"
                aria-checked={mode === m.value}
                onClick={() => setMode(m.value)}
                className={`flex-1 rounded-full px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  mode === m.value
                    ? "bg-stage-foreground text-stage"
                    : "text-stage-foreground/70 hover:text-stage-foreground"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-3 px-2 sm:w-40">
            <span className="font-mono text-xs uppercase tracking-widest text-stage-foreground/60">Speed</span>
            <Slider
              aria-label="Animation speed"
              min={0.25}
              max={2.5}
              step={0.05}
              value={[speed]}
              onValueChange={(v) => setSpeed(v[0])}
              className="flex-1"
            />
          </label>
        </div>
      </div>
    </main>
  )
}
