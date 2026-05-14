import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Factory, ShoppingCart, Package, Layers, Utensils, ArrowRight, Calendar } from "lucide-react"
import Link from "next/link"

const applicationArticles = [
  {
    title: "Enhancing E-Commerce Fulfillment using ASRS Automated Solutions",
    excerpt: "E-commerce has become one of the fastest-growing sectors in global trade, and with that growth comes increasing fulfillment challenges...",
    slug: "enhancing-e-commerce-fulfillment-using-asrs-automated-solutions",
    date: "Dec 20, 2023",
    image: "/images/news/automation-showcase.png"
  },
  {
    title: "Unlock More Storage and Efficiency with a High-Density Pallet Shuttle System",
    excerpt: "The Importance of Efficient Bulk Storage Solutions - Hiring dependable and skilled warehouse forklift drivers...",
    slug: "unlock-more-storage-and-efficiency-with-a-high-density-pallet-shuttle-system",
    date: "Nov 20, 2023",
    image: "/images/news/asrs-racking-system.png"
  },
  {
    title: "Smart Storage Decisions: How Pallet Flow And Pallet Shuttle Compare",
    excerpt: "Efficient warehouse management is built on the foundation of reliable storage solutions...",
    slug: "smart-storage-decisions-how-pallet-flow-and-pallet-shuttle-compare",
    date: "Nov 28, 2023",
    image: "/images/news/manual-vs-automation.png"
  }
]

export const metadata = {
  title: "Pallet Shuttle Applications | Manufacturing, E-commerce, Food & Beverage",
  description: "Discover how Pallet Shuttle systems support Manufacturing, E-commerce, Bulk Storage, Layer Picking, Food & Beverage, and more.",
}

const applications = [
  {
    icon: Factory,
    title: "Manufacturing",
    description: "Manufacturers in all industries need support for raw and finished goods storage.",
    details: "Pallet Shuttle Systems and AMR technology can greatly reduce storage needs and enhance product tracking, inventory and labor usage.",
    benefits: ["Raw material storage", "Finished goods management", "Production line integration", "Enhanced product tracking"],
  },
  {
    icon: ShoppingCart,
    title: "E-commerce",
    description: "Direct to consumer order processing needs are growing as online shopping continues to replace brick and mortar retail.",
    details: "Pallet Shuttle provides dock to stock storage and a goods to person order picking solutions without the need for conveyor.",
    benefits: ["Goods-to-person picking", "No conveyor required", "Faster order fulfillment", "Scalable capacity"],
  },
  {
    icon: Package,
    title: "Bulk Storage",
    description: "The food and beverage industry can benefit from high density storage solution and floor processing with AMRs.",
    details: "No conveyor or expensive transfers, just a robot on a rail with our 4D Pallet Shuttle solution.",
    benefits: ["High density storage", "Floor processing", "No conveyor needed", "Cost effective transfers"],
  },
  {
    icon: Layers,
    title: "Layer Picking",
    description: "Using Pallet Shuttles with Fanuc robotics and aisle transfer units provide a fully automated layer picking solution.",
    details: "Simply put the products away once and Pallet Shuttle does the rest. Dock to stock processing and layer picking all in one.",
    benefits: ["Fanuc robotics integration", "Aisle transfer units", "Automated layer building", "Single putaway operation"],
  },
  {
    icon: Utensils,
    title: "Food and Beverage",
    description: "The food and beverage industry can increase storage capacity and reduce labor using Pallet Shuttle 4D technology.",
    details: "Using high density Pallet Shuttle storage replaces floor stack reducing product damage and forklift needs.",
    benefits: ["Increased storage capacity", "Reduced product damage", "Temperature controlled options", "FIFO compliance"],
  },
  {
    icon: Factory,
    title: "Production Plants",
    description: "Manufacturers in all industries are challenged to store and track materials from receipt to production.",
    details: "Pallet Shuttle systems can be utilized in raw material and finished goods areas for accurate inventory tracking.",
    benefits: ["Receipt to production tracking", "Raw material management", "Finished goods storage", "Accurate inventory"],
  },
]

