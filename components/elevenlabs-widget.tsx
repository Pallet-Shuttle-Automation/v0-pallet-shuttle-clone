"use client"

import Script from "next/script"
import { createElement } from "react"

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
      {createElement("elevenlabs-convai", { "agent-id": AGENT_ID })}
      <Script
        src="https://unpkg.com/@elevenlabs/convai-widget-embed"
        strategy="afterInteractive"
        async
      />
    </>
  )
}
