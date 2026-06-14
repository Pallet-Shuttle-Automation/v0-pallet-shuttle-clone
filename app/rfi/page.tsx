import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { RfiForm } from "@/components/rfi-form"

export const metadata: Metadata = {
  title: "Request for Information (RFI) | Pallet Shuttle Automation",
  description:
    "Share your project details with Pallet Shuttle Automation. Complete our Request for Information form and we'll generate an editable Excel summary for our design team.",
}

export default function RfiPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          title="Project Information"
          subtitle="Tell us about your Dock to Stock project details."
          secondaryCtaText="Warehouse Storage Calculator"
          secondaryCtaHref="/warehouse-storage-calculator"
          ctaText="Book a Discovery Call"
          ctaHref="https://calendly.com/steve-palletshuttle/30min"
          backgroundImage="/images/rfi-engineering-team.png"
        />

        <section className="py-12 sm:py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3 text-balance">
                Project Information Request
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed text-pretty">
                Please provide as much detail as you can. The more we know about your facility, product, and
                operation, the faster we can scope an accurate solution. When you submit, your answers are compiled
                into an editable Excel file you can keep and our team can refine.
              </p>
            </div>

            <RfiForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
