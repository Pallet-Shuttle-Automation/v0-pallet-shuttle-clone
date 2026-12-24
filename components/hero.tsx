"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { HeroShuttle } from "@/components/shuttle-3d/hero-shuttle"

export function Hero() {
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
      className="relative text-white pt-4 pb-16 sm:pt-6 sm:pb-20 md:pt-8 md:pb-32 overflow-hidden min-h-[480px] sm:min-h-[550px] md:min-h-[650px]"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/disorganized-warehouse.jpg"
          alt="Disorganized warehouse showing need for automation"
          fill
          className="object-cover"
          priority
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30" />
      </div>
      
      {/* Animated accent elements - REMOVED: animations caused GIF flickering */}
      {/* Keeping elements hidden as they were disabled */}

      {/* Persistent "Powered by TRAK-iT" lockup */}
      <Link
        href="/trak-it"
        translate="no"
        aria-label="Powered by TRAK-iT Warehouse Control System"
        className="notranslate group absolute top-3 right-3 sm:top-5 sm:right-5 z-30 flex items-center gap-1.5 sm:gap-2.5 rounded-full bg-black/40 backdrop-blur-md border border-white/20 pl-2.5 pr-1.5 py-1 sm:pl-4 sm:pr-2.5 sm:py-2 shadow-lg transition-colors hover:bg-black/60"
      >
        <span className="text-[8px] sm:text-[10px] md:text-xs font-semibold uppercase tracking-widest text-white/80 leading-none">
          Powered by
        </span>
        <Image
          src="/images/trak-it-logo.png"
          alt="TRAK-iT Warehouse Control System"
          width={260}
          height={173}
          className="h-8 sm:h-11 md:h-12 w-auto rounded transition-transform group-hover:scale-105"
        />
      </Link>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center pt-8 sm:pt-14 md:pt-16">
          <h1
            className="animate-on-scroll opacity-0 text-xl sm:text-2xl md:text-4xl lg:text-5xl font-extrabold leading-tight tracking-wide mt-4 sm:mt-6 mb-0 text-balance"
            style={{
              animationDelay: "0.1s",
              textShadow:
                "0 1px 0 #cbd5e1, 0 2px 0 #94a3b8, 0 3px 0 #64748b, 0 4px 0 #475569, 0 5px 0 #334155, 0 6px 0 #1e293b, 0 8px 6px rgba(0,0,0,0.45), 0 14px 22px rgba(0,0,0,0.5)",
            }}
          >
  <span className="text-white">4-WAY PALLET SHUTTLES</span>
  <br />
  REDUCE FORKLIFTS AND AISLES
          </h1>
          
          {/* Product Image Showcase */}
          <div className="my-6 sm:my-8 md:my-10 lg:my-12 flex justify-center">
            <Link href="/shuttles" className="block w-[70%] max-w-xl sm:max-w-2xl md:max-w-3xl lg:max-w-4xl">
              <HeroShuttle />
            </Link>
          </div>
          
          <p className="animate-on-scroll opacity-0 text-sm sm:text-base md:text-xl mb-6 sm:mb-8 max-w-3xl mx-auto text-white/70 leading-relaxed px-2" style={{ animationDelay: "0.3s" }}>
            Fifth Generation Pallet Shuttle technology. Works in -10 degree freezers and can lift up to 5,500 lbs.
          </p>

          <p className="animate-on-scroll opacity-0 text-sm sm:text-base md:text-xl -mt-3 sm:-mt-4 mb-6 sm:mb-8 max-w-3xl mx-auto text-white/70 leading-relaxed px-2" style={{ animationDelay: "0.35s" }}>
            4D Pallet Shuttle Technology provides turnkey Dock to Stock Pallet Processing including turnkey WMS and RCS Systems.
          </p>
          
          <div className="animate-on-scroll opacity-0 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0" style={{ animationDelay: "0.4s" }}>
            <Button size="lg" className="gap-2 text-sm sm:text-base md:text-lg px-4 sm:px-6 md:px-8 h-12 sm:h-14 md:h-[60px] bg-accent hover:bg-accent/90 text-accent-foreground hover-lift" asChild>
              <Link href="/rfi">
                Project Information Form
                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </Link>
            </Button>
            <Button size="lg" className="gap-2 text-sm sm:text-base md:text-lg px-4 sm:px-6 md:px-8 h-12 sm:h-14 md:h-[60px] bg-accent hover:bg-accent/90 text-accent-foreground hover-lift" asChild>
              <a href="/warehouse-storage-calculator">
                Warehouse Storage Calculator
                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>
      
    </section>
  )
}
