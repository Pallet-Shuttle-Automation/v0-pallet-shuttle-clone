"use client"

import { Button } from "@/components/ui/button"
import { Package, ClipboardList, Forklift, PenTool, Settings, Users, ArrowRight, Building2, Truck } from "lucide-react"
import { useEffect, useRef } from "react"
import { CalendlyPopup } from "@/components/calendly-popup"

const benefits = [
  {
    icon: Package,
    title: "Enhanced Storage Capacity"
  },
  {
    icon: ClipboardList,
    title: "Streamlined Inventory Management"
  },
  {
    icon: Forklift,
    title: "Reduced Forklift Requirements"
  }
]

const services = [
  {
    icon: PenTool,
    title: "High Density Storage Design",
    description: "The Pallet Shuttle design team has over 30 years of warehouse design experience.",
    cta: "Schedule a design meeting with our design team for budget and feasibility."
  },
  {
    icon: Settings,
    title: "Custom Products and Fabrication",
    description: "Our design team utilizes state of the art 3D design from concept to manufacturing.",
    cta: "All systems can be customized for special sized product and product weight."
  },
  {
    icon: Users,
    title: "Project Management and Installation",
    description: "Dedicated team for both project management and trained and certified installation.",
    cta: "Managing each project from design to installation is critical for ASRS systems."
  },
  {
    icon: Settings,
    title: "After Market Parts and Service",
    description: "Comprehensive support for all your warehouse automation equipment needs.",
    cta: "Keep your systems running at peak performance with our parts and service solutions."
  },
  {
    icon: Building2,
    title: "Warehouse Conversion Services",
    description: "We provide design-build services to clients moving from conventional to fully automated operation.",
    cta: "Transform your warehouse into a state-of-the-art automated facility."
  },
  {
    icon: Truck,
    title: "Dock to Stock Autonomous Systems",
    description: "Use AGVs to streamline and interface with 4D Shuttle systems.",
    cta: "Automate your entire material flow from receiving dock to storage."
  }
]

export function Services() {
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
    <section ref={sectionRef} id="services" className="py-12 sm:py-16 md:py-24 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/20 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-3 sm:px-4 relative z-10">
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <span className="animate-on-scroll opacity-0 inline-block text-accent font-semibold text-xs sm:text-sm tracking-wide uppercase mb-2 sm:mb-3">
            Our Services
          </span>
          <h2 className="animate-on-scroll opacity-0 text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4" style={{ animationDelay: "0.1s" }}>
            Design and Implementation Services
          </h2>
          <p className="animate-on-scroll opacity-0 text-primary-foreground/80 max-w-3xl mx-auto text-sm sm:text-base md:text-lg px-2" style={{ animationDelay: "0.2s" }}>
            Pallet Shuttle services offer a range of benefits for warehouse and manufacturing operations. Our design and implementation services ensure that each project is completed professionally.
          </p>
        </div>

        {/* Benefits */}
        <div className="animate-on-scroll opacity-0 flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 mb-10 sm:mb-14 md:mb-20" style={{ animationDelay: "0.3s" }}>
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              className="flex items-center gap-2 sm:gap-3 bg-white/10 backdrop-blur-sm px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 md:py-4 rounded-full border border-white/20 hover:bg-white/15 transition-colors"
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-accent rounded-full flex items-center justify-center">
                <benefit.icon className="h-4 w-4 sm:h-5 sm:w-5 text-accent-foreground" />
              </div>
              <span className="font-semibold text-primary-foreground text-xs sm:text-sm md:text-base">{benefit.title}</span>
            </div>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="animate-on-scroll opacity-0 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 hover-lift group"
              style={{ animationDelay: `${0.1 * (index + 1)}s` }}
            >
              <div className="w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-accent rounded-xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
                <service.icon className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7 text-accent-foreground" />
              </div>
              <h3 className="text-base sm:text-lg md:text-xl font-bold text-primary-foreground mb-2 sm:mb-4">{service.title}</h3>
              <p className="text-primary-foreground/80 mb-3 sm:mb-4 leading-relaxed text-sm sm:text-base">{service.description}</p>
              <p className="text-xs sm:text-sm text-primary-foreground/60">{service.cta}</p>
            </div>
          ))}
        </div>

        <div className="animate-on-scroll opacity-0 text-center mt-10 sm:mt-12 md:mt-16" style={{ animationDelay: "0.5s" }}>
          <CalendlyPopup 
            text="Get Started with Our Services"
            className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-accent-foreground hover-lift text-sm sm:text-base h-11 px-8 rounded-md font-medium transition-colors cursor-pointer"
          />
        </div>
      </div>
    </section>
  )
}
