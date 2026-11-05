"use client"

import { useCallback, useEffect, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import type { Slide } from "@/lib/simulation/types"
import { SlideStage } from "@/components/simulation/slide-stage"
import { cn } from "@/lib/utils"

const CONTROLS_HEIGHT = "5.5rem"

type StaticSlideshowProps = {
  title: string
  aspect: number
  slides: Slide[]
}

export function StaticSlideshow({ title, aspect, slides }: StaticSlideshowProps) {
  const total = slides.length
  const [index, setIndex] = useState(0)

  const goTo = useCallback((i: number) => setIndex(Math.min(Math.max(i, 0), total - 1)), [total])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault()
        setIndex((i) => Math.min(i + 1, total - 1))
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault()
        setIndex((i) => Math.max(i - 1, 0))
      } else if (e.key === "Home") setIndex(0)
      else if (e.key === "End") setIndex(total - 1)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [total])

  const slide = slides[index]
  const atStart = index === 0
  const atEnd = index === total - 1

  return (
    <main
      className="flex h-dvh w-screen flex-col overflow-hidden bg-stage text-stage-foreground"
      aria-roledescription="carousel"
      aria-label={title}
    >
      <h1 className="sr-only">{title}</h1>
      <div className="flex min-h-0 flex-1 items-center justify-center p-4">
        <div
          className="relative overflow-hidden rounded-md shadow-2xl ring-1 ring-stage-foreground/10"
          style={{
            width: `min(calc(100vw - 2rem), calc((100dvh - ${CONTROLS_HEIGHT} - 2rem) * ${aspect}))`,
            aspectRatio: aspect,
          }}
        >
          <div key={slide.id} className="absolute inset-0 animate-in fade-in duration-500">
            <SlideStage slide={slide} aspect={aspect} mode="live" />
          </div>
          <p className="sr-only" aria-live="polite">
            {`Slide ${index + 1} of ${total}: ${slide.title}`}
          </p>
        </div>
      </div>

      <nav
        aria-label="Slide navigation"
        className="flex shrink-0 items-center justify-center gap-6 px-4"
        style={{ height: CONTROLS_HEIGHT }}
      >
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          disabled={atStart}
          aria-label="Previous slide"
          className="flex size-12 items-center justify-center rounded-full bg-stage-foreground/10 ring-1 ring-stage-foreground/20 transition hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-30"
        >
          <ChevronLeft className="size-6" aria-hidden="true" />
        </button>

        <div className="flex flex-col items-center gap-2">
          <ol className="flex items-center gap-2">
            {slides.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Go to slide ${i + 1}: ${s.title}`}
                  aria-current={i === index ? "true" : undefined}
                  className={cn(
                    "block h-2 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    i === index ? "w-8 bg-accent" : "w-2 bg-stage-foreground/30 hover:bg-stage-foreground/60",
                  )}
                />
              </li>
            ))}
          </ol>
          <span className="font-mono text-sm tabular-nums text-stage-foreground/70">
            {`${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`}
          </span>
        </div>

        <button
          type="button"
          onClick={() => goTo(index + 1)}
          disabled={atEnd}
          aria-label="Next slide"
          className="flex size-12 items-center justify-center rounded-full bg-stage-foreground/10 ring-1 ring-stage-foreground/20 transition hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-30"
        >
          <ChevronRight className="size-6" aria-hidden="true" />
        </button>
      </nav>
    </main>
  )
}
