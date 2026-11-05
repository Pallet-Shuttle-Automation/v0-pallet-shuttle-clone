import type { Metadata } from "next"
import deck from "@/data/presentations/triumph.json"
import type { Slide } from "@/lib/simulation/types"
import { StaticSlideshow } from "@/components/presentation/static-slideshow"

const TITLE = "Triumph Simulation Presentation"

const SLIDE_TITLES = [
  "Pallet Shuttle Automation: How it works",
  "End-to-End System Flow",
  "Typical Execution Sequence",
  "Process Sequence Summary",
  "Sizing Station Connection",
  "VTU: Rack-Mounted Vertical Transfer",
  "Shuttle Positioning & Pathing",
  "Maintenance Team Collaboration",
  "Next: Digital Twin Simulation",
]

export const metadata: Metadata = {
  title: `${TITLE} | Pallet Shuttle`,
  description: "ERP to WMS to WCS orchestration with Ignition for Triumph's pallet shuttle automation system.",
  robots: { index: false, follow: false },
}

export default function TriumphPresentationPage() {
  const slides = (deck.slides as unknown as Slide[]).map((s, i) => ({ ...s, title: SLIDE_TITLES[i] ?? s.title }))
  return (
    <>
      <style>{".grecaptcha-badge{visibility:hidden!important}"}</style>
      <StaticSlideshow title={TITLE} aspect={deck.aspect} slides={slides} />
    </>
  )
}
