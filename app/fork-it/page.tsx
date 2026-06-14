import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ForkItSlider } from "@/components/fork-it-slider"
import { TrakItFlow } from "@/components/trak-it-flow"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Forklift,
  ArrowUpFromLine,
  Truck,
  Boxes,
  BatteryCharging,
  Navigation,
  ShieldCheck,
  Clock,
  Gauge,
  Cpu,
  Recycle,
  TrendingUp,
  ArrowRight,
  Search,
  PencilRuler,
  Handshake,
  Rocket,
  Sparkles,
} from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "FORK-iT - Autonomous Forklifts & AGV Material Handling Robots",
  description:
    "FORK-iT delivers driverless forklift robots and automated guided vehicles: counterbalance AGVs, reach-truck stackers, tow tractors, and intelligent fleet software that automate pallet movement end to end.",
}

const stats = [
  { value: "70+ yrs", label: "Of lift-truck engineering heritage", icon: Forklift },
  { value: "24/7", label: "Continuous driverless operation", icon: Clock },
  { value: "±10mm", label: "Navigation & placement accuracy", icon: Navigation },
  { value: "100%", label: "Electric, zero-emission drivetrain", icon: BatteryCharging },
]

const solutions = [
  {
    icon: Forklift,
    title: "Counterbalance AGV Forklifts",
    description:
      "Driverless counterbalance trucks load, unload, and transport pallets across your facility — handling the same heavy lifting as a manned forklift without an operator on board.",
    image: "/images/fork-it/slide-counterbalance.png",
  },
  {
    icon: ArrowUpFromLine,
    title: "Reach & Stacker AGVs",
    description:
      "Tall-mast reach and stacker robots store and retrieve pallets in high-bay racking, maximizing vertical space while putting away loads with millimeter precision.",
    image: "/images/fork-it/slide-reach.png",
  },
  {
    icon: Truck,
    title: "Tow Tractors & Tuggers",
    description:
      "Autonomous tractors pull trains of loaded carts between workstations and docks, replacing repetitive manual trips with one tireless, high-capacity hauler.",
    image: "/images/fork-it/slide-tugger.png",
  },
  {
    icon: Boxes,
    title: "Intelligent Fleet & WMS Integration",
    description:
      "A central control system coordinates every robot, optimizes traffic and routing, and integrates with your WMS so material flow runs as one connected operation.",
    image: "/images/fork-it/slide-fleet.png",
  },
]

const advantages = [
  {
    icon: Navigation,
    title: "Smart Navigation",
    description:
      "Laser and vision-guided navigation lets FORK-iT robots map your facility and travel safely without wires, magnets, or fixed tracks.",
  },
  {
    icon: ShieldCheck,
    title: "Safety First",
    description:
      "360° obstacle detection, lidar scanning, and audible-visual alerts keep robots, people, and inventory protected at all times.",
  },
  {
    icon: BatteryCharging,
    title: "Lithium-Ion Power",
    description:
      "Energy-efficient lithium batteries with automatic opportunity charging keep the fleet running across multiple shifts with minimal downtime.",
  },
  {
    icon: Cpu,
    title: "Intelligent Software",
    description:
      "A unified fleet manager schedules jobs, balances workloads, and re-routes traffic in real time to keep throughput high.",
  },
  {
    icon: Recycle,
    title: "Labor Reallocation",
    description:
      "Automating repetitive transport frees your team to focus on higher-value work — and keeps people out of the most hazardous tasks.",
  },
  {
    icon: TrendingUp,
    title: "Fast Return on Investment",
    description:
      "Lower labor costs, fewer product-damage incidents, and round-the-clock uptime add up to a rapid, measurable payback.",
  },
]

const process = [
  {
    icon: Search,
    step: "01",
    title: "Demand Research",
    description: "We study your workflows, volumes, and layout to pinpoint exactly where automation delivers the most value.",
  },
  {
    icon: PencilRuler,
    step: "02",
    title: "Schematic Design",
    description: "Our engineers design a tailored solution — robot types, routes, charging, and software — modeled around your facility.",
  },
  {
    icon: Handshake,
    step: "03",
    title: "Reach Agreement",
    description: "We align on scope, timeline, and ROI, then finalize a clear implementation plan with no surprises.",
  },
  {
    icon: Rocket,
    step: "04",
    title: "Project Implementation",
    description: "We deploy, integrate, and commission the fleet, then support it with training and ongoing service.",
  },
]

