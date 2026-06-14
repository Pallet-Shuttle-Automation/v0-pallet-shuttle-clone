"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react"

interface Slide {
  image: string
  alt: string
  badge: string
  title: string
  description: string
}

const slides: Slide[] = [
  {
    image: "/images/pik-pods/fleet.jpg",
    alt: "Fleet of PiK-Pods autonomous sorting robots in a warehouse",
    badge: "Flexible Intelligent Sorting",
    title: "Meet the PiK-Pods Robot Fleet",
    description:
      "A modular fleet of autonomous sorting robots that move, tilt, and deliver items with precision — intelligent, efficient, and endlessly scalable.",
  },
  {
    image: "/images/pik-pods/airrob.jpg",
    alt: "PiK-Pods tote handling robot climbing a high-density storage rack",
    badge: "Tote Handling System",
    title: "High-Density Bin-to-Person Storage",
    description:
      "Climbing robots store and retrieve totes across towering racks, maximizing storage density and flow rate in a fraction of the footprint.",
  },
  {
    image: "/images/pik-pods/bin-to-person.jpg",
    alt: "PiK-Pods bin-to-person goods to person workstation layout",
    badge: "Goods-to-Person",
    title: "Order Picking, Reinvented",
    description:
      "Robots bring inventory directly to operators at ergonomic workstations, cutting walking time and multiplying picking productivity.",
  },
  {
    image: "/images/pik-pods/parcel-sort.jpg",
    alt: "PiK-Pods large-scale parcel sorting system with hundreds of chutes",
    badge: "Parcel Sortation",
    title: "Sort Thousands of Items per Hour",
    description:
      "Tilt-tray robots route parcels to hundreds of destinations with 99.99% accuracy — deployable in as little as one to eight weeks.",
  },
]

const AUTOPLAY_MS = 6000

export function PikPodsSlider() {
  const [current, setCurrent] = useState(0)

  const goTo = useCallback((index: number) => {
    setCurrent((index + slides.length) % slides.length)
  }, [])

  const next = useCallback(() => goTo(current + 1), [current, goTo])
  const prev = useCallback(() => goTo(current - 1), [current, goTo])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length)
    }, AUTOPLAY_MS)
    return () => clearInterval(timer)
  }, [current])

  return (
    <section className="relative w-full overflow-hidden bg-section-dark text-white" aria-label="PiK-Pods featured solutions">
      <div className="relative h-[460px] sm:h-[560px] md:h-[640px]">
        {/* Persistent "Powered by TRAK-iT" lockup */}
        <Link
          href="/trak-it"
          translate="no"
          aria-label="Powered by TRAK-iT Warehouse Control System"
          className="notranslate group absolute top-3 right-3 sm:top-6 sm:right-6 z-30 flex items-center gap-1.5 sm:gap-4 rounded-full bg-black/40 backdrop-blur-md border border-white/20 pl-2.5 pr-1.5 py-1 sm:pl-6 sm:pr-4 sm:py-3 shadow-lg transition-colors hover:bg-black/60"
        >
          <span className="text-[8px] sm:text-sm font-semibold uppercase tracking-widest text-white/80 leading-none">
            Powered by
          </span>
          <Image
            src="/images/trak-it-logo.png"
            alt="TRAK-iT Warehouse Control System"
            width={260}
            height={173}
            className="h-8 sm:h-20 w-auto rounded transition-transform group-hover:scale-105"
          />
        </Link>

        {slides.map((slide, index) => (
          <div
            key={slide.title}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === current ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
            aria-hidden={index !== current}
          >
            <Image
              src={slide.image || "/placeholder.svg"}
              alt={slide.alt}
              fill
              priority={index === 0}
              className="object-cover"
              sizes="100vw"
            />
            {/* Readability overlays */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            <div className="relative z-10 h-full">
              <div className="container mx-auto px-4 h-full flex items-center">
                <div className="max-w-2xl">
                  <span className="inline-block bg-accent/20 text-accent px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wide uppercase mb-4">
                    {slide.badge}
                  </span>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 text-balance">
                    {slide.title}
                  </h2>
                  <p className="text-base sm:text-lg md:text-xl text-white/80 leading-relaxed mb-8 max-w-xl text-pretty">
                    {slide.description}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                    <Button
                      size="lg"
                      className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground text-sm sm:text-base"
                      asChild
                    >
                      <Link href="/contact">
                        Request a Demo
                        <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
                      </Link>
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="gap-2 bg-transparent border-white text-white hover:bg-white/10 text-sm sm:text-base"
                      asChild
                    >
                      <Link href="#solutions">Explore Solutions</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Controls: arrows + dots, below the content */}
        <div className="absolute bottom-5 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4 sm:gap-6">
          <button
            onClick={prev}
            aria-label="Previous slide"
            className="flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 transition-colors"
          >
            <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>

          <div className="flex items-center gap-2 sm:gap-3">
            {slides.map((slide, index) => (
              <button
                key={slide.title}
                onClick={() => goTo(index)}
                aria-label={`Go to slide ${index + 1}: ${slide.title}`}
                aria-current={index === current}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === current ? "w-8 bg-accent" : "w-2 bg-white/40 hover:bg-white/60"
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            aria-label="Next slide"
            className="flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 transition-colors"
          >
            <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>
        </div>
      </div>
    </section>
  )
}
