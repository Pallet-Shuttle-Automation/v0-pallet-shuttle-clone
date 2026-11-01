"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import useSWR from "swr"
import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX } from "lucide-react"
import type { Presentation } from "@/lib/simulation/types"
import { SlideStage } from "./slide-stage"
import { cn } from "@/lib/utils"

const MANUAL_HOLD_SECONDS = 45
const VIDEO_SAFETY_SECONDS = 600

const fetcher = (url: string) =>
  fetch(url, { cache: "no-store" }).then((r) => {
    if (!r.ok) throw new Error("Failed to load")
    return r.json() as Promise<Presentation>
  })

const TRANSITION_CLASS: Record<Presentation["transition"], string> = {
  fade: "animate-in fade-in duration-700",
  slide: "animate-in fade-in slide-in-from-right-12 duration-700",
  zoom: "animate-in fade-in zoom-in-95 duration-700",
}

type SlideViewerProps = {
  initial: Presentation
  startIndex: number
  autoplay: boolean
  intervalOverride?: number
  sound: boolean
}

export function SlideViewer({ initial, startIndex, autoplay, intervalOverride, sound }: SlideViewerProps) {
  // Refresh in the background so edits reach in-world screens without re-pasting the URL.
  const { data } = useSWR(`/api/simulation/presentations/${initial.slug}`, fetcher, {
    fallbackData: initial,
    refreshInterval: 60_000,
    revalidateOnFocus: false,
  })
  const deck = data ?? initial
  const total = deck.slides.length

  const [index, setIndex] = useState(() => Math.min(Math.max(startIndex, 0), Math.max(total - 1, 0)))
  const [playing, setPlaying] = useState(autoplay)
  const [muted, setMuted] = useState(!sound)
  const [manual, setManual] = useState(false)
  const [videoProgress, setVideoProgress] = useState(0)
  const [cycle, setCycle] = useState(0)

  const safeIndex = total ? Math.min(index, total - 1) : 0
  const slide = deck.slides[safeIndex]
  const hasVideo = !!slide?.elements.some((e) => e.type === "video")
  const baseDuration = slide?.duration ?? intervalOverride ?? deck.interval
  const delay = manual ? Math.max(baseDuration, MANUAL_HOLD_SECONDS) : baseDuration

  const go = useCallback(
    (step: number, fromUser: boolean) => {
      if (!total) return
      setIndex((i) => (Math.min(i, total - 1) + step + total) % total)
      setManual(fromUser)
      setVideoProgress(0)
      setCycle((c) => c + 1)
    },
    [total],
  )

  const goRef = useRef(go)
  goRef.current = go

  useEffect(() => {
    if (!playing || total < 2) return
    const seconds = hasVideo ? Math.max(delay, VIDEO_SAFETY_SECONDS) : delay
    const t = window.setTimeout(() => goRef.current(1, false), seconds * 1000)
    return () => window.clearTimeout(t)
  }, [playing, total, hasVideo, delay, cycle])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "PageDown") goRef.current(1, true)
      else if (e.key === "ArrowLeft" || e.key === "PageUp") goRef.current(-1, true)
      else if (e.key === " ") {
        e.preventDefault()
        setPlaying((p) => !p)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  useEffect(() => {
    const next = deck.slides[(safeIndex + 1) % Math.max(total, 1)]
    if (!next) return
    for (const el of next.elements) {
      if (el.type === "image") {
        const img = new Image()
        img.crossOrigin = "anonymous"
        img.src = el.src
      }
    }
    if (next.background?.image) new Image().src = next.background.image
  }, [deck.slides, safeIndex, total])

  if (!slide) {
    return (
      <main className="flex h-dvh w-screen items-center justify-center bg-stage text-stage-foreground">
        <p className="text-lg">This presentation has no slides yet.</p>
      </main>
    )
  }

  return (
    <main
      className="group relative flex h-dvh w-screen items-center justify-center overflow-hidden bg-stage text-stage-foreground"
      aria-roledescription="carousel"
      aria-label={deck.title}
    >
      <div
        className="relative"
        style={{ width: `min(100vw, calc(100dvh * ${deck.aspect}))`, aspectRatio: deck.aspect }}
      >
        <div key={`${slide.id}-${cycle}`} className={cn("absolute inset-0", TRANSITION_CLASS[deck.transition])}>
          <SlideStage
            slide={slide}
            aspect={deck.aspect}
            mode="live"
            muted={muted}
            onVideoEnded={() => playing && go(1, false)}
            onVideoProgress={setVideoProgress}
          />
        </div>
        <p className="sr-only" aria-live="polite">
          {`Slide ${safeIndex + 1} of ${total}: ${slide.title}`}
        </p>
      </div>

      {total > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(-1, true)}
            aria-label="Previous slide"
            className="absolute inset-y-0 left-0 flex w-[18vw] max-w-40 items-center justify-start pl-[1.5vw] focus-visible:outline-none"
          >
            <span className="flex size-[max(44px,7vmin)] items-center justify-center rounded-full bg-stage/55 text-stage-foreground ring-1 ring-stage-foreground/25 backdrop-blur-sm transition hover:scale-105 hover:bg-stage/80">
              <ChevronLeft className="size-[60%]" aria-hidden="true" />
            </span>
          </button>
          <button
            type="button"
            onClick={() => go(1, true)}
            aria-label="Next slide"
            className="absolute inset-y-0 right-0 flex w-[18vw] max-w-40 items-center justify-end pr-[1.5vw] focus-visible:outline-none"
          >
            <span className="flex size-[max(44px,7vmin)] items-center justify-center rounded-full bg-stage/55 text-stage-foreground ring-1 ring-stage-foreground/25 backdrop-blur-sm transition hover:scale-105 hover:bg-stage/80">
              <ChevronRight className="size-[60%]" aria-hidden="true" />
            </span>
          </button>
        </>
      )}

      <div className="absolute inset-x-0 bottom-0 flex flex-col">
        <div className="flex items-center justify-between gap-3 px-[2vw] pb-[1.2vh]">
          <span className="rounded-full bg-stage/60 px-3 py-1 font-mono text-[max(12px,1.8vmin)] tabular-nums text-stage-foreground ring-1 ring-stage-foreground/20 backdrop-blur-sm">
            {`${String(safeIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`}
          </span>
          <div className="flex items-center gap-2">
            {hasVideo && (
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? "Unmute video" : "Mute video"}
                className="flex size-[max(36px,5vmin)] items-center justify-center rounded-full bg-stage/60 ring-1 ring-stage-foreground/20 backdrop-blur-sm"
              >
                {muted ? <VolumeX className="size-[55%]" aria-hidden="true" /> : <Volume2 className="size-[55%]" aria-hidden="true" />}
              </button>
            )}
            {total > 1 && (
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                className="flex size-[max(36px,5vmin)] items-center justify-center rounded-full bg-stage/60 ring-1 ring-stage-foreground/20 backdrop-blur-sm"
              >
                {playing ? <Pause className="size-[50%]" aria-hidden="true" /> : <Play className="size-[50%]" aria-hidden="true" />}
              </button>
            )}
          </div>
        </div>
        {total > 1 && (
          <div className="h-[max(3px,0.6vmin)] w-full bg-stage-foreground/15" aria-hidden="true">
            {hasVideo ? (
              <div className="h-full origin-left bg-accent" style={{ transform: `scaleX(${videoProgress})` }} />
            ) : (
              <div
                key={`${slide.id}-${cycle}-${playing}`}
                className="h-full origin-left bg-accent"
                style={
                  playing
                    ? { animation: `sim-progress ${delay}s linear forwards` }
                    : { transform: "scaleX(0)" }
                }
              />
            )}
          </div>
        )}
      </div>
    </main>
  )
}