export default function ApplicationsPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          title="Pallet Shuttle Applications"
          subtitle="From VNA to Bulk Storage - One System Does It All"
          description="A 4D Pallet Shuttle system can be implemented for any warehouse configuration. Whether you operate narrow aisle, wide aisle, or bulk storage, our technology delivers the same capabilities as forklift-based systems - with greater density, efficiency, and precision."
          badge="Industry Solutions"
          quadrantImages={{
            topLeft: "/images/app-layer-picking.jpg",
            topRight: "/images/app-food-beverage.jpg",
            bottomLeft: "/images/app-production-plant.jpg",
            bottomRight: "/images/app-ecommerce.jpg"
          }}
        />

        {/* Applications Grid */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {applications.map((app, index) => (
                  <div key={index} className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="p-8">
                      <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                        <app.icon className="w-7 h-7 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground mb-3">{app.title}</h3>
                      <p className="text-muted-foreground mb-4">{app.description}</p>
                      <p className="text-muted-foreground text-sm mb-6">{app.details}</p>
                      <ul className="space-y-2">
                        {app.benefits.map((benefit, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="px-8 pb-8">
                      <Link href="/contact">
                        <Button variant="outline" className="w-full">
                          Learn More <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Video Section */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-foreground text-center mb-4">Dock to Stock Application Videos</h2>
              <p className="text-muted-foreground text-center max-w-3xl mx-auto mb-12">
                See our Pallet Shuttle systems in action across different industries and applications.
              </p>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="aspect-video">
                    <iframe
                      src="https://player.vimeo.com/video/819002153?badge=0&autopause=0&player_id=0&app_id=58479"
                      className="w-full h-full"
                      frameBorder="0"
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                      title="Production Plants Application"
                    ></iframe>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-foreground mb-2">Production Plants</h3>
                    <p className="text-muted-foreground text-sm">
                      Watch how Pallet Shuttle systems streamline raw material and finished goods storage in manufacturing environments.
                    </p>
                  </div>
                </div>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="aspect-video">
                    <iframe
                      src="https://player.vimeo.com/video/473816426?badge=0&autopause=0&player_id=0&app_id=58479"
                      className="w-full h-full"
                      frameBorder="0"
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                      title="E-Commerce Fulfillment Application"
                    ></iframe>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-foreground mb-2">E-Commerce Fulfillment</h3>
                    <p className="text-muted-foreground text-sm">
                      See how 4D Pallet Shuttle provides Dock to Stock and Goods to Person storage and processing solutions.
                    </p>
                  </div>
                </div>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="aspect-video">
                    <iframe
                      src="https://player.vimeo.com/video/838121091?badge=0&autopause=0&player_id=0&app_id=58479"
                      className="w-full h-full"
                      frameBorder="0"
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                      title="Food and Beverage Application"
                    ></iframe>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-foreground mb-2">Food and Beverage</h3>
                    <p className="text-muted-foreground text-sm">
                      Discover high density storage solutions that replace floor stack, reducing product damage and forklift needs.
                    </p>
                  </div>
                </div>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="aspect-video">
                    <iframe
                      src="https://player.vimeo.com/video/849603684?badge=0&autopause=0&player_id=0&app_id=58479"
                      className="w-full h-full"
                      frameBorder="0"
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                      title="Layer Picking Application"
                    ></iframe>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-foreground mb-2">Layer Picking</h3>
                    <p className="text-muted-foreground text-sm">
                      Experience fully automated layer picking with Fanuc robotics and aisle transfer units.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Articles Section */}
        <section className="py-16 md:py-24 bg-background">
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
                  Explore insights on industry-specific applications and warehouse automation solutions.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {applicationArticles.map((article, index) => (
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
