import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PikPodsSlider } from "@/components/pik-pods-slider"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Boxes,
  Layers,
  PackageCheck,
  ArrowUpDown,
  Gauge,
  Clock,
  Target,
  Repeat,
  Maximize,
  Zap,
  Cpu,
  ShieldCheck,
  ArrowRight,
} from "lucide-react"
import Link from "next/link"
import { JsonLd, productSchema, breadcrumbSchema } from "@/components/json-ld"

export const metadata = {
  title: "PiK-Pods - Flexible Intelligent Sorting & Tote Handling Robots",
  description:
    "PiK-Pods delivers flexible, intelligent sorting solutions: autonomous sorting robots, high-density tote handling, goods-to-person picking, and 3D vertical sortation that scales with your operation.",
  alternates: { canonical: "/pik-pods" },
}

const stats = [
  { value: "≥99.99%", label: "Sorting accuracy", icon: Target },
  { value: "2–3x", label: "Faster than manual sorting", icon: Gauge },
  { value: "1–8 weeks", label: "Rapid deployment", icon: Clock },
  { value: "1–2 yrs", label: "Investment return period", icon: Repeat },
]

const solutions = [
  {
    icon: Boxes,
    title: "Autonomous Sorting Robots",
    description:
      "Compact tilt-tray and cross-belt robots route individual items to the right destination in real time, replacing fixed conveyor lines with a flexible, software-defined fleet.",
    image: "/images/pik-pods/fleet.jpg",
  },
  {
    icon: Layers,
    title: "Tote Handling System",
    description:
      "Climbing robots store and retrieve totes across high-rise racking, delivering exceptional storage density and high throughput without sacrificing flexibility.",
    image: "/images/pik-pods/airrob.jpg",
  },
  {
    icon: PackageCheck,
    title: "Goods-to-Person Picking",
    description:
      "Inventory is brought directly to operators at ergonomic stations, eliminating wasted travel time and dramatically increasing picking productivity and order accuracy.",
    image: "/images/pik-pods/bin-to-person.jpg",
  },
  {
    icon: ArrowUpDown,
    title: "3D Vertical Sortation",
    description:
      "A vertical sorter handles large sortation volumes within a minimal footprint, making it easy to process high parcel counts even where floor space is tight.",
    image: "/images/pik-pods/parcel-sort.jpg",
  },
]

const advantages = [
  {
    icon: Maximize,
    title: "More Flexible",
    description:
      "A modular design with super expandability lets you start small and scale seamlessly as demand grows — no rip-and-replace required.",
  },
  {
    icon: Zap,
    title: "Rapid Deployment",
    description:
      "Systems go live in as little as one to eight weeks, reducing time costs and getting your operation to peak performance fast.",
  },
  {
    icon: Gauge,
    title: "Great Efficiency",
    description:
      "Intelligent routing delivers two to three times the throughput of manual sorting while freeing your team for higher-value work.",
  },
  {
    icon: ShieldCheck,
    title: "High Accuracy & Stability",
    description:
      "Sorting accuracy of 99.99% paired with rugged, reliable hardware keeps operations running smoothly around the clock.",
  },
  {
    icon: Cpu,
    title: "Intelligent Software",
    description:
      "A unified control system orchestrates the entire robot fleet, optimizing routes, balancing workloads, and integrating with your WMS.",
  },
  {
    icon: Repeat,
    title: "Fast ROI",
    description:
      "A short investment return period of one to two years and high investment flexibility make automation an easy decision.",
  },
]

const industries = [
  "E-commerce",
  "Third-Party Logistics",
  "Postal & Courier",
  "Pharmaceuticals",
  "Apparel & Footwear",
  "Cold-Chain",
  "Cosmetics",
  "Supermarket & Retail",
]

