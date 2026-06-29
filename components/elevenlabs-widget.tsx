"use client"

import Script from "next/script"
import Link from "next/link"
import { createElement } from "react"
import { Calculator, Mail, Phone } from "lucide-react"

// The ElevenLabs ConvAI widget is a custom element registered by the embed
// script below. TypeScript/JSX doesn't know about the tag, so we render it
// via createElement and declare it on the JSX namespace.
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      "elevenlabs-convai": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & { "agent-id": string },
        HTMLElement
      >
    }
  }
}

const AGENT_ID = "agent_3001kvkz155zf2y9z3a5kjsz6dms"

export function ElevenLabsWidget() {
  return (
    <>
      {/* Quick action buttons stacked above the chat bubble */}
      <div className="fixed bottom-44 right-5 z-[60] flex flex-col items-end gap-2">
        <a
          href="tel:+19516292427"
          aria-label="Call us at (951) 629-2427"
          className="flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 no-underline"
        >
          <Phone className="h-4 w-4" />
          Call (951) 629-2427
        </a>
        <Link
          href="/warehouse-storage-calculator"
          className="flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
        >
          <Calculator className="h-4 w-4" />
          Space Calculator
        </Link>
        <Link
          href="/contact"
          className="flex items-center gap-2 rounded-full bg-card px-4 py-2.5 text-xs font-semibold text-foreground shadow-lg ring-1 ring-border transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
        >
          <Mail className="h-4 w-4" />
          Contact Us
        </Link>
      </div>

      {createElement("elevenlabs-convai", { "agent-id": AGENT_ID })}
      <Script
        src="https://unpkg.com/@elevenlabs/convai-widget-embed"
        strategy="afterInteractive"
        async
      />
    </>
  )
}
