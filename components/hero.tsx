"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { CalendlyPopup } from "@/components/calendly-popup"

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
      className="relative text-white py-16 sm:py-20 md:py-32 overflow-hidden min-h-[480px] sm:min-h-[550px] md:min-h-[650px]"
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
      
      {/* Animated accent elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-32 right-10 w-64 h-64 bg-primary/30 rounded-full blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="animate-on-scroll opacity-0 text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 sm:mb-6 text-balance" style={{ animationDelay: "0.1s" }}>
            MAYBE IT&apos;S TIME FOR A{" "}
            <span className="text-white">PALLET SHUTTLE</span>{" "}
            SOLUTION!
          </h1>
          
          <p className="animate-on-scroll opacity-0 text-base sm:text-lg md:text-2xl mb-3 sm:mb-4 text-white/90" style={{ animationDelay: "0.2s" }}>
            Increase your storage space and reduce redundant labor costs!
          </p>
          
          {/* Product Image Showcase */}
          <div className="my-3 sm:my-4 md:my-6 flex justify-center">
            <Link href="/shuttles" className="block transform hover:scale-[1.02] transition-transform duration-500 ease-out will-change-transform">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://robo-camp.org/wp-content/uploads/2025/05/Pallet-Shuttle-Hero-Slider.gif"
                alt="4D Pallet Shuttle - Automated warehouse shuttle system"
                className="h-[120px] sm:h-[160px] md:h-[200px] lg:h-[240px] w-auto object-contain drop-shadow-2xl"
                loading="eager"
                decoding="async"
              />
            </Link>
          </div>
          
          <p className="animate-on-scroll opacity-0 text-sm sm:text-base md:text-xl mb-6 sm:mb-8 max-w-3xl mx-auto text-white/70 leading-relaxed px-2" style={{ animationDelay: "0.3s" }}>
            The 4D Fully and Semi Automated Pallet Shuttle System increases storage capacity, reduces reliance on forklifts and helps enhance inventory accuracy.
          </p>
          
          <div className="animate-on-scroll opacity-0 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0" style={{ animationDelay: "0.4s" }}>
            <CalendlyPopup 
              text="Schedule a Discovery Call"
              className="inline-flex items-center justify-center gap-2 text-sm sm:text-base md:text-lg px-4 sm:px-6 md:px-8 h-12 sm:h-14 md:h-[60px] bg-accent hover:bg-accent/90 text-accent-foreground hover-lift rounded-md font-medium transition-colors cursor-pointer"
            />
            <Button size="lg" className="gap-2 text-sm sm:text-base md:text-lg px-4 sm:px-6 md:px-8 h-12 sm:h-14 md:h-[60px] bg-accent hover:bg-accent/90 text-accent-foreground hover-lift" asChild>
              <a href="/warehouse-storage-calculator">
                Warehouse Storage Calculator
                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>
      
      {/* Decorative bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" className="fill-background"/>
        </svg>
      </div>
    </section>
  )
}
