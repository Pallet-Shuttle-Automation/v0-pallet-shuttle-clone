"use client"

import dynamic from "next/dynamic"
import { useCallback, useEffect, useRef, useState } from "react"

const ShuttleHeroCanvas = dynamic(() => import("./shuttle-hero-canvas"), { ssr: false })

type HeroShuttleProps = {
  // "card" fits a rotating shuttle (no zoom-in intro) inside its own 16:9 box once scrolled into view.
  variant?: "hero" | "card"
}

export function HeroShuttle({ variant = "hero" }: HeroShuttleProps) {
  const isCard = variant === "card"
  const containerRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)
  const [ready, setReady] = useState(false)
  const [visible, setVisible] = useState(!isCard)
  const [reducedMotion, setReducedMotion] = useState(false)

  const handleReady = useCallback(() => setReady(true), [])

  // Defer loading the 3D model until the page has painted so it doesn't block the initial render.
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(media.matches)
    const onChange = () => setReducedMotion(media.matches)
    media.addEventListener("change", onChange)

    if (isCard) {
      return () => media.removeEventListener("change", onChange)
    }

    const start = () => setMounted(true)
    const idle = "requestIdleCallback" in window
      ? window.requestIdleCallback(start, { timeout: 300 })
      : window.setTimeout(start, 100)

    return () => {
      media.removeEventListener("change", onChange)
      if ("cancelIdleCallback" in window) window.cancelIdleCallback(idle)
      else window.clearTimeout(idle)
    }
  }, [isCard])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting)
        if (isCard && entry.isIntersecting) setMounted(true)
      },
      { threshold: isCard ? 0.3 : 0 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [isCard])

  return (
    <div
      ref={containerRef}
      className={isCard ? "relative w-full h-full overflow-hidden" : "relative w-full aspect-[2.4/1]"}
    >
      {mounted && (
        <div
          className={`pointer-events-none absolute transition-opacity duration-300 ${
            isCard ? "inset-0" : "-inset-x-[30%] -top-[30%] -bottom-[30%]"
          } ${ready ? "opacity-100" : "opacity-0"}`}
        >
          <ShuttleHeroCanvas playing={visible && !reducedMotion} onReady={handleReady} fit={isCard ? 0.77 : 1} intro={!isCard} liftBlocks={isCard} centered={isCard} />
        </div>
      )}
    </div>
  )
}
