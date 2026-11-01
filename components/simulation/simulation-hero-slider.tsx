"use client"

import Image from "next/image"
import Link from "next/link"
import { useCallback, useEffect, useState } from "react"
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play, Presentation } from "lucide-react"

type Slide = {
  eyebrow: string
  title: string
  description: string
  image: string
  alt: string
  fit?: string
  primary: { label: string; href: string }
}

const SLIDES: Slide[] = [
  {
    eyebrow: "Digital twin",
    title: "Run the warehouse before you build it",
    description:
      "Pallet shuttles, AGVs and humanoid robots working one shared floor. Test layouts, traffic and throughput in simulation first.",
    image: "/images/simulation-hero.png",
    alt: "Simulated warehouse with pallet shuttles in the racks, AGVs on guided paths and humanoid robots at packing stations",
    primary: { label: "Browse the library", href: "#library" },
  },
  {
    eyebrow: "4D Pallet Shuttle",
    title: "Every lane, every level, live in simulation",
    description:
      "Walk the rack while the shuttle runs real store and retrieve cycles in all four directions, with no forklifts in the aisle.",
    image: "https://fxco88weewbc4yos.public.blob.vercel-storage.com/hero/pallet-shuttle-hero-poster.png",
    alt: "4D pallet shuttle",
    fit: "object-contain object-right p-6 opacity-40 md:pl-[45%] md:opacity-100",
    primary: { label: "Open the shuttle simulation", href: "/simulation/library/4d-pallet-shuttle" },
  },
  {
    eyebrow: "Fleet operations",
    title: "See the whole fleet move together",
    description:
      "Watch AGVs hand loads to the rack, queue at charging points and scale throughput as vehicles are added.",
    image: "/images/agv-lineup.png",
    alt: "Row of autonomous guided vehicles ready for dispatch",
    primary: { label: "Open the AGV simulation", href: "/simulation/library/agv-fleet" },
  },
]

const INTERVAL_MS = 7000

export function SimulationHeroSlider() {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [hovered, setHovered] = useState(false)

  const go = useCallback((next: number) => {
    setIndex((next + SLIDES.length) % SLIDES.length)
  }, [])

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false)
  }, [])

  useEffect(() => {
    if (!playing || hovered) return
    const timer = window.setTimeout(() => go(index + 1), INTERVAL_MS)
    return () => window.clearTimeout(timer)
  }, [index, playing, hovered, go])

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Simulation highlights"
      className="relative isolate overflow-hidden bg-section-dark text-section-dark-foreground"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      {SLIDES.map((slide, i) => (
        <div
          key={slide.image}
          aria-hidden={i !== index}
          className={`absolute inset-0 -z-10 transition-opacity duration-1000 ease-out ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={slide.image || "/placeholder.svg"}
            alt={slide.alt}
            fill
            priority={i === 0}
            sizes="100vw"
            className={`${slide.fit ?? "object-cover"} transition-transform duration-[8000ms] ease-out ${
              i === index ? "scale-105" : "scale-100"
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-section-dark via-section-dark/80 to-section-dark/20" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-section-dark to-transparent" />
        </div>
      ))}

      <div className="container mx-auto flex min-h-[560px] flex-col justify-end gap-10 px-4 pb-10 pt-20 sm:min-h-[620px] md:pb-12">
        <div className="grid">
          {SLIDES.map((slide, i) => (
            <div
              key={slide.title}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${SLIDES.length}`}
              aria-hidden={i !== index}
              inert={i !== index}
              className={`col-start-1 row-start-1 flex max-w-2xl flex-col gap-5 transition-all duration-700 ease-out ${
                i === index ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
              }`}
            >
              <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent">
                <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                Simulation / {slide.eyebrow}
              </p>
              {i === 0 ? (
                <h1 className="text-4xl font-bold leading-tight text-balance sm:text-5xl lg:text-6xl">{slide.title}</h1>
              ) : (
                <h2 className="text-4xl font-bold leading-tight text-balance sm:text-5xl lg:text-6xl">{slide.title}</h2>
              )}
              <p className="max-w-xl text-base leading-relaxed text-section-dark-foreground/80 text-pretty sm:text-lg">
                {slide.description}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={slide.primary.href}
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
                >
                  {slide.primary.label}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/simulation/slides"
                  className="inline-flex items-center gap-2 rounded-md border border-section-dark-foreground/30 px-5 py-3 text-sm font-semibold transition-colors hover:bg-section-dark-foreground/10"
                >
                  <Presentation className="size-4" aria-hidden="true" />
                  Slideshow Converter
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="flex flex-1 items-center gap-2">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show slide ${i + 1}: ${slide.eyebrow}`}
                aria-current={i === index}
                className="group flex h-8 flex-1 items-center sm:max-w-40"
              >
                <span className="relative h-0.5 w-full overflow-hidden rounded-full bg-section-dark-foreground/25">
                  <span
                    key={`${index}-${playing && !hovered}`}
                    className={`absolute inset-y-0 left-0 rounded-full bg-accent ${
                      i < index ? "w-full" : i === index ? (playing && !hovered ? "animate-slide-progress" : "w-full") : "w-0"
                    }`}
                  />
                </span>
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause slideshow" : "Play slideshow"}
              className="inline-flex size-9 items-center justify-center rounded-md transition-colors hover:bg-section-dark-foreground/10"
            >
              {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
            </button>
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous slide"
              className="inline-flex size-9 items-center justify-center rounded-md border border-section-dark-foreground/25 transition-colors hover:bg-section-dark-foreground/10"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next slide"
              className="inline-flex size-9 items-center justify-center rounded-md border border-section-dark-foreground/25 transition-colors hover:bg-section-dark-foreground/10"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
