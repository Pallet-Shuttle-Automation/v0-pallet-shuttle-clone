import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Pallet Shuttle Automation | Warehouse Automation Experts",
  description:
    "Get in touch with Pallet Shuttle Automation to discuss 4D Pallet Shuttle systems, FORK-iT AGVs, PiK-PODS goods-to-person picking, and TRAK-iT warehouse control. Schedule a discovery call with our design and budgeting team.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Pallet Shuttle Automation",
    description:
      "Talk to our warehouse automation experts about a fully autonomous dock-to-stock solution tailored to your facility.",
    url: "/contact",
    type: "website",
  },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
