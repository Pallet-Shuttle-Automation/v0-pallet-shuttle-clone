import Image from "next/image"
import { Sparkles } from "lucide-react"
import { TrakItFlow } from "@/components/trak-it-flow"

interface TrakItSectionProps {
  className?: string
}

export function TrakItSection({ className = "bg-muted/50" }: TrakItSectionProps) {
  return (
    <section id="trak-it" className={`py-12 sm:py-16 md:py-24 ${className}`}>
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col items-center text-center mb-10 sm:mb-14">
            <div className="mb-6 rounded-xl overflow-hidden border border-border shadow-sm">
              <Image
                src="/images/trak-it-logo.png"
                alt="TRAK-iT Warehouse Control System logo"
                width={440}
                height={293}
                className="h-48 w-auto"
              />
            </div>
            <span className="inline-block text-accent font-semibold text-sm tracking-wide uppercase mb-3">
              Powered by TRAK-iT
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              The Intelligence That Connects Every Robot
            </h2>
          </div>

          <TrakItFlow />

          <div className="mt-8 sm:mt-10 flex items-center justify-center gap-3 rounded-full border border-accent/30 bg-accent/10 px-6 py-4 text-center">
            <Sparkles className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
            <p className="text-base sm:text-lg font-semibold text-foreground text-balance">
              A beautiful concert orchestrated by <span className="text-accent">TRAK-iT</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
