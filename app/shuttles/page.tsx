import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, ArrowRight, Cog, Gauge, Calendar } from "lucide-react"
import Link from "next/link"
import { CalendlyPopup } from "@/components/calendly-popup"
import { JsonLd, productSchema, breadcrumbSchema } from "@/components/json-ld"

const shuttleArticles = [
  {
    title: "What Is a 2D Semi-Automated Pallet Shuttle?",
    excerpt: "When it comes to warehouse efficiency and storage optimization, businesses are turning to innovative solutions...",
    slug: "what-is-a-2d-semi-automated-pallet-shuttle",
    date: "Dec 28, 2023",
    image: "/images/news/warehouse-racking.png"
  },
  {
    title: "How To Choose The Right Automated Storage System",
    excerpt: "Struggling with limited storage space or ineffective warehouse management? Investing in an automated storage system...",
    slug: "how-to-choose-the-right-automated-storage-system",
    date: "Nov 5, 2023",
    image: "/images/news/robotic-warehouse.png"
  },
  {
    title: "Push Back Racking Or Pallet Shuttle Systems? How To Choose",
    excerpt: "Efficient warehouse storage solutions have always been at the forefront of supply chain optimization...",
    slug: "push-back-racking-or-pallet-shuttle-systems-how-to-choose",
    date: "Nov 15, 2023",
    image: "/images/news/warehouse-transformation.png"
  }
]

export const metadata = {
  title: "4D Fully and Semi Automated Systems | Pallet Shuttle Automation",
  description: "Start out with a 4D Semi Automated Solution and Convert to Full Automation. High-density storage and transport solutions for warehouses.",
  alternates: { canonical: "/shuttles" },
}

