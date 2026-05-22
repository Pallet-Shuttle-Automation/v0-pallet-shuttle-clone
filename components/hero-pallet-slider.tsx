"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { useEffect, useRef } from "react"

interface HeroPalletSliderProps {
  title: string
  subtitle?: string
  description?: string
  badge?: string
  ctaText?: string
  ctaHref?: string
}

const showcasePallets = [
  {
    image: "/images/pallets/plastic-pallet-standard.jpg",
    name: "Standard Plastic Pallet"
  },
  {
    image: "/images/pallets/orbis-container-pallet.png",
    name: "Orbis Container Pallet"
  },
  {
    image: "/images/pallets/nestable-pallet.jpg",
    name: "Nestable Plastic Pallet"
  },
  {
    image: "/images/pallets/rackable-pallet.jpg",
    name: "Rackable Plastic Pallet"
  },
  {
    image: "/images/pallets/export-pallet.jpg",
    name: "Export Plastic Pallet"
  },
  {
    image: "/images/pallets/hygienic-pallet.jpg",
    name: "Hygienic Plastic Pallet"
  },
  {
    image: "/images/pallets/steel-pallet.jpg",
    name: "Custom Steel Pallet"
  }
]

export function HeroPalletSlider({
  title,
  subtitle,
  description,
  badge,
  ctaText = "Get Started",
  ctaHref = "/contact"
}: HeroPalletSliderProps) {
  const sectionRef = useRef<HTMLElement>(null)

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
      className="relative text-white py-16 sm:py-20 md:py-24 overflow-hidden bg-gradient-to-br from-foreground via-foreground/95 to-foreground/90"
    >
      {/* Animated accent elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-5 w-48 h-48 bg-accent/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-56 h-56 bg-primary/15 rounded-full blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {badge && (
              <div className="animate-on-scroll opacity-0 mb-4">
                <span className="inline-block bg-accent/20 text-accent px-4 py-2 rounded-full text-sm font-semibold tracking-wide uppercase">
                  {badge}
                </span>
              </div>
            )}

            <h1 className="animate-on-scroll opacity-0 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 sm:mb-6 text-balance" style={{ animationDelay: "0.1s" }}>
              {title}
            </h1>

            {subtitle && (
              <p className="animate-on-scroll opacity-0 text-lg sm:text-xl md:text-2xl mb-4 text-white/90" style={{ animationDelay: "0.2s" }}>
                {subtitle}
              </p>
            )}

            {description && (
              <p className="animate-on-scroll opacity-0 text-base sm:text-lg md:text-xl mb-8 max-w-2xl text-white/70 leading-relaxed" style={{ animationDelay: "0.3s" }}>
                {description}
              </p>
            )}

            {ctaText && (
              <div className="animate-on-scroll opacity-0 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start" style={{ animationDelay: "0.4s" }}>
                <Button size="lg" className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground hover-lift text-base px-6 py-3" asChild>
                  <Link href={ctaHref}>
                    {ctaText}
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="gap-2 bg-transparent border-white text-white hover:bg-white/10 hover-lift text-base px-6 py-3" asChild>
                  <Link href="/affiliates">
                    Become a Sales Affiliate
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
              </div>
            )}
          </div>

          {/* Right Showcase Grid */}
          <div className="animate-on-scroll opacity-0" style={{ animationDelay: "0.3s" }}>
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              {/* Large featured item - Orbis Container */}
              <div className="col-span-2 row-span-2 bg-white/10 backdrop-blur-sm rounded-2xl p-4 sm:p-6 flex items-center justify-center">
                <div className="relative w-full aspect-square max-w-[280px]">
                  <Image
                    src="/images/pallets/orbis-container-pallet.png"
                    alt="Orbis Container Pallet"
                    fill
                    className="object-contain drop-shadow-2xl"
                    sizes="(max-width: 768px) 60vw, 30vw"
                    priority
                  />
                </div>
              </div>
              
              {/* Standard Plastic */}
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 sm:p-4 flex items-center justify-center">
                <div className="relative w-full aspect-square">
                  <Image
                    src="/images/pallets/plastic-pallet-standard.jpg"
                    alt="Standard Plastic Pallet"
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 30vw, 15vw"
                  />
                </div>
              </div>
              
              {/* Steel Pallet */}
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 sm:p-4 flex items-center justify-center">
                <div className="relative w-full aspect-square">
                  <Image
                    src="/images/pallets/steel-pallet.jpg"
                    alt="Custom Steel Pallet"
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 30vw, 15vw"
                  />
                </div>
              </div>
              
              {/* Nestable */}
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 sm:p-4 flex items-center justify-center">
                <div className="relative w-full aspect-square">
                  <Image
                    src="/images/pallets/nestable-pallet.jpg"
                    alt="Nestable Plastic Pallet"
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 30vw, 15vw"
                  />
                </div>
              </div>
              
              {/* Rackable */}
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 sm:p-4 flex items-center justify-center">
                <div className="relative w-full aspect-square">
                  <Image
                    src="/images/pallets/rackable-pallet.jpg"
                    alt="Rackable Plastic Pallet"
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 30vw, 15vw"
                  />
                </div>
              </div>
              
              {/* Export */}
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 sm:p-4 flex items-center justify-center">
                <div className="relative w-full aspect-square">
                  <Image
                    src="/images/pallets/export-pallet.jpg"
                    alt="Export Plastic Pallet"
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 30vw, 15vw"
                  />
                </div>
              </div>
              
              {/* Hygienic */}
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 sm:p-4 flex items-center justify-center">
                <div className="relative w-full aspect-square">
                  <Image
                    src="/images/pallets/hygienic-pallet.jpg"
                    alt="Hygienic Plastic Pallet"
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 30vw, 15vw"
                  />
                </div>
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
