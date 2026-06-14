import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { TrakItSection } from "@/components/trak-it-section"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, Monitor, Cloud, Link2, Shield, Wrench, CheckCircle, Calendar, ArrowRight } from "lucide-react"
import Link from "next/link"
import { JsonLd, productSchema, breadcrumbSchema } from "@/components/json-ld"

const trakItArticles = [
  {
    title: "Future Automation for Smarter Warehousing",
    excerpt: "Warehouse automation and high-density storage solutions powered by AGVs are transforming logistics...",
    slug: "future-automation-for-smarter-warehousing",
    date: "Dec 5, 2023",
    image: "/images/news/automated-warehouse-floor.png"
  },
  {
    title: "Take This Job and Fork-IT: Embracing Innovation",
    excerpt: "Pallet Shuttle's Fork-IT AMRs and Automated storage helps reduce forklift labor with Dock to Stock automation...",
    slug: "take-this-job-and-fork-it-embracing-innovation",
    date: "Jan 15, 2024",
    image: "/images/news/fork-it-agv.png"
  },
  {
    title: "10 Clear Signs It's Time to Automate Your Warehouse",
    excerpt: "Warehouse operations are at the heart of supply chain efficiency. Here are the key indicators that AI-driven automation is your next step...",
    slug: "10-clear-signs-its-time-to-automate-your-warehouse",
    date: "Mar 5, 2024",
    image: "/images/news/10-signs-automate-thumb.png"
  }
]

export const metadata = {
  title: "TRAK-IT AI Robotic Control System | Pallet Shuttle",
  description: "TRAK-IT AI Robotic Control System and Turnkey WMS. Dock to Stock and Goods to Person processing with cutting-edge AI driven algorithms.",
  alternates: { canonical: "/trak-it" },
}

