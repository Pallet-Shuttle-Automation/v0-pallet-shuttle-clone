import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"

export const metadata: Metadata = {
  title: "Pallet Shuttle Simulation | Pallet Shuttle Automation",
  description:
    "See how a Pallet Shuttle system moves, stores, and retrieves pallets in a high-density warehouse simulation.",
  alternates: { canonical: "/palletshuttle/simulation" },
}

export default function PalletShuttleSimulationPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          title="Pallet Shuttle Simulation"
          subtitle="See how a Pallet Shuttle system stores and retrieves pallets in a high-density warehouse."
          badge="Simulation"
          ctaText="Request a Quote"
          secondaryCtaText="Project Information Form"
          secondaryCtaHref="/rfi"
          backgroundImage="/images/shuttle-rack-bg.jpg"
        />

        <section className="py-12 sm:py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 text-balance">
                Simulation Coming Soon
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed text-pretty">
                This page is ready for the Pallet Shuttle simulation content.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