export default function ShuttlesPage() {
  return (
    <>
      <JsonLd
        id="schema-product-shuttles"
        data={productSchema({
          name: "4D Fully and Semi Automated Pallet Shuttle System",
          description:
            "High-density 4D Pallet Shuttle storage and transport system. Start with a semi-automated solution and convert to full automation, with shuttles that travel four directions to store and retrieve pallets without forklift operators.",
          path: "/shuttles",
          image: "/images/4d-pallet-shuttle-new.png",
        })}
      />
      <JsonLd
        id="schema-breadcrumb-shuttles"
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "4D Shuttles", path: "/shuttles" },
        ])}
      />
      <Header />
      <main>
        <PageHero
          title="4D Fully and Semi Automated Storage and Transport Solutions"
          subtitle="Start out with a 4D Semi Automated Solution and Convert to Full Automation."
          badge="4D Shuttles"
          secondaryCtaText="Project Information Form"
          secondaryCtaHref="/rfi"
          ctaText="Request a Quote"
          backgroundImage="/images/shuttle-rack-bg.jpg"
          showTrakItBadge
        />

        {/* 2D System Section */}
        <section className="py-12 sm:py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                <div>
                  <span className="text-accent font-semibold text-xs sm:text-sm uppercase tracking-wider">Semi-Automated</span>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4 sm:mb-6">2D Pallet Shuttle System</h2>
                  <p className="text-muted-foreground text-base sm:text-lg mb-4 sm:mb-6">
                    The 2D Semi-Automated Pallet Shuttle is a high-density storage solution that combines the efficiency of automated systems with the flexibility of manual operation.
                  </p>
                  <p className="text-muted-foreground text-base sm:text-lg mb-4 sm:mb-6">
                    Forklifts place the shuttle and pallets at the entrance of storage lanes. The shuttle then autonomously moves pallets deep into the rack, maximizing storage density.
                  </p>
                  <ul className="space-y-4">
                    <li className="flex gap-3">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                      <span className="text-foreground">Increased storage density up to 85%</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                      <span className="text-foreground">Reduced forklift travel time</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                      <span className="text-foreground">FIFO and LIFO configurations</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                      <span className="text-foreground">Scalable to 4D fully automated</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-muted/50 rounded-xl p-4 sm:p-6 md:p-8 border border-border">
                  <div className="aspect-video rounded-lg overflow-hidden mb-4 sm:mb-6">
                    <img
                      src="/images/how-it-works.png"
                      alt="Pallet shuttle system moving through warehouse racking"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">How It Works</h3>
                  <p className="text-muted-foreground">
                    The forklift operator places the shuttle at the rack entrance. The shuttle picks up pallets and transports them deep into the rack channel, then returns for the next pallet.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4D System Section */}
        <section className="py-12 sm:py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                <Link href="/shuttles" className="order-2 md:order-1 bg-card rounded-xl p-4 sm:p-6 md:p-8 border border-border block hover:shadow-lg transition-shadow">
                  <div className="text-center mb-4">
                    <span className="awd-eyebrow block text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                      Direct Drive
                    </span>
                    <span className="awd-headline block text-3xl md:text-4xl font-extrabold tracking-tight text-balance">
                      All-Wheel Drive
                    </span>
                    <span className="awd-underline block" aria-hidden="true" />
                  </div>
                  <div className="aspect-[16/9] rounded-lg mb-6">
                    <video
                      poster="https://fxco88weewbc4yos.public.blob.vercel-storage.com/hero/pallet-shuttle-hero-poster.png"
                      autoPlay
                      loop
                      muted
                      playsInline
                      aria-label="4D Pallet Shuttle - Fully Automated System"
                      className="w-full h-full object-contain scale-110"
                    >
                      {/* WebM with alpha channel for transparent background (Chrome, Firefox, Edge) */}
                      <source
                        src="https://fxco88weewbc4yos.public.blob.vercel-storage.com/hero/pallet-shuttle-hero.webm"
                        type="video/webm"
                      />
                      {/* MP4 fallback (Safari) - no transparency */}
                      <source
                        src="https://fxco88weewbc4yos.public.blob.vercel-storage.com/hero/pallet-shuttle-hero.mp4"
                        type="video/mp4"
                      />
                    </video>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2 text-center">Dock to Stock Automation</h3>
                  <p className="text-muted-foreground text-center">
                    The 4D system includes vertical lifts and aisle transfer units allowing shuttles to move between aisles and levels without forklift intervention.
                  </p>
                </Link>
                <div className="order-1 md:order-2">
                  <span className="text-accent font-semibold text-xs sm:text-sm uppercase tracking-wider">Fully or Semi-Automated Systems</span>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4 sm:mb-6">4D Pallet Shuttle System</h2>
                  <p className="text-muted-foreground text-base sm:text-lg mb-4 sm:mb-6">
                    The 4D Fully Automated Pallet Shuttle takes warehouse automation to the next level. Shuttles move in four dimensions - along lanes, between aisles, and between levels.
                  </p>
                  <p className="text-muted-foreground text-base sm:text-lg mb-4 sm:mb-6">
                    No forklift required. The system includes vertical lifts and aisle transfer units for complete autonomous operation from dock to stock.
                  </p>
                  <ul className="space-y-4">
                    <li className="flex gap-3">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                      <span className="text-foreground">Complete dock-to-stock automation</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                      <span className="text-foreground">Goods-to-person order picking</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                      <span className="text-foreground">Integrated with TRAK-IT WMS</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                      <span className="text-foreground">24/7 autonomous operation</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Comparison Section */}
        <section className="py-12 sm:py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-center mb-8 sm:mb-12">Compare Systems</h2>
              <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                <div className="bg-card rounded-xl p-5 sm:p-6 md:p-8 border border-border">
                  <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Cog className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-foreground">2D Manual System</h3>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>Forklift places shuttle at lane entrance</span>
                    </li>
                    <li className="flex gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>Shuttle moves pallets within lane</span>
                    </li>
                    <li className="flex gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>Lower initial investment</span>
                    </li>
                    <li className="flex gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>Upgradeable to 4D</span>
                    </li>
                    <li className="flex gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>FIFO or LIFO configuration</span>
                    </li>
                  </ul>
                  <div className="mt-8">
                    <Link href="/contact">
                      <Button variant="outline" className="w-full">
                        Learn More <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
                <div className="bg-primary text-primary-foreground rounded-xl p-5 sm:p-6 md:p-8">
                  <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <Gauge className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold">4D Full or Semi Autonomous</h3>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex gap-3 opacity-90">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>No forklift required</span>
                    </li>
                    <li className="flex gap-3 opacity-90">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>Shuttles move between aisles and levels</span>
                    </li>
                    <li className="flex gap-3 opacity-90">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>Complete dock-to-stock automation</span>
                    </li>
                    <li className="flex gap-3 opacity-90">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>Integrated WMS with TRAK-IT</span>
                    </li>
                    <li className="flex gap-3 opacity-90">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>Goods-to-person picking</span>
                    </li>
                  </ul>
                  <div className="mt-8">
                    <Link href="/warehouse-storage-calculator">
                      <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                        Calculate Capacity and Budget <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 sm:py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 sm:mb-6">Ready to Optimize Your Storage?</h2>
              <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8">
                Schedule a discovery call with our design team to review feasibility and budget for your warehouse automation project.
              </p>
<CalendlyPopup 
    text="Schedule a Discovery Call"
    className="inline-flex items-center justify-center bg-accent hover:bg-accent/90 text-accent-foreground h-11 px-8 rounded-md font-medium transition-colors cursor-pointer"
  />
            </div>
          </div>
        </section>

        {/* Related Articles Section */}
        <section className="py-12 sm:py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-8 sm:mb-12">
                <span className="inline-block text-accent font-semibold text-xs sm:text-sm tracking-wide uppercase mb-2 sm:mb-3">
                  Learn More
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4">
                  Related Articles
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg px-2">
                  Explore our latest insights on pallet shuttle technology and warehouse automation.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
                {shuttleArticles.map((article, index) => (
                  <Card 
                    key={index} 
                    className="group hover:shadow-lg transition-shadow bg-card border-border overflow-hidden"
                  >
                    <Link href={`/news/${article.slug}`} className="block h-40 bg-muted relative overflow-hidden">
                      <img 
                        src={article.image} 
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </Link>
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
                        <Calendar className="h-4 w-4" />
                        {article.date}
                      </div>
                      <CardTitle className="text-lg text-card-foreground group-hover:text-primary transition-colors line-clamp-2">
                        {article.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-muted-foreground line-clamp-2 mb-4">
                        {article.excerpt}
                      </CardDescription>
                      <Link 
                        href={`/news/${article.slug}`} 
                        className="text-accent text-sm font-semibold inline-flex items-center gap-1 hover:gap-2 transition-all"
                      >
                        Read More 
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="text-center mt-12">
                <Button variant="outline" size="lg" asChild>
                  <Link href="/news">
                    View All Articles
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
