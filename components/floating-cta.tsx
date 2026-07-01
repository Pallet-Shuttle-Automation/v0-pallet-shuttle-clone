"use client"

import { Calendar } from "lucide-react"

export function FloatingCTA() {
  const openChat = () => {
    window.dispatchEvent(new CustomEvent("lucy:open"))
  }

  return (
    <div className="hidden md:flex fixed bottom-6 left-6 z-50">
      <button
        type="button"
        onClick={openChat}
        className="flex bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all rounded-full px-6 py-4 items-center gap-2 cursor-pointer font-semibold"
      >
        <Calendar className="w-5 h-5" />
        Book a Discovery Call
      </button>
    </div>
  )
}