export default function PikPodsPage() {
  return (
    <>
      <JsonLd
        id="schema-product-pik-pods"
        data={productSchema({
          name: "PiK-PODS Goods-to-Person Picking & Sorting Robots",
          description:
            "PiK-PODS autonomous sorting and goods-to-person picking robots provide high-density tote handling and 3D vertical sortation, replacing fixed conveyor lines with a flexible, software-defined fleet.",
          path: "/pik-pods",
          image: "/images/pik-pods/fleet.jpg",
        })}
      />
      <JsonLd
        id="schema-breadcrumb-pik-pods"
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "PiK-Pods", path: "/pik-pods" },
        ])}
      />
      <Header />
      <main>
        {/* Top Slider */}
        <PikPodsSlider />

        {/* Intro */}
        <section className="py-12 sm:py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block text-accent font-semibold text-sm tracking-wide uppercase mb-3">
                Intelligent · Efficient · Flexible
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
                The Global Standard in Flexible Intelligent Sorting
              </h1>
              <p className="text-muted-foreground text-base sm:text-lg leading-relaxed text-pretty">
                PiK-Pods is a complete portfolio of autonomous mobile robots built to sort, store, and move goods with
                speed and precision. By replacing rigid, fixed-line equipment with an intelligent fleet of robots,
                PiK-Pods helps warehouses and distribution centers boost throughput, reclaim space, and adapt instantly
                to changing demand.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 sm:py-16 bg-section-dark text-section-dark-foreground">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="w-6 h-6 sm:w-7 sm:h-7 text-accent" />
                  </div>
                  <div className="text-3xl sm:text-4xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm sm:text-base text-white/70">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Video */}
        <section className="pt-12 sm:pt-16 md:pt-24 pb-4 sm:pb-6 md:pb-8">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-8 sm:mb-10">
                <span className="inline-block text-accent font-semibold text-sm tracking-wide uppercase mb-3">
                  AirRob in Action
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Intelligent Sorting, In Motion
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg">
                  High Speed Order Picking using AirRob Pik-Pods
                </p>
              </div>
              <div className="relative w-full overflow-hidden rounded-xl border border-border bg-muted shadow-lg aspect-video">
                <iframe
                  src="https://player.vimeo.com/video/1201230519?title=0&byline=0&portrait=0"
                  className="absolute inset-0 h-full w-full"
                  title="PiK-Pods intelligent sorting in motion"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </section>

        {/* Solutions */}
        <section id="solutions" className="py-12 sm:py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-10 sm:mb-14">
                <span className="inline-block text-accent font-semibold text-sm tracking-wide uppercase mb-3">
                  Solutions
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
                  One Platform, Every Sortation Challenge
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg">
                  From single-item picking to full-scale parcel sortation, PiK-Pods solutions work together to automate
                  the entire flow of goods through your facility.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
                {solutions.map((solution) => (
                  <Card key={solution.title} className="overflow-hidden bg-card border-border group">
                    <div className="h-52 sm:h-60 overflow-hidden bg-muted">
                      <img
                        src={solution.image || "/placeholder.svg"}
                        alt={solution.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-1">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                          <solution.icon className="w-5 h-5 text-primary" />
                        </div>
                        <CardTitle className="text-xl text-card-foreground">{solution.title}</CardTitle>
                      </div>
                      <CardDescription className="text-muted-foreground text-base leading-relaxed pt-2">
                        {solution.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Advantages */}
        <section className="py-12 sm:py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-10 sm:mb-14">
                <span className="inline-block text-accent font-semibold text-sm tracking-wide uppercase mb-3">
                  Why PiK-Pods
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Built to Scale, Engineered to Perform
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg">
                  Every PiK-Pods deployment is designed around flexibility, speed, and a fast return on investment.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                {advantages.map((adv) => (
                  <div key={adv.title} className="bg-card rounded-xl p-6 md:p-8 border border-border">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                      <adv.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-3">{adv.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{adv.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Industries */}
        <section className="py-12 sm:py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                <div>
                  <span className="inline-block text-accent font-semibold text-sm tracking-wide uppercase mb-3">
                    Applications
                  </span>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
                    Trusted Across Every Fast-Moving Industry
                  </h2>
                  <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-6">
                    PiK-Pods adapts to the unique throughput, accuracy, and handling requirements of a wide range of
                    sectors — wherever goods need to be sorted and moved quickly and reliably.
                  </p>
                  <Link href="/contact">
                    <Button size="lg" className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground">
                      Talk to an Expert
                      <ArrowRight className="h-5 w-5" />
                    </Button>
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {industries.map((industry) => (
                    <div
                      key={industry}
                      className="bg-card border border-border rounded-lg px-4 py-4 sm:py-5 text-center text-sm sm:text-base font-medium text-foreground"
                    >
                      {industry}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-24 bg-section-dark text-section-dark-foreground">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
                Ready to Automate Your Sortation?
              </h2>
              <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
                See how a flexible fleet of PiK-Pods robots can transform your throughput, accuracy, and storage density.
                Schedule a consultation to design a system around your operation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
                  <Link href="/contact">
                    Request a Demo
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 bg-transparent border-white text-white hover:bg-white/10"
                  asChild
                >
                  <Link href="/applications">View Applications</Link>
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
