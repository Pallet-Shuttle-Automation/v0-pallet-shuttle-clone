import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  CheckCircle,
  Navigation,
  Eye,
  Truck,
  Cpu,
  Settings,
  Zap,
  Calendar,
  ArrowRight,
  PackageSearch,
  Warehouse,
  Workflow,
  Boxes,
  Search,
  PencilRuler,
  Handshake,
  Rocket,
} from "lucide-react"
import Link from "next/link"

const forkItArticles = [
  {
    title: "Take This Job and Fork-IT: Embracing Innovation in the Workplace",
    excerpt: "Pallet Shuttle's Fork-IT AMRs and Automated storage helps reduce hazardous forklift traffic...",
    slug: "take-this-job-and-fork-it-embracing-innovation",
    date: "Jan 15, 2024",
    image: "/images/news/fork-it-agv.png",
  },
  {
    title: "Reduce Redundant Forklift Costs with AMRs and AGVs",
    excerpt: "Warehouse automation is no longer a futuristic concept; it's a present-day necessity for businesses...",
    slug: "reduce-redundant-forklift-costs-with-amrs-and-agvs",
    date: "Jan 10, 2024",
    image: "/images/news/equipment-lineup.png",
  },
  {
    title: "Lowering Labor Costs with Vision Based AGVs",
    excerpt: "Efficiency and flexibility are crucial in today's fast-paced logistics and manufacturing sectors...",
    slug: "lowering-labor-costs-for-the-modern-warehouse-with-vision-based-agvs",
    date: "Dec 10, 2023",
    image: "/images/news/reach-truck-moveit.png",
  },
]

const agvSolutions = [
  {
    icon: PackageSearch,
    title: "Intelligent Rapid Sorting",
    description:
      "High-throughput automated sorting that routes goods to the right destination with speed and accuracy, removing bottlenecks from fast-moving operations.",
  },
  {
    icon: Warehouse,
    title: "Unmanned Warehouse",
    description:
      "Fully automated storage and retrieval that keeps product moving around the clock with minimal manual intervention and maximum density.",
  },
  {
    icon: Workflow,
    title: "Production Line Material Distribution",
    description:
      "Intelligent delivery of materials to production lines exactly when and where they are needed, keeping manufacturing flowing without idle time.",
  },
  {
    icon: Boxes,
    title: "Flexible Line Process Transfer",
    description:
      "Adaptive transfer between flexible process lines, letting your facility reconfigure workflows quickly as demand and product mix change.",
  },
]

const cooperationSteps = [
  {
    number: "01",
    icon: Search,
    title: "Demand Research",
    description:
      "We survey and analyze your operational requirements, processes, and modes, then exchange preliminary program concepts.",
  },
  {
    number: "02",
    icon: PencilRuler,
    title: "Schematic Design",
    description:
      "Detailed system design covering process, path, load calculation, site modification, cost, and project duration.",
  },
  {
    number: "03",
    icon: Handshake,
    title: "Reach Agreement",
    description:
      "Commercial proposal, sign-off on the technical approach, and contract execution so everyone is aligned before build.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Project Implementation",
    description:
      "Vehicle manufacturing, software development, site and network construction, intermodulation testing, training, and acceptance.",
  },
]

export const metadata = {
  title: "FORK-IT AGVs & AMRs - Autonomous Material Handling | Pallet Shuttle",
  description:
    "FORK-IT autonomous forklifts and AGVs for intelligent logistics. Backed by decades of lift-truck engineering, delivering dock-to-stock automation, vision navigation, and unmanned warehouse solutions.",
}

