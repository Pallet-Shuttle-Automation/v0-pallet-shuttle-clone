"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { useEffect, useRef } from "react"
import Link from "next/link"

const faqs = [
  {
    question: "What is a Pallet Shuttle high density storage rack system?",
    answer: "A fully automated Pallet Shuttle high density storage rack system consists of pallet rack components combined with running rails for robots."
  },
  {
    question: "What is the difference between a 2D and 4D Pallet Shuttle system?",
    answer: (
      <>
        The 2D Pallet Shuttle is a manually transferred shuttle cart. A forklift operator between each different SKU, moves the shuttle with a fork. A 4D Pallet Shuttle system travels 4 directions so the shuttle stays in the system without a forklift operator interfacing.{" "}
        <Link href="/shuttles" className="text-accent hover:underline font-semibold">
          Learn more about our shuttle systems
        </Link>.
      </>
    )
  },
  {
    question: "What is the budget cost of a Pallet Shuttle System?",
    answer: (
      <>
        The pricing varies depending on seismic zone, storage height, and throughput. You can check out our{" "}
        <Link href="/warehouse-storage-calculator" className="text-accent hover:underline font-semibold">
          Storage and Budget Tool here
        </Link>{" "}
        to get an estimate for your project.
      </>
    )
  },
  {
    question: "What are autonomous robots?",
    answer: "Autonomous robots are machines equipped with sensors, processors, and AI algorithms that enable them to operate and make decisions without constant human intervention. They can navigate their environment, perform tasks, and adapt to changes autonomously."
  },
  {
    question: "What are the typical applications of autonomous robots?",
    answer: "Autonomous robots have a wide range of applications, including warehouse automation, material handling, agriculture, surveillance, exploration, delivery services, and manufacturing processes."
  },
  {
    question: "What are the benefits of using a density storage rack?",
    answer: "The main benefits of using a density storage rack include increased storage capacity, improved organization, reduced footprint, and better inventory management. These racks are particularly useful in warehouses, distribution centers, and other facilities where space optimization is critical."
  }
]

export function FAQ() {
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
    <section ref={sectionRef} id="faq" className="py-12 sm:py-16 md:py-24 bg-muted/50 relative">
      {/* Decorative element */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent" />
      
      <div className="container mx-auto px-3 sm:px-4">
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <span className="animate-on-scroll opacity-0 inline-block text-accent font-semibold text-xs sm:text-sm tracking-wide uppercase mb-2 sm:mb-3">
            Got Questions?
          </span>
          <h2 className="animate-on-scroll opacity-0 text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4" style={{ animationDelay: "0.1s" }}>
            Frequently Asked Questions
          </h2>
          <p className="animate-on-scroll opacity-0 text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base md:text-lg px-2" style={{ animationDelay: "0.2s" }}>
            Get answers to common questions about our pallet shuttle systems and automation solutions
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-3 sm:space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`} 
                className="animate-on-scroll opacity-0 bg-card px-4 sm:px-6 rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow"
                style={{ animationDelay: `${0.1 * (index + 1)}s` }}
              >
                <AccordionTrigger className="text-left text-card-foreground hover:text-primary py-4 sm:py-5 text-sm sm:text-base md:text-lg font-medium">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-4 sm:pb-5 text-sm sm:text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