export default function TrakItPage() {
  return (
    <>
      <JsonLd
        id="schema-product-trak-it"
        data={productSchema({
          name: "TRAK-iT AI Warehouse Control System & WMS",
          description:
            "TRAK-iT is an AI-driven warehouse control system and turnkey WMS that orchestrates Pallet Shuttle systems, FORK-iT AGVs, and PiK-PODS robots, pulling orders from your ERP or WMS for dock-to-stock, goods-to-person processing.",
          path: "/trak-it",
          image: "/images/trak-it-logo.png",
          category: "Warehouse Control Software",
        })}
      />
      <JsonLd
        id="schema-breadcrumb-trak-it"
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "TRAK-IT", path: "/trak-it" },
        ])}
      />
      <Header />
      <main>
        <PageHero
          title="TRAK-IT AI Robotic Control System and Turnkey WMS"
          subtitle="Dock to Stock and Goods to Person Processing"
          badge="Robotics Control Platform"
          ctaText="Request a Demo"
          heroImage="/images/trak-it-logo.png"
          heroImageAlt="TRAK-IT Warehouse Control System Logo"
          backgroundImage="/images/ai-software-bg.jpg"
        />

        {/* Overview Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl font-bold text-foreground mb-6">Complete Warehouse Control</h2>
                  <p className="text-muted-foreground text-lg mb-6">
                    The TRAK-IT SaaS model creates a flexible purchasing option for streamlining your dock to stock warehouse floor.
                  </p>
                  <p className="text-muted-foreground text-lg mb-6">
                    TRAK-IT is used for both the 4D Pallet Shuttle solution and AMR units from floor to storage and then back to floor again.
                  </p>
                  <p className="text-muted-foreground text-lg">
                    Eliminate the need for high cost conveyors, stacker cranes and fixed robotics. Streamline your entire operation with fast track modular Pallet Shuttle automated storage combined with AMR robotics.
                  </p>
                </div>
                <div className="bg-muted/50 rounded-xl p-8 border border-border">
                  <div className="aspect-video rounded-lg overflow-hidden mb-6">
                    <img
                      src="/images/ai-control-room.jpg"
                      alt="AI-powered warehouse control room with monitoring screens"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">AI-Powered Intelligence</h3>
                  <p className="text-muted-foreground">
                    Advanced algorithms handle route planning, inventory selection, optimization, and traffic control automatically.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TRAK-IT Orchestration (WMS) Section */}
        <TrakItSection className="bg-muted/50" />

        {/* Features Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-foreground text-center mb-4">Highlights and Features</h2>
              <p className="text-muted-foreground text-center max-w-3xl mx-auto mb-12">
                TRAK-IT provides a comprehensive solution for warehouse automation with cutting-edge features.
              </p>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-card rounded-xl p-8 border border-border">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <Brain className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Advanced Automation</h3>
                  <p className="text-muted-foreground">
                    Leverage cutting-edge AI algorithms for route planning, inventory selection, and optimization.
                  </p>
                </div>
                <div className="bg-card rounded-xl p-8 border border-border">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <Monitor className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">User-Friendly Interface</h3>
                  <p className="text-muted-foreground">
                    A game-like user interface ensures an interactive and intuitive experience for operators.
                  </p>
                </div>
                <div className="bg-card rounded-xl p-8 border border-border">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <Cloud className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Hybrid Deployment</h3>
                  <p className="text-muted-foreground">
                    Balances control and flexibility by combining the advantages of both on-premises and cloud setups.
                  </p>
                </div>
                <div className="bg-card rounded-xl p-8 border border-border">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <Link2 className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Connectivity & Integration</h3>
                  <p className="text-muted-foreground">
                    Seamless integration with your warehousing solutions, ERP systems, and existing infrastructure.
                  </p>
                </div>
                <div className="bg-card rounded-xl p-8 border border-border">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <Shield className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Resilient System</h3>
                  <p className="text-muted-foreground">
                    Core functionality remains available during cloud connectivity outages, preventing any loss of productivity.
                  </p>
                </div>
                <div className="bg-card rounded-xl p-8 border border-border">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <Wrench className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Technician Controls</h3>
                  <p className="text-muted-foreground">
                    Built-in technician controls for efficient remote troubleshooting and maintenance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12 items-start">
                <div>
                  <h2 className="text-3xl font-bold text-foreground mb-6">AI-Driven Capabilities</h2>
                  <ul className="space-y-4">
                    <li className="flex gap-4">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">Route Planning</h3>
                        <p className="text-muted-foreground">Optimized path calculation for maximum efficiency</p>
                      </div>
                    </li>
                    <li className="flex gap-4">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">Inventory Selection</h3>
                        <p className="text-muted-foreground">Intelligent picking sequences for faster fulfillment</p>
                      </div>
                    </li>
                    <li className="flex gap-4">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">Traffic Control</h3>
                        <p className="text-muted-foreground">Prevent collisions and optimize fleet movement</p>
                      </div>
                    </li>
                    <li className="flex gap-4">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">Load Optimization</h3>
                        <p className="text-muted-foreground">Balance workloads across your robot fleet</p>
                      </div>
                    </li>
                  </ul>
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-foreground mb-6">WMS Features</h2>
                  <ul className="space-y-4">
                    <li className="flex gap-4">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">Inventory Tracking</h3>
                        <p className="text-muted-foreground">Real-time visibility of all stock locations</p>
                      </div>
                    </li>
                    <li className="flex gap-4">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">Order Management</h3>
                        <p className="text-muted-foreground">End-to-end order fulfillment workflow</p>
                      </div>
                    </li>
                    <li className="flex gap-4">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">Reporting & Analytics</h3>
                        <p className="text-muted-foreground">Performance dashboards and KPI tracking</p>
                      </div>
                    </li>
                    <li className="flex gap-4">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">ERP Integration</h3>
                        <p className="text-muted-foreground">Connect to your existing business systems</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SaaS Model Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Flexible SaaS Pricing Model</h2>
              <p className="text-xl opacity-90 mb-8">
                The TRAK-IT SaaS model creates a flexible purchasing option for streamlining your dock to stock warehouse floor. No large upfront software costs - pay as you grow.
              </p>
              <div className="grid md:grid-cols-3 gap-6 text-left">
                <div className="bg-white/10 rounded-xl p-6">
                  <h3 className="text-lg font-semibold mb-2">Lower Initial Cost</h3>
                  <p className="opacity-80 text-sm">No large upfront software investment required</p>
                </div>
                <div className="bg-white/10 rounded-xl p-6">
                  <h3 className="text-lg font-semibold mb-2">Scalable</h3>
                  <p className="opacity-80 text-sm">Grow your system as your business expands</p>
                </div>
                <div className="bg-white/10 rounded-xl p-6">
                  <h3 className="text-lg font-semibold mb-2">Always Updated</h3>
                  <p className="opacity-80 text-sm">Continuous updates and improvements included</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Articles Section */}
        <section className="py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <span className="inline-block text-accent font-semibold text-sm tracking-wide uppercase mb-3">
                  Learn More
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Related Articles
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                  Explore insights on AI-powered warehouse management and TRAK-IT capabilities.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {trakItArticles.map((article, index) => (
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
