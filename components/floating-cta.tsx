"use client"

import { Calendar } from "lucide-react"
import { CalendlyPopup } from "@/components/calendly-popup"

export function FloatingCTA() {
  return (
    <div className="hidden md:flex fixed bottom-6 left-6 z-50">
      <CalendlyPopup 
        text="Book a Discovery Call"
        className="flex bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all rounded-full px-6 py-4 items-center gap-2 cursor-pointer no-underline font-semibold"
      />
    </div>
  )
}
