"use client"

import dynamic from "next/dynamic"
import { useCallback, useEffect, useRef, useState } from "react"

const ShuttleHeroCanvas = dynamic(() => import("./shuttle-hero-canvas"), { ssr: false })

export function HeroShuttle() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)
  const [ready, setReady] = useState(false)
  const [visible, setVisible] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)

  const handleReady = useCallback(() => setReady(true), [])

  // Defer loading the 3D model until the page has painted so it doesn't block the initial render.
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(media.matches)
    const onChange = () => setReducedMotion(media.matches)
    media.addEventListener("change", onChange)

    const start = () => setMounted(true)
    const idle = "requestIdleCallback" in window
      ? window.requestIdleCallback(start, { timeout: 300 })
      : window.setTimeout(start, 100)

    return () => {
      media.removeEventListener("change", onChange)
      if ("cancelIdleCallback" in window) window.cancelIdleCallback(idle)
      else window.clearTimeout(idle)
    }
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className="relative w-full aspect-[2.4/1]">
      {mounted && (
        <div
          className={`pointer-events-none absolute -inset-x-[30%] -top-[30%] -bottom-[30%] transition-opacity duration-300 ${ready ? "opacity-100" : "opacity-0"}`}
        >
          <ShuttleHeroCanvas playing={visible && !reducedMotion} onReady={handleReady} />
        </div>
      )}
    </div>
  )
}
