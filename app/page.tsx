import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Solutions } from "@/components/solutions"
import { Services } from "@/components/services"
import { FAQ } from "@/components/faq"
import { News } from "@/components/news"
import { Footer } from "@/components/footer"
import { JsonLd, faqSchema } from "@/components/json-ld"

export const metadata: Metadata = {
  title: "Pallet Shuttle Automation | 4D Shuttles, AGVs & Warehouse Robotics",
  description:
    "Pallet Shuttle Automation delivers a fully autonomous dock-to-stock solution: 4D fully and semi automated Pallet Shuttle systems, FORK-iT autonomous forklifts, PiK-PODS goods-to-person picking, and TRAK-iT warehouse control software.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Pallet Shuttle Automation | Autonomous Dock-to-Stock Warehouse Robotics",
    description:
      "4D Pallet Shuttle systems, FORK-iT AGVs, and PiK-PODS goods-to-person picking, orchestrated by TRAK-iT — a fully autonomous dock-to-stock warehouse automation solution.",
    url: "/",
    type: "website",
  },
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <JsonLd id="schema-faq" data={faqSchema} />
      <Header />
      <Hero />
      <Solutions />
      <Services />
      <FAQ />
      <News />
      <Footer />
    </main>
  )
}
