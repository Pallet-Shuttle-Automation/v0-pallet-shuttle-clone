"use client"

import { PopupButton } from "react-calendly"
import { useEffect, useState } from "react"

interface CalendlyPopupProps {
  text: string
  className?: string
}

export function CalendlyPopup({ text, className = "" }: CalendlyPopupProps) {
  const [rootElement, setRootElement] = useState<HTMLElement | null>(null)

  useEffect(() => {
    setRootElement(document.getElementById("__next") || document.body)
  }, [])

  if (!rootElement) {
    return (
      <button className={className}>
        {text}
      </button>
    )
  }

  return (
    <PopupButton
      url="https://calendly.com/steve-palletshuttle/30min"
      rootElement={rootElement}
      text={text}
      className={className}
    />
  )
}
