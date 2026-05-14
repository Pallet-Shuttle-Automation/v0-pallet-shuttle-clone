"use client"

import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar } from "lucide-react"
import Link from "next/link"
import { useEffect, useRef } from "react"

const articles = [
  {
    title: "Take This Job and Fork-IT: Embracing Innovation in the Workplace",
    excerpt: "Pallet Shuttle's Fork-IT AMRs and Automated storage helps reduce...",
    slug: "take-this-job-and-fork-it-embracing-innovation",
    date: "Mar 15, 2024",
    image: "/images/news/fork-it-agv.png"
  },
  {
    title: "Reduce Redundant Forklift Costs with AMRs and AGVs",
    excerpt: "Warehouse automation is no longer a futuristic concept; it's a present-day...",
    slug: "reduce-redundant-forklift-costs-with-amrs-and-agvs",
    date: "Mar 10, 2024",
    image: "/images/news/equipment-lineup.png"
  },
  {
    title: "10 Clear Signs It's Time to Automate Your Warehouse",
    excerpt: "Warehouse operations are at the heart of supply chain efficiency. However,...",
    slug: "10-clear-signs-its-time-to-automate-your-warehouse",
    date: "Mar 5, 2024",
    image: "/images/news/10-signs-automate-thumb.png"
  },
  {
    title: "What Is a 2D Semi-Automated Pallet Shuttle?",
    excerpt: "When it comes to warehouse efficiency and storage optimization, businesses are...",
    slug: "what-is-a-2d-semi-automated-pallet-shuttle",
    date: "Feb 28, 2024",
    image: "/images/news/warehouse-racking.png"
  },
  {
    title: "Enhancing E-Commerce Fulfillment using ASRS Automated Solutions",
    excerpt: "E-commerce has become one of the fastest-growing sectors in global trade,...",
    slug: "enhancing-e-commerce-fulfillment-using-asrs-automated-solutions",
    date: "Feb 20, 2024",
    image: "/images/news/automation-showcase.png"
  },
  {
    title: "Pallet Shuttle Automation high density storage solutions",
    excerpt: "Who We Are and Why It Matters Warehousing, manufacturing, and logistics...",
    slug: "pallet-shuttle-automation-high-density-storage-solutions",
    date: "Feb 15, 2024",
    image: "/images/news/pallet-shuttle-cart.png"
  }
]

export function News() {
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
    <section ref={sectionRef} id="news" className="py-12 sm:py-16 md:py-24 bg-background relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
      {/* Top decorative line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="container mx-auto px-3 sm:px-4 relative z-10">
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <span className="animate-on-scroll opacity-0 inline-block text-accent font-semibold text-xs sm:text-sm tracking-wide uppercase mb-2 sm:mb-3">
            Stay Updated
          </span>
          <h2 className="animate-on-scroll opacity-0 text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4" style={{ animationDelay: "0.1s" }}>
            News and Trends
          </h2>
          <p className="animate-on-scroll opacity-0 text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base md:text-lg px-2" style={{ animationDelay: "0.2s" }}>
            Learn about trends in Pallet Shuttle technologies and automated warehousing solutions that can help streamline your business.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {articles.map((article, index) => (
            <Card 
              key={index} 
              className="animate-on-scroll opacity-0 group hover-lift bg-card border-border overflow-hidden"
              style={{ animationDelay: `${0.1 * (index + 1)}s` }}
            >
              <Link href={`/news/${article.slug}`} className="block aspect-video bg-muted relative overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </Link>
              <CardHeader className="pb-2 sm:pb-3 px-3 sm:px-6">
                <div className="flex items-center gap-2 text-muted-foreground text-xs sm:text-sm mb-1 sm:mb-2">
                  <Calendar className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  {article.date}
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-card-foreground group-hover:text-primary transition-colors line-clamp-2">
                  {article.title}
                </h3>
              </CardHeader>
              <CardContent className="px-3 sm:px-6">
                <CardDescription className="text-muted-foreground text-sm line-clamp-2 mb-3 sm:mb-4">
                  {article.excerpt}
                </CardDescription>
                <Link 
                  href={`/news/${article.slug}`} 
                  className="text-accent text-xs sm:text-sm font-semibold inline-flex items-center gap-1 hover:gap-2 transition-all group/link"
                >
                  Read More 
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="animate-on-scroll opacity-0 text-center mt-10 sm:mt-12 md:mt-16" style={{ animationDelay: "0.7s" }}>
          <Button variant="outline" size="lg" className="hover-lift text-sm sm:text-base" asChild>
            <Link href="/news">
              View All Articles
              <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
