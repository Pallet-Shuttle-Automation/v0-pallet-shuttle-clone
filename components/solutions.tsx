"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Warehouse, Truck, Cpu, Factory, Package, Utensils, BarChart3, Zap, BatteryCharging, CheckCircle, Shield } from "lucide-react"
import Image from "next/image"
import { useEffect, useRef } from "react"
import { TrakItSection } from "@/components/trak-it-section"

const solutions = [
  {
    icon: Warehouse,
    title: "4D Fully and Semi Automated Storage and Transport Solutions",
    description: "Start out with a 4D Semi Automated Solution and Convert to Full Automation."
  },
  {
    icon: Truck,
    title: "Dock to Stock Autonomous Transfer Solutions",
    description: "Dock to Stock Storage Solutions including WMS and Robotics Control System"
  },
  {
    icon: Cpu,
    title: "TRAK-iT Robotics Control Platform with WMS",
    description: "TRAK-iT helps convert legacy storage into an autonomous dock to stock solution with one integrated solution interfaced to your ERP or WMS."
  }
]

const dockToStockApps = [
  {
    icon: Factory,
    title: "Production Plants",
    description: "Manufacturers in all industries are challenged to store and track materials from receipt to production.",
    details: "Pallet Shuttle systems can be utilized in raw material and finished goods areas for accurate inventory tracking.",
    videoUrl: "https://player.vimeo.com/video/819002153"
  },
  {
    icon: Package,
    title: "E-Commerce",
    description: "Direct to consumer order processing needs are growing as online shopping continues to replace legacy retail.",
    details: "Pallet Shuttle 4D provides Dock to Stock and Goods to person storage and processing solutions.",
    videoUrl: "https://player.vimeo.com/video/473859102"
  },
  {
    icon: Utensils,
    title: "Food and Beverage",
    description: "The food and beverage industry can increase storage capacity and reduce labor using Pallet Shuttle 4D technology.",
    details: "Using high density Pallet Shuttle storage replaces floor stack reducing product damage and forklift needs.",
    videoUrl: "https://player.vimeo.com/video/838121091"
  },
  {
    icon: BarChart3,
    title: "Layer Picking",
    description: "Using Pallet Shuttles with Fanuc robotics and aisle transfer units provide a fully automated layer picking solution.",
    details: "Simply put the products away once and Pallet Shuttle does the rest. Dock to stock processing and layer picking all in one.",
    videoUrl: "https://player.vimeo.com/video/849590886"
  }
]

