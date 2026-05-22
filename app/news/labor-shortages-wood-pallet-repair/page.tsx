import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowRight, ArrowLeft, AlertTriangle, CheckCircle, DollarSign, Factory, Wrench, Users } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export const metadata = {
  title: "Labor Shortages Are Crippling Wood Pallet Repair Operations | Pallet Shuttle",
  description: "Discover how labor shortages are impacting CHEP and wood pallet repair operations, and why upgrading to smart plastic or steel pallets with flexible OPEX financing is transforming warehousing.",
  keywords: "CHEP pallet problems, wood pallet labor shortage, pallet repair crisis, plastic pallet alternative, OPEX pallet financing, automation compatible pallets, GMA pallet issues",
}

export default function LaborShortagesBlogPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative py-16 sm:py-20 md:py-28 text-white overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/blog/broken-chep-pallet.jpg"
              alt="Stack of damaged CHEP pallets"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-foreground/70" />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto">
              <Link href="/news" className="inline-flex items-center gap-2 text-accent hover:text-accent/80 mb-6 transition-colors">
                <ArrowLeft className="w-4 h-4" />
                Back to News
              </Link>
              <span className="inline-block bg-accent/20 text-accent px-3 py-1 rounded-full text-sm font-medium mb-4">
                Industry Insights
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-balance">
                Labor Shortages Are Crippling Wood Pallet Repair Operations
              </h1>
              <p className="text-lg sm:text-xl text-white/80 mb-6">
                Why the pallet repair crisis is forcing warehouses to rethink their supply chain strategy
              </p>
              <div className="flex items-center gap-4 text-white/60 text-sm">
                <span>Published: January 2024</span>
                <span>|</span>
                <span>5 min read</span>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12 sm:py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              
              {/* Introduction */}
              <div className="prose prose-lg max-w-none mb-12">
                <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                  The wood pallet repair industry is facing an unprecedented labor crisis that&apos;s sending shockwaves through supply chains nationwide. For companies relying on CHEP and other pooled wood pallet programs, this shortage is creating operational nightmares that can no longer be ignored.
                </p>
              </div>

              {/* Broken CHEP Pallet Image */}
              <div className="mb-12 rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="/images/blog/broken-chep-pallet.jpg"
                  alt="Stack of damaged CHEP pallets with missing boards and exposed nails"
                  width={800}
                  height={500}
                  className="w-full h-auto object-cover"
                />
                <p className="text-sm text-muted-foreground text-center py-3 bg-muted/30">
                  A stack of worn CHEP pallets showing typical damage: missing boards, splintered wood, and exposed nails
                </p>
              </div>

              {/* The Crisis Section */}
              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">
                  The Wood Pallet Repair Crisis
                </h2>
                <p className="text-muted-foreground text-lg mb-6">
                  Pallet repair facilities across the country are experiencing workforce shortages of 30-40%, leading to massive backlogs and delayed turnaround times. For pooled pallet programs like CHEP, this means:
                </p>
                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-5">
                    <div className="flex items-start gap-3">
                      <Users className="w-6 h-6 text-destructive flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">Staffing Shortages</h4>
                        <p className="text-muted-foreground text-sm">
                          Repair depots can&apos;t find enough workers to inspect, sort, and repair damaged pallets at the volume required.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-5">
                    <div className="flex items-start gap-3">
                      <Wrench className="w-6 h-6 text-destructive flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">Quality Decline</h4>
                        <p className="text-muted-foreground text-sm">
                          Rushed repairs and undertrained workers result in pallets that fail to meet automation tolerances.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* CHEP and GMA Problems Section */}
              <div className="mb-12 bg-muted/30 rounded-2xl p-6 sm:p-8">
                <div className="flex items-start gap-4 mb-6">
                  <AlertTriangle className="w-8 h-8 text-destructive flex-shrink-0" />
                  <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                    The Hidden Problems with CHEP and GMA Pallets
                  </h2>
                </div>
                
                <p className="text-muted-foreground text-lg mb-6">
                  Beyond labor shortages, there are fundamental issues with wood pallets that modern automated warehouses simply cannot tolerate:
                </p>

                <div className="space-y-4 mb-6">
                  <div className="bg-card rounded-xl p-5 border border-border">
                    <h3 className="font-semibold text-foreground mb-2">US White Wood GMA Pallets: Not Built for Automation</h3>
                    <p className="text-muted-foreground">
                      Standard US-based white wood GMA pallets were designed decades ago for manual handling. Their dimensional inconsistency, moisture absorption, and tendency to warp make them poorly suited for today&apos;s automated storage and retrieval systems (ASRS) that require precise tolerances of +/- 2mm.
                    </p>
                  </div>

                  <div className="bg-card rounded-xl p-5 border border-border">
                    <h3 className="font-semibold text-foreground mb-2">CHEP&apos;s Missing Board Problem</h3>
                    <p className="text-muted-foreground">
                      CHEP pallets frequently arrive with missing boards, protruding nails, and splintered wood. The labor shortage means these issues aren&apos;t being caught or repaired properly before pallets re-enter circulation.
                    </p>
                  </div>

                  <div className="bg-card rounded-xl p-5 border border-border">
                    <h3 className="font-semibold text-foreground mb-2">Partial Block Guarantee Only</h3>
                    <p className="text-muted-foreground">
                      What many companies don&apos;t realize is that CHEP only guarantees partial blocks on their pallets&mdash;not full structural integrity. This means you could receive pallets that technically meet CHEP&apos;s standards but still fail in your automated systems.
                    </p>
                  </div>
                </div>
              </div>

              {/* The Solution Section */}
              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">
                  The Game-Changer: Smart Pallets with OPEX Financing
                </h2>
                
                <p className="text-muted-foreground text-lg mb-6">
                  Due to the critical need for high-quality pallets in automation, forward-thinking warehouses are upgrading to smart plastic or steel pallets. But here&apos;s what&apos;s making this transition even more attractive:
                </p>

                <div className="bg-gradient-to-br from-accent/10 via-primary/5 to-accent/10 rounded-2xl p-6 sm:p-8 border border-accent/20 mb-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-14 h-14 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <DollarSign className="w-7 h-7 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-2">OPEX vs CAPEX: A Financial Revolution</h3>
                      <p className="text-muted-foreground">
                        Instead of large capital expenditures, companies can now pay for premium plastic and steel pallets on a monthly basis. This operational expense model means:
                      </p>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">Preserve capital for core business investments</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">Predictable monthly costs for easier budgeting</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">No large upfront investment required</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">Flexibility to scale up or down as needed</span>
                    </div>
                  </div>
                </div>

                <div className="bg-card rounded-xl p-6 border border-border">
                  <div className="flex items-start gap-4">
                    <Factory className="w-8 h-8 text-primary flex-shrink-0" />
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">Why Smart Pallets Win in Automation</h3>
                      <ul className="space-y-2 text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-1" />
                          <span>Precise +/- 2mm dimensional tolerance for ASRS compatibility</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-1" />
                          <span>99.5% weight consistency eliminates conveyor rejects</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-1" />
                          <span>No missing boards, nails, or splinters&mdash;ever</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-1" />
                          <span>10+ year service life with zero repair dependency</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-1" />
                          <span>IoT sensor integration for real-time supply chain visibility</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA Section */}
              <div className="bg-foreground text-white rounded-2xl p-8 sm:p-10 text-center">
                <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                  Ready to Upgrade Your Pallet Program?
                </h2>
                <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
                  Discover how our plastic and custom steel pallet solutions can eliminate your dependency on labor-intensive wood pallet repair while improving automation performance.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/pallet-solutions">
                    <Button size="lg" className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground">
                      Explore Pallet Solutions
                      <ArrowRight className="h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="/affiliates">
                    <Button size="lg" variant="outline" className="gap-2 bg-transparent border-white text-white hover:bg-white/10">
                      Become an Affiliate
                      <ArrowRight className="h-5 w-5" />
                    </Button>
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