const industries = [
  "Manufacturing",
  "Warehousing & 3PL",
  "Automotive",
  "Food & Beverage",
  "E-commerce",
  "Pharmaceuticals",
  "Paper & Printing",
  "Cold Storage",
]

export default function ForkItPage() {
  return (
    <>
      <Header />
      <main>
        {/* Top Slider */}
        <ForkItSlider />

        {/* Intro */}
        <section className="py-12 sm:py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block text-accent font-semibold text-sm tracking-wide uppercase mb-3">
                Driverless · Electric · Intelligent
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
                Take This Job and FORK-iT
              </h1>
              <p className="text-muted-foreground text-base sm:text-lg leading-relaxed text-pretty">
                FORK-iT is a complete line of autonomous forklifts and automated guided vehicles built on decades of
                lift-truck engineering. By turning proven forklift platforms into intelligent, driverless robots,
                FORK-iT automates the heavy, repetitive movement of pallets and materials — boosting throughput, cutting
                labor costs, and keeping your operation running safely around the clock.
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

        {/* TRAK-iT Orchestration */}
        <section id="trak-it" className="py-12 sm:py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="flex flex-col items-center text-center mb-10 sm:mb-14">
                <div className="mb-6 rounded-xl overflow-hidden border border-border shadow-sm">
                  <Image
                    src="/images/trak-it-logo.png"
                    alt="TRAK-iT Warehouse Control System logo"
                    width={440}
                    height={293}
                    className="h-48 w-auto"
                  />
                </div>
                <span className="inline-block text-accent font-semibold text-sm tracking-wide uppercase mb-3">
                  Powered by TRAK-iT
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                  The Intelligence That Connects Every Robot
                </h2>
                <p className="text-muted-foreground max-w-2xl text-base sm:text-lg leading-relaxed">
                  TRAK-iT is the AI-driven warehouse control system at the center of it all. It pulls orders straight
                  from your ERP or WMS, decides what moves where, and orchestrates FORK-iT, Pallet Shuttle, and PiK-Pods
                  as one coordinated fleet — so your entire operation runs as a single, intelligent system.
                </p>
              </div>

              <TrakItFlow />

              <div className="mt-8 sm:mt-10 flex items-center justify-center gap-3 rounded-full border border-accent/30 bg-accent/10 px-6 py-4 text-center">
                <Sparkles className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <p className="text-base sm:text-lg font-semibold text-foreground text-balance">
                  One intelligent system, from <span className="text-accent">Dock to Stock</span>.
                </p>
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
                  A Robot for Every Material-Handling Job
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg">
                  From heavy pallet handling to long-haul cart towing, FORK-iT vehicles work together to automate the
                  entire flow of materials through your facility.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
                {solutions.map((solution) => (
                  <Card key={solution.title} className="overflow-hidden bg-card border-border group">
                    <div className="h-52 sm:h-60 overflow-hidden bg-section-dark">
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
                  Why FORK-iT
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Engineered to Work, Built to Last
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg">
                  Every FORK-iT deployment is designed around safety, uptime, and a fast, measurable return on
                  investment.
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

        {/* Process */}
        <section className="py-12 sm:py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-10 sm:mb-14">
                <span className="inline-block text-accent font-semibold text-sm tracking-wide uppercase mb-3">
                  How We Work
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
                  From First Conversation to Live Fleet
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg">
                  A proven, collaborative process takes the guesswork out of automation and gets your robots working
                  fast.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                {process.map((item) => (
                  <div key={item.step} className="relative bg-card rounded-xl p-6 md:p-8 border border-border">
                    <span className="absolute top-6 right-6 text-3xl font-bold text-primary/10">{item.step}</span>
                    <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-6">
                      <item.icon className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Industries */}
        <section className="py-12 sm:py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                <div>
                  <span className="inline-block text-accent font-semibold text-sm tracking-wide uppercase mb-3">
                    Applications
                  </span>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
                    Put to Work Across Every Industry
                  </h2>
                  <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-6">
                    Wherever pallets and materials need to move reliably and safely, FORK-iT adapts to the throughput,
                    accuracy, and environment your operation demands.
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
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Ready to Automate Your Forklifts?</h2>
              <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
                See how a fleet of driverless FORK-iT robots can transform your throughput, safety, and labor costs.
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
