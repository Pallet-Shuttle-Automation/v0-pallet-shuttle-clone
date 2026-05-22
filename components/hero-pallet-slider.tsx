"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"
import { useEffect, useRef, useState, useCallback } from "react"

const palletSlides = [
  {
    image: "/images/pallets/orbis-container-pallet.png",
    title: "Orbis Container Pallet",
    description: "Collapsible bulk container for closed-loop supply chains"
  },
  {
    image: "/images/pallets/plastic-pallet-standard.jpg",
    title: "Standard Plastic Pallet",
    description: "Heavy-duty HDPE pallet for demanding applications"
  },
  {
    image: "/images/pallets/nestable-pallet.jpg",
    title: "Nestable Plastic Pallet",
    description: "Space-saving design for efficient return logistics"
  },
  {
    image: "/images/pallets/rackable-pallet.jpg",
    title: "Rackable Plastic Pallet",
    description: "Reinforced for warehouse racking systems"
  },
  {
    image: "/images/pallets/export-pallet.jpg",
    title: "Export Plastic Pallet",
    description: "Lightweight design for international shipping"
  },
  {
    image: "/images/pallets/hygienic-pallet.jpg",
    title: "Hygienic Plastic Pallet",
    description: "Food-grade for cleanroom environments"
  },
  {
    image: "/images/pallets/steel-pallet.jpg",
    title: "Custom Steel Pallets",
    description: "Heavy-duty for extreme load requirements"
  }
]

interface HeroPalletSliderProps {
  title: string
  subtitle?: string
  description?: string
  badge?: string
  ctaText?: string
  ctaHref?: string
}

export function HeroPalletSlider({
  title,
  subtitle,
  description,
  badge,
  ctaText = "Get Started",
  ctaHref = "/contact"
}: HeroPalletSliderProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const sectionRef = useRef<HTMLElement>(null)

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % palletSlides.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + palletSlides.length) % palletSlides.length)
  }, [])

  useEffect(() => {
    if (!isAutoPlaying) return
    const interval = setInterval(nextSlide, 4000)
    return () => clearInterval(interval)
  }, [isAutoPlaying, nextSlide])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
            entry.target.classList.remove("opacity-0")
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = sectionRef.current?.querySelectorAll(".animate-on-scroll")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative text-white py-16 sm:py-20 md:py-32 overflow-hidden min-h-[500px] sm:min-h-[600px] md:min-h-[700px]"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-pallets-warehouse.jpg"
          alt="Various plastic pallets in warehouse"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/70" />
      </div>

      {/* Animated accent elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-5 w-48 h-48 bg-accent/15 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-56 h-56 bg-primary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />
      </div>

      <div className="container mx-auto px-3 sm:px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left side - Text content */}
          <div className="text-center md:text-left">
            {badge && (
              <div className="animate-on-scroll opacity-0 mb-3 sm:mb-4">
                <span className="inline-block bg-accent/20 text-accent px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wide uppercase">
                  {badge}
                </span>
              </div>
            )}

            <h1 className="animate-on-scroll opacity-0 text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-3 sm:mb-4 text-balance" style={{ animationDelay: "0.1s" }}>
              {title}
            </h1>

            {subtitle && (
              <p className="animate-on-scroll opacity-0 text-base sm:text-lg md:text-2xl mb-3 sm:mb-4 text-white/90" style={{ animationDelay: "0.2s" }}>
                {subtitle}
              </p>
            )}

            {description && (
              <p className="animate-on-scroll opacity-0 text-sm sm:text-base md:text-lg mb-6 sm:mb-8 max-w-xl text-white/70 leading-relaxed" style={{ animationDelay: "0.3s" }}>
                {description}
              </p>
            )}

            {ctaText && (
              <div className="animate-on-scroll opacity-0" style={{ animationDelay: "0.4s" }}>
                <Button size="lg" className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground hover-lift text-sm sm:text-base px-4 sm:px-6" asChild>
                  <Link href={ctaHref}>
                    {ctaText}
                    <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
                  </Link>
                </Button>
              </div>
            )}
          </div>

          {/* Right side - Pallet slider */}
          <div 
            className="relative"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-white/20">
              {/* Main image */}
              <div className="relative aspect-square max-w-md mx-auto mb-6">
                {palletSlides.map((slide, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-all duration-500 ${
                      index === currentSlide 
                        ? "opacity-100 scale-100" 
                        : "opacity-0 scale-95"
                    }`}
                  >
                    <Image
                      src={slide.image}
                      alt={slide.title}
                      fill
                      className="object-contain drop-shadow-2xl"
                      priority={index === 0}
                    />
                  </div>
                ))}
              </div>

              {/* Slide info */}
              <div className="text-center mb-4">
                <h3 className="text-lg sm:text-xl font-semibold text-white mb-1">
                  {palletSlides[currentSlide].title}
                </h3>
                <p className="text-white/70 text-sm">
                  {palletSlides[currentSlide].description}
                </p>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-center gap-4">
                <button
                  onClick={prevSlide}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                  aria-label="Previous pallet"
                >
                  <ChevronLeft className="w-5 h-5 text-white" />
                </button>

                {/* Dots */}
                <div className="flex gap-2">
                  {palletSlides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentSlide
                          ? "bg-accent w-6"
                          : "bg-white/40 hover:bg-white/60"
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>

                <button
                  onClick={nextSlide}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                  aria-label="Next pallet"
                >
                  <ChevronRight className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 80L60 73.3C120 66.7 240 53.3 360 46.7C480 40 600 40 720 43.3C840 46.7 960 53.3 1080 56.7C1200 60 1320 60 1380 60L1440 60V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0Z" className="fill-background"/>
        </svg>
      </div>
    </section>
  )
}
