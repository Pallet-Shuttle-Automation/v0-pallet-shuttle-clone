"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Factory, ShoppingCart, Boxes, Layers } from "lucide-react"
import { useEffect, useRef } from "react"

const applications = [
  {
    icon: Factory,
    title: "Manufacturing",
    description: "Manufacturers in all industries need support for raw and finished goods storage.",
    details: "Pallet Shuttle Systems and AMR technology can greatly reduce storage needs and enhance product tracking, inventory and labor usage."
  },
  {
    icon: ShoppingCart,
    title: "E-commerce",
    description: "Direct to consumer order processing needs are growing as online shopping continues to replace brick and mortar retail.",
    details: "Pallet Shuttle provides dock to stock storage and a goods to person order picking solutions without the need for conveyor."
  },
  {
    icon: Boxes,
    title: "Bulk Storage",
    description: "The food and beverage industry can benefit from high density storage solution and floor processing with AMRs.",
    details: "No conveyor or expensive transfers, just a robot on a rail with our 4D Pallet Shuttle solution."
  },
  {
    icon: Layers,
    title: "Layer Picking",
    description: "Using Pallet Shuttles with Fanuc robotics and aisle transfer units provide a fully automated layer picking solution.",
    details: "Simply put the products away once and Pallet Shuttle does the rest. Dock to stock processing and layer picking all in one."
  }
]

export function Applications() {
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
    <section ref={sectionRef} id="applications" className="py-24 bg-muted/50 relative">
      {/* Bottom decorative line */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="animate-on-scroll opacity-0 inline-block text-accent font-semibold text-sm tracking-wide uppercase mb-3">
            Industry Applications
          </span>
          <h2 className="animate-on-scroll opacity-0 text-3xl md:text-4xl font-bold text-foreground mb-4" style={{ animationDelay: "0.1s" }}>
            Application Videos
          </h2>
          <p className="animate-on-scroll opacity-0 text-muted-foreground max-w-2xl mx-auto text-lg" style={{ animationDelay: "0.2s" }}>
            Discover how Pallet Shuttle solutions transform operations across industries
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {applications.map((app, index) => (
            <Card 
              key={index} 
              className="animate-on-scroll opacity-0 group hover-lift border-border bg-card overflow-hidden"
              style={{ animationDelay: `${0.1 * (index + 1)}s` }}
            >
              <CardHeader className="pb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <app.icon className="h-7 w-7 text-primary-foreground" />
                </div>
                <CardTitle className="text-xl text-card-foreground group-hover:text-primary transition-colors">{app.title}</CardTitle>
                <CardDescription className="text-muted-foreground">{app.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">{app.details}</p>
              </CardContent>
              <div className="h-1 w-0 bg-accent group-hover:w-full transition-all duration-500" />
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
