"use client"

import dynamic from "next/dynamic"
import Image from "next/image"
import { useCallback, useEffect, useRef, useState } from "react"

const ShuttleHeroCanvas = dynamic(() => import("./shuttle-hero-canvas"), { ssr: false })

export function HeroShuttle() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)
  const [ready, setReady] = useState(false)
  const [visible, setVisible] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)

  const handleReady = useCallback(() => setReady(true), [])

  // Defer loading the 3D model until the page has painted so the poster image stays the LCP element.
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(media.matches)
    const onChange = () => setReducedMotion(media.matches)
    media.addEventListener("change", onChange)

    const start = () => setMounted(true)
    const idle = "requestIdleCallback" in window
      ? window.requestIdleCallback(start, { timeout: 1500 })
      : window.setTimeout(start, 400)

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
      <Image
        src="/images/wide-body-shuttle-hero.png"
        alt="Wide Body 4D Pallet Shuttle - Automated warehouse shuttle system"
        fill
        sizes="(min-width: 1024px) 627px, (min-width: 768px) 538px, (min-width: 640px) 470px, 70vw"
        className={`object-contain transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}
        priority
      />
      {mounted && (
        <div
          className={`pointer-events-none absolute -inset-x-[30%] -top-[30%] -bottom-[30%] transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
        >
          <ShuttleHeroCanvas playing={visible && !reducedMotion} onReady={handleReady} />
        </div>
      )}
    </div>
  )
}