export function Solutions() {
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
    <section ref={sectionRef} id="solutions" className="pt-12 sm:pt-16 md:pt-20 pb-16 sm:pb-20 md:pb-24 bg-background relative -mt-1">
      <div className="container mx-auto px-3 sm:px-4">
        {/* Main Solutions */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <span className="animate-on-scroll opacity-0 inline-block text-accent font-semibold text-xs sm:text-sm tracking-wide uppercase mb-2 sm:mb-3">
            What We Offer
          </span>
          <h2 className="animate-on-scroll opacity-0 text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4" style={{ animationDelay: "0.1s" }}>
            Our Solutions
          </h2>
          <p className="animate-on-scroll opacity-0 text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base md:text-lg px-2" style={{ animationDelay: "0.2s" }}>
            Comprehensive Pallet Shuttle and automation solutions for modern warehousing
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-10 sm:mb-12 md:mb-16">
          {solutions.map((solution, index) => (
            <Card 
              key={index} 
              className="animate-on-scroll opacity-0 text-center hover-lift bg-card border-none shadow-lg"
              style={{ animationDelay: `${0.1 * (index + 1)}s` }}
            >
              <CardHeader className="pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/70 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <solution.icon className="h-10 w-10 text-primary-foreground" />
                </div>
                <CardTitle className="text-xl text-card-foreground">{solution.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground text-base">{solution.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* TRAK-iT Orchestration */}
      <TrakItSection />

      <div className="container mx-auto px-3 sm:px-4 pt-12 sm:pt-16 md:pt-20">
        {/* Built to Last Section */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <span className="animate-on-scroll opacity-0 inline-block text-accent font-semibold text-xs sm:text-sm tracking-wide uppercase mb-2 sm:mb-3">
            Quality & Reliability
          </span>
          <h2 className="animate-on-scroll opacity-0 text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4" style={{ animationDelay: "0.1s" }}>
            Built to Last
          </h2>
          <p className="animate-on-scroll opacity-0 text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base md:text-lg px-2" style={{ animationDelay: "0.2s" }}>
            Engineered for durability and low maintenance costs
          </p>
        </div>

        {/* Feature Highlights - Two Cards */}
        <div className="animate-on-scroll opacity-0 mb-16 sm:mb-24 md:mb-32 grid md:grid-cols-2 gap-4 sm:gap-6">
          {/* Direct Drive System Card */}
          <Card className="bg-gradient-to-br from-primary via-primary/95 to-primary/85 border-none shadow-xl overflow-hidden h-full">
            <CardContent className="p-4 sm:p-6 md:p-8 flex flex-col h-full">
              <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                  <Shield className="h-5 w-5 sm:h-6 sm:w-6 text-accent-foreground" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-primary-foreground">
                    Direct Drive System
                  </h3>
                  <p className="text-primary-foreground/80 text-[10px] sm:text-xs">
                    Eliminates issues relating to loose chains or broken belts
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:gap-4 flex-1">
                <div className="flex flex-col items-center">
                  <div className="w-full aspect-square max-w-[140px] sm:max-w-[180px] md:max-w-[210px] rounded-lg overflow-hidden mb-1 sm:mb-2 shadow-lg">
                    <Image src="/images/no-chains.png" alt="No Chains" width={210} height={210} className="w-full h-full object-cover" />
                  </div>
                  <span className="text-primary-foreground text-xs sm:text-sm font-medium">No Chains</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-full aspect-square max-w-[140px] sm:max-w-[180px] md:max-w-[210px] rounded-lg overflow-hidden mb-1 sm:mb-2 shadow-lg">
                    <Image src="/images/no-sprockets.png" alt="No Sprockets" width={210} height={210} className="w-full h-full object-cover" />
                  </div>
                  <span className="text-primary-foreground text-xs sm:text-sm font-medium">No Sprockets</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-full aspect-square max-w-[140px] sm:max-w-[180px] md:max-w-[210px] rounded-lg overflow-hidden mb-1 sm:mb-2 shadow-lg">
                    <Image src="/images/no-belts.png" alt="No Belts" width={210} height={210} className="w-full h-full object-cover" />
                  </div>
                  <span className="text-primary-foreground text-xs sm:text-sm font-medium">No Belts</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-full aspect-square max-w-[140px] sm:max-w-[180px] md:max-w-[210px] rounded-lg overflow-hidden mb-1 sm:mb-2 shadow-lg">
                    <Image src="/images/no-pulleys.png" alt="No Pulleys" width={210} height={210} className="w-full h-full object-cover" />
                  </div>
                  <span className="text-primary-foreground text-xs sm:text-sm font-medium">No Pulleys</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Autonomous Charging Card */}
          <Card className="bg-gradient-to-br from-muted via-muted/95 to-muted/85 border border-border/50 shadow-xl overflow-hidden h-full">
            <CardContent className="p-4 sm:p-6 md:p-8 flex flex-col h-full">
              <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                  <BatteryCharging className="h-5 w-5 sm:h-6 sm:w-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-foreground">
                    Autonomous Charging
                  </h3>
                  <p className="text-foreground/80 text-[10px] sm:text-xs">
                    No more missed charging cycles or hazardous manual handling of batteries
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 mb-3 sm:mb-4">
                <span className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 bg-foreground/10 rounded-full text-foreground text-[10px] sm:text-xs font-medium">
                  <CheckCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> No Missed Charges
                </span>
                <span className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 bg-foreground/10 rounded-full text-foreground text-[10px] sm:text-xs font-medium">
                  <CheckCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> No Manual Handling
                </span>
              </div>
              <div className="rounded-lg overflow-hidden shadow-lg w-full aspect-video flex-1">
                <iframe
                  src="https://player.vimeo.com/video/1126320343"
                  className="w-full h-full"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  title="Autonomous Charging Demo"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Dock to Stock Section */}
        <div className="relative">
          <div className="absolute inset-0 bg-primary/5 rounded-2xl sm:rounded-3xl -m-4 sm:-m-8 p-4 sm:p-8" />
          <div className="relative">
            <div className="text-center mb-8 sm:mb-10 md:mb-12">
              <span className="animate-on-scroll opacity-0 inline-block text-accent font-semibold text-xs sm:text-sm tracking-wide uppercase mb-2 sm:mb-3">
                Featured Applications
              </span>
              <h3 className="animate-on-scroll opacity-0 text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-3 sm:mb-4" style={{ animationDelay: "0.1s" }}>
                Dock to Stock Application Videos
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {dockToStockApps.map((app, index) => (
                <Card 
                  key={index} 
                  className={`animate-on-scroll opacity-0 hover-lift overflow-hidden group transition-all duration-300 ${
                    app.videoUrl 
                      ? 'bg-gradient-to-b from-primary/10 to-card border-2 border-primary/20 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10' 
                      : 'bg-card border border-border/50'
                  }`}
                  style={{ animationDelay: `${0.1 * (index + 1)}s` }}
                >
                  {app.videoUrl ? (
                    <>
                      <div className="aspect-video w-full relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />
                        <iframe
                          src={app.videoUrl}
                          className="w-full h-full scale-100 group-hover:scale-105 transition-transform duration-500"
                          allow="autoplay; fullscreen; picture-in-picture"
                          allowFullScreen
                          title={app.title}
                        />
                      </div>
                      <CardHeader className="pb-2 pt-3">
                        <CardTitle className="text-lg text-card-foreground group-hover:text-primary transition-colors">{app.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="pt-0 pb-4 space-y-2">
                        <p className="text-muted-foreground text-sm">{app.description}</p>
                        <p className="text-sm text-muted-foreground">{app.details}</p>
                      </CardContent>
                    </>
                  ) : (
                    <>
                      <div className="aspect-video w-full bg-gradient-to-br from-accent/20 via-primary/10 to-accent/5 flex items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10" />
                        <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:bg-accent/30 transition-all duration-300">
                          <app.icon className="h-8 w-8 text-accent" />
                        </div>
                      </div>
                      <CardHeader className="pb-2 pt-3">
                        <CardTitle className="text-lg text-card-foreground group-hover:text-primary transition-colors">{app.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="pt-0 pb-4 space-y-2">
                        <p className="text-muted-foreground text-sm">{app.description}</p>
                        <p className="text-sm text-muted-foreground">{app.details}</p>
                      </CardContent>
                    </>
                  )}
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
