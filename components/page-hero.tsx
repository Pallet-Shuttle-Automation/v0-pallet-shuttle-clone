"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { useEffect, useRef } from "react"
import { CalendlyPopup } from "@/components/calendly-popup"

interface PageHeroProps {
  title: string
  subtitle?: string
  description?: string
  badge?: string
  ctaText?: string
  ctaHref?: string
  secondaryCtaText?: string
  secondaryCtaHref?: string
  heroImage?: string
  heroImageAlt?: string
  backgroundImage?: string
  backgroundContain?: boolean
  backgroundScale?: number
  showTrakItBadge?: boolean
  quadrantImages?: {
    topLeft: string
    topRight: string
    bottomLeft: string
    bottomRight: string
  }
}

export function PageHero({ 
  title, 
  subtitle, 
  description, 
  badge,
  ctaText = "Schedule a Discovery Call",
  ctaHref = "/contact",
  secondaryCtaText,
  secondaryCtaHref,
  heroImage,
  heroImageAlt = "Hero image",
  backgroundImage = "/images/hero-warehouse.jpg",
  backgroundContain = false,
  backgroundScale = 1,
  showTrakItBadge = false,
  quadrantImages
}: PageHeroProps) {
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
      className="relative text-white py-16 sm:py-20 md:py-32 overflow-hidden min-h-[400px] sm:min-h-[500px] md:min-h-[650px]"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        {quadrantImages ? (
          <div className="grid grid-cols-2 grid-rows-2 w-full h-full">
            <div className="relative overflow-hidden">
              <Image src={quadrantImages.topLeft} alt="Application 1" fill className="object-cover" priority />
            </div>
            <div className="relative overflow-hidden">
              <Image src={quadrantImages.topRight} alt="Application 2" fill className="object-cover" priority />
            </div>
            <div className="relative overflow-hidden">
              <Image src={quadrantImages.bottomLeft} alt="Application 3" fill className="object-cover" priority />
            </div>
            <div className="relative overflow-hidden">
              <Image src={quadrantImages.bottomRight} alt="Application 4" fill className="object-cover" priority />
            </div>
          </div>
        ) : (
          <Image
            src={backgroundImage}
            alt="Page hero background"
            fill
            className={backgroundContain ? "object-contain object-center" : "object-cover"}
            style={{ transform: `scale(${backgroundScale})` }}
            priority
          />
        )}
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40" />
      </div>
      
      {/* Animated accent elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-5 w-48 h-48 bg-accent/15 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-56 h-56 bg-primary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />
      </div>

      {/* Persistent "Powered by TRAK-iT" lockup */}
      {showTrakItBadge && (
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
      )}

      <div className="container mx-auto px-3 sm:px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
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
          
          {heroImage && (
            <div className="animate-on-scroll opacity-0 my-4 sm:my-6 flex justify-center" style={{ animationDelay: "0.15s" }}>
              <Image
                src={heroImage}
                alt={heroImageAlt}
                width={400}
                height={200}
                className="w-full max-w-[280px] sm:max-w-sm h-auto object-contain drop-shadow-2xl"
              />
            </div>
          )}
          
          {subtitle && (
            <p className="animate-on-scroll opacity-0 text-base sm:text-lg md:text-2xl mb-3 sm:mb-4 text-white/90" style={{ animationDelay: "0.2s" }}>
              {subtitle}
            </p>
          )}
          
          {description && (
            <p className="animate-on-scroll opacity-0 text-sm sm:text-base md:text-lg mb-6 sm:mb-8 max-w-3xl mx-auto text-white/70 leading-relaxed px-2" style={{ animationDelay: "0.3s" }}>
              {description}
            </p>
          )}
          
          {(ctaText || secondaryCtaText) && (
            <div className="animate-on-scroll opacity-0 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4" style={{ animationDelay: "0.4s" }}>
              {secondaryCtaText && secondaryCtaHref && (
                <Button size="lg" className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground hover-lift text-sm sm:text-base px-4 sm:px-6 w-full sm:w-auto" asChild>
                  <Link href={secondaryCtaHref}>
                    {secondaryCtaText}
                    <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
                  </Link>
                </Button>
              )}
              {ctaText && (ctaHref.includes('calendly.com') ? (
                <CalendlyPopup 
                  text={ctaText}
                  className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-accent-foreground hover-lift text-sm sm:text-base px-4 sm:px-6 h-11 rounded-md font-medium transition-colors cursor-pointer"
                />
              ) : ctaHref.startsWith('http') ? (
                <Button size="lg" className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground hover-lift text-sm sm:text-base px-4 sm:px-6" asChild>
                  <a href={ctaHref} target="_blank" rel="noopener noreferrer">
                    {ctaText}
                    <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
                  </a>
                </Button>
              ) : (
                <Button size="lg" className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground hover-lift text-sm sm:text-base px-4 sm:px-6" asChild>
                  <Link href={ctaHref}>
                    {ctaText}
                    <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
                  </Link>
                </Button>
              ))}
            </div>
          )}
        </div>
      </div>
      
    </section>
  )
}