export default function ForkItPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          title="Take This Job and FORK-IT"
          subtitle="Intelligent Logistics, Autonomous Material Handling"
          description="FORK-IT autonomous forklifts and AGVs that move your operation from dock to stock"
          badge="FORK-IT Autonomous Solutions"
          ctaText="Request a Demo"
          backgroundImage="/images/agv-lineup.png"
          backgroundContain={false}
          backgroundScale={0.85}
        />

        {/* Overview Section */}
        <section className="py-12 sm:py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 sm:mb-6">
                    Built on Decades of Lift-Truck Engineering
                  </h2>
                  <p className="text-muted-foreground text-base sm:text-lg mb-4 sm:mb-6">
                    FORK-IT is engineered by a heritage of industrial material handling spanning more than six decades.
                    That depth of forklift and warehouse-equipment expertise is now applied to a full lineup of
                    autonomous vehicles built for modern, high-volume facilities.
                  </p>
                  <p className="text-muted-foreground text-base sm:text-lg mb-4 sm:mb-6">
                    With thousands of proven truck configurations behind it, FORK-IT brings intelligent logistics to the
                    factory and warehouse floor &mdash; automating dock-to-stock and goods-to-person workflows from end
                    to end.
                  </p>
                  <p className="text-muted-foreground text-base sm:text-lg">
                    Equipped with vision navigation, FORK-IT vehicles deliver precise mapping, seamless travel, and
                    reliable obstacle avoidance for safe operation in dynamic, ever-changing environments.
                  </p>
                </div>
                <div className="flex flex-col items-center">
                  <div className="mb-6">
                    <img
                      src="/images/move-it-4k.png"
                      alt="Move-iT 4K Autonomous Pallet Transport Vehicle"
                      className="w-full max-w-xl object-contain"
                    />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2 text-center">Move IT 4K</h3>
                  <p className="text-muted-foreground text-center">
                    Autonomous pallet transport vehicle designed for efficient material handling in warehouses and
                    manufacturing facilities.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* AGV Solutions Section */}
        <section className="py-12 sm:py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-8 sm:mb-12">
                <span className="inline-block text-accent font-semibold text-sm tracking-wide uppercase mb-3">
                  Intelligence Logistics
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3 sm:mb-4">
                  Solutions FORK-IT Can Offer
                </h2>
                <p className="text-muted-foreground max-w-3xl mx-auto text-sm sm:text-base px-2">
                  FORK-IT autonomous fleets adapt to the way your facility actually runs, from rapid sorting to fully
                  unmanned storage.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {agvSolutions.map((solution, index) => (
                  <div key={index} className="bg-card rounded-xl p-5 sm:p-6 border border-border">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 sm:mb-6">
                      <solution.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2">{solution.title}</h3>
                    <p className="text-muted-foreground text-sm">{solution.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Fork-IT Section */}
        <section className="py-12 sm:py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                <div className="flex flex-col items-center">
                  <div className="mb-6">
                    <img
                      src="/images/fork-it.png"
                      alt="Fork-IT Autonomous Counterbalance"
                      className="w-full max-w-xl object-contain"
                    />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2 text-center">FORK-IT</h3>
                  <p className="text-muted-foreground text-center">
                    Autonomous counterbalance with advanced sensor array and integrated display for dock-to-stock
                    processing.
                  </p>
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 sm:mb-6">
                    FORK-IT Autonomous Counterbalance
                  </h2>
                  <p className="text-muted-foreground text-base sm:text-lg mb-4 sm:mb-6">
                    The FORK-IT is our autonomous counterbalance designed for seamless dock-to-stock processing with 4D
                    Shuttle systems. Featuring an integrated display and advanced vision sensors, it delivers precise
                    pallet handling from receiving to storage.
                  </p>
                  <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                    <li className="flex gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>Dock-to-stock automation for efficient material flow</span>
                    </li>
                    <li className="flex gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>Integrated touchscreen display for real-time status</span>
                    </li>
                    <li className="flex gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>360-degree vision navigation system</span>
                    </li>
                    <li className="flex gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>Seamless integration with 4D Shuttle systems</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation Technologies */}
        <section className="py-12 sm:py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-center mb-3 sm:mb-4">
                Advanced Navigation Technologies
              </h2>
              <p className="text-muted-foreground text-center max-w-3xl mx-auto mb-8 sm:mb-12 text-sm sm:text-base px-2">
                FORK-IT vehicles use advanced navigation technologies for enhanced flexibility and adaptability to meet
                specific operational requirements.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                <div className="bg-card rounded-xl p-4 sm:p-6 border border-border text-center">
                  <div className="w-10 h-10 sm:w-14 sm:h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <Navigation className="w-5 h-5 sm:w-7 sm:h-7 text-primary" />
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-foreground mb-1 sm:mb-2">SLAM</h3>
                  <p className="text-muted-foreground text-xs sm:text-sm">
                    Simultaneous Localization and Mapping for real-time environment understanding
                  </p>
                </div>
                <div className="bg-card rounded-xl p-4 sm:p-6 border border-border text-center">
                  <div className="w-10 h-10 sm:w-14 sm:h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <Eye className="w-5 h-5 sm:w-7 sm:h-7 text-primary" />
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-foreground mb-1 sm:mb-2">LiDAR</h3>
                  <p className="text-muted-foreground text-xs sm:text-sm">
                    Laser-based detection for precise obstacle avoidance and navigation
                  </p>
                </div>
                <div className="bg-card rounded-xl p-4 sm:p-6 border border-border text-center">
                  <div className="w-10 h-10 sm:w-14 sm:h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <Cpu className="w-5 h-5 sm:w-7 sm:h-7 text-primary" />
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-foreground mb-1 sm:mb-2">QR Codes</h3>
                  <p className="text-muted-foreground text-xs sm:text-sm">
                    Floor-mounted markers for precise positioning and route guidance
                  </p>
                </div>
                <div className="bg-card rounded-xl p-4 sm:p-6 border border-border text-center">
                  <div className="w-10 h-10 sm:w-14 sm:h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <Zap className="w-5 h-5 sm:w-7 sm:h-7 text-primary" />
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-foreground mb-1 sm:mb-2">NFL</h3>
                  <p className="text-muted-foreground text-xs sm:text-sm">
                    Natural Feature Localization for infrastructure-free navigation
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section className="py-12 sm:py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-center mb-8 sm:mb-12">
                Key Features and Benefits
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                <div className="bg-card rounded-xl p-5 sm:p-6 md:p-8 border border-border">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <Settings className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Flexible Navigation Options</h3>
                  <p className="text-muted-foreground">
                    Configurable with SLAM, LiDAR, QR Code, or NFL technologies, allowing FORK-IT vehicles to adapt to
                    different operational needs and environments.
                  </p>
                </div>
                <div className="bg-card rounded-xl p-8 border border-border">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Multi-Pallet Compatibility</h3>
                  <p className="text-muted-foreground">
                    Works with both closed and open pallets, ensuring versatility for various pallet types in your
                    facility.
                  </p>
                </div>
                <div className="bg-card rounded-xl p-8 border border-border">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <Zap className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Advanced Performance</h3>
                  <p className="text-muted-foreground">
                    Capable of navigating complex environments, including slopes and obstacles, while performing
                    redundant transport tasks.
                  </p>
                </div>
                <div className="bg-card rounded-xl p-8 border border-border">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <Cpu className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Optimized Automation</h3>
                  <p className="text-muted-foreground">
                    Reduces manual handling, improves productivity, and enhances workflow efficiency, ideal for
                    labor-intensive processes.
                  </p>
                </div>
                <div className="bg-card rounded-xl p-8 border border-border">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <Navigation className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Integrated Systems</h3>
                  <p className="text-muted-foreground">
                    Seamlessly integrates with leading MES and WMS solutions, providing real-time data for better
                    decision-making.
                  </p>
                </div>
                <div className="bg-card rounded-xl p-8 border border-border">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <Truck className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Customizable Payload</h3>
                  <p className="text-muted-foreground">
                    Tailored to meet specific weight and size requirements, offering flexibility for diverse operational
                    demands.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cooperation Process */}
        <section className="py-12 sm:py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-8 sm:mb-12">
                <span className="inline-block text-accent font-semibold text-sm tracking-wide uppercase mb-3">
                  How We Work
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3 sm:mb-4">Cooperation Process</h2>
                <p className="text-muted-foreground max-w-3xl mx-auto text-sm sm:text-base px-2">
                  From first conversation to final acceptance, FORK-IT projects follow a clear, proven path.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {cooperationSteps.map((step, index) => (
                  <div key={index} className="relative bg-card rounded-xl p-5 sm:p-6 border border-border">
                    <span className="absolute top-4 right-5 text-4xl font-bold text-primary/10">{step.number}</span>
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 sm:mb-6">
                      <step.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                    <p className="text-muted-foreground text-sm">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Integration Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="bg-card rounded-xl p-8 border border-border">
                  <h3 className="text-2xl font-bold text-foreground mb-4">System Integration</h3>
                  <p className="text-muted-foreground mb-6">
                    FORK-IT extends beyond hardware. The platform integrates seamlessly with systems like MES and WMS to
                    optimize material flow, reduce downtime, and deliver real-time data for better decision-making across
                    logistics operations.
                  </p>
                  <div className="flex gap-8 items-center">
                    <ul className="space-y-3 flex-1">
                      <li className="flex gap-3 text-muted-foreground">
                        <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                        <span>MES Integration</span>
                      </li>
                      <li className="flex gap-3 text-muted-foreground">
                        <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                        <span>WMS Integration</span>
                      </li>
                      <li className="flex gap-3 text-muted-foreground">
                        <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                        <span>ERP Connectivity</span>
                      </li>
                      <li className="flex gap-3 text-muted-foreground">
                        <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                        <span>Real-time Analytics</span>
                      </li>
                    </ul>
                    <Link href="/trak-it" className="flex-shrink-0 hover:opacity-80 transition-opacity">
                      <img
                        src="/images/trak-it-logo.png"
                        alt="TRAK-IT Warehouse Control System"
                        className="w-48 h-auto object-contain"
                      />
                    </Link>
                  </div>
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-foreground mb-6">Reliability, Sustainability, Excellence</h2>
                  <p className="text-muted-foreground text-lg mb-6">
                    With a focus on reliability, sustainability, and operational excellence, FORK-IT empowers businesses
                    to reach new levels of efficiency and productivity.
                  </p>
                  <p className="text-muted-foreground text-lg mb-8">
                    Free your team for higher-value work while FORK-IT handles redundant transport tasks safely and
                    efficiently.
                  </p>
                  <Link href="/contact">
                    <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                      Schedule a Consultation
                    </Button>
                  </Link>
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
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Related Articles</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                  Explore insights on FORK-IT AGVs, AMRs, and autonomous material handling solutions.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {forkItArticles.map((article, index) => (
                  <Card
                    key={index}
                    className="group hover:shadow-lg transition-shadow bg-card border-border overflow-hidden"
                  >
                    <Link href={`/news/${article.slug}`} className="block h-40 bg-muted relative overflow-hidden">
                      <img
                        src={article.image || "/placeholder.svg"}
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
