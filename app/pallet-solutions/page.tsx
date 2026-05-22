import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroPalletSlider } from "@/components/hero-pallet-slider"
import { PalletSlider } from "@/components/pallet-slider"
import { Button } from "@/components/ui/button"
import { 
  CheckCircle, 
  Cpu, 
  Eye, 
  Lightbulb, 
  ArrowRight,
  BarChart3,
  Zap,
  Network,
  XCircle,
  Users,
  Wrench,
  Clock,
  AlertTriangle,
  TrendingUp,
  Shield,
  ShoppingCart,
  Calendar,
  CalendarRange,
  RefreshCw,
  DollarSign,
  MapPin
} from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "CHEP Pallet Replacement | Plastic Pallet Solutions & Alternative",
  description: "Looking for a CHEP pallet replacement? Our plastic pallets offer longer service life, automation compatibility, and eliminate repair dependency. Compare CHEP vs plastic pallets today.",
  keywords: "CHEP pallet replacement, CHEP alternative, plastic pallet solutions, CHEP pallet problems, wood pallet replacement, pooled pallet alternative, plastic vs CHEP pallets, automation compatible pallets, pallet rental alternative",
}

const smartPalletFeatures = [
  {
    icon: Cpu,
    title: "Sensor Integration",
    description: "Embedded sensors track location, temperature, humidity, and shock events throughout the supply chain."
  },
  {
    icon: Eye,
    title: "Real-Time Visibility",
    description: "Monitor pallet and product location in real-time across warehouses, trucks, and distribution centers."
  },
  {
    icon: Network,
    title: "Data Platform Connectivity",
    description: "Seamless integration with WMS, ERP, and analytics platforms for comprehensive operational insights."
  },
  {
    icon: BarChart3,
    title: "Utilization Tracking",
    description: "Understand how your pallets are being used, identify bottlenecks, and optimize asset allocation."
  }
]

const chepComparison = [
  {
    category: "Service Life",
    chep: "Requires frequent repair cycles",
    plastic: "10+ years with minimal maintenance",
    plasticBetter: true
  },
  {
    category: "Repair Dependency",
    chep: "Dependent on repair depot availability and labor",
    plastic: "No repairs needed - consistent performance",
    plasticBetter: true
  },
  {
    category: "Automation Compatibility",
    chep: "Variable dimensions cause rejects",
    plastic: "+/- 2mm tolerance for ASRS systems",
    plasticBetter: true
  },
  {
    category: "Weight Consistency",
    chep: "Varies with moisture and repairs",
    plastic: "99.5% weight consistency",
    plasticBetter: true
  },
  {
    category: "Hygiene & Contamination",
    chep: "Absorbs moisture, bacteria, and odors",
    plastic: "Non-porous, easy to sanitize",
    plasticBetter: true
  },
  {
    category: "Supply Chain Visibility",
    chep: "Limited tracking capabilities",
    plastic: "Full IoT sensor integration available",
    plasticBetter: true
  },
  {
    category: "Environmental Impact",
    chep: "Wood treatment chemicals, disposal issues",
    plastic: "100% recyclable, longer lifecycle",
    plasticBetter: true
  },
  {
    category: "Labor Requirements",
    chep: "High labor for inspection and sorting",
    plastic: "Minimal handling and no sorting needed",
    plasticBetter: true
  }
]

export default function PalletLeasingPage() {
  return (
    <>
      <Header />
      <main>
        <HeroPalletSlider
          title="Pallet Solutions"
          subtitle="Smart Plastic Pallets for Modern Supply Chains"
          description="Transform your logistics with durable plastic pallets and smart digital infrastructure for complete supply chain visibility."
          badge="Pallet Solutions"
          ctaText="Get Started"
          ctaHref="/contact"
        />

        {/* Pallet Types Slider Section */}
        <section className="py-12 sm:py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-10 sm:mb-14">
                <span className="inline-block text-accent font-semibold text-sm tracking-wide uppercase mb-3">
                  Our Products
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                  Plastic and Custom Steel Pallets
                </h2>
                <p className="text-muted-foreground max-w-3xl mx-auto text-base sm:text-lg">
                  Explore our range of plastic pallets and containers designed for durability, 
                  automation compatibility, and supply chain efficiency.
                </p>
              </div>
              
              <PalletSlider />
            </div>
          </div>
        </section>

        {/* Automation & Distribution Centers Section */}
        <section className="py-12 sm:py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                <div>
                  <span className="inline-block text-accent font-semibold text-sm tracking-wide uppercase mb-3">
                    Automation Ready
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 sm:mb-6">
                    Built for Modern Distribution Centers
                  </h2>
                  <p className="text-muted-foreground text-base sm:text-lg mb-4 sm:mb-6">
                    Distribution Centers accelerating into automation are driving lower tolerances 
                    and increased rejects. Only plastic pallets can achieve the precision and 
                    consistency these advanced systems demand.
                  </p>
                  <ul className="space-y-3 mb-6 sm:mb-8">
                    <li className="flex gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span>Precise dimensions for automated handling systems</span>
                    </li>
                    <li className="flex gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span>Consistent weight for conveyor and ASRS compatibility</span>
                    </li>
                    <li className="flex gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span>Reduced reject rates in automated sortation</span>
                    </li>
                    <li className="flex gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span>Lower maintenance on material handling equipment</span>
                    </li>
                  </ul>
                  <Link href="/contact">
                    <Button className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground">
                      Learn More
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
                <div className="bg-card rounded-xl p-6 sm:p-8 border border-border">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center">
                      <Zap className="w-7 h-7 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">Automation Compatibility</h3>
                      <p className="text-muted-foreground text-sm">Engineered for precision systems</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <span className="text-foreground font-medium">Dimensional Tolerance</span>
                      <span className="text-accent font-bold">+/- 2mm</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <span className="text-foreground font-medium">Weight Consistency</span>
                      <span className="text-accent font-bold">99.5%</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <span className="text-foreground font-medium">ASRS Compatibility</span>
                      <span className="text-accent font-bold">Full</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <span className="text-foreground font-medium">Reject Rate Reduction</span>
                      <span className="text-accent font-bold">Up to 85%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Labor Shortage Impact Section */}
        <section className="py-12 sm:py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                <div>
                  <span className="inline-block text-accent font-semibold text-sm tracking-wide uppercase mb-3">
                    Industry Challenge
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 sm:mb-6">
                    Labor Shortages Are Impacting Wood Pallet Repair Operations
                  </h2>
                  <p className="text-muted-foreground text-base sm:text-lg mb-4 sm:mb-6">
                    The pallet repair industry is facing a critical labor shortage that directly affects 
                    CHEP and other wood pallet pooling programs. Repair depots are struggling to maintain 
                    the workforce needed to inspect, sort, and repair damaged pallets at the volume required.
                  </p>
                  <p className="text-muted-foreground text-base sm:text-lg mb-6">
                    This labor dependency creates supply chain vulnerabilities: longer repair cycles, 
                    inconsistent quality, and unpredictable pallet availability. Companies relying on 
                    repaired wood pallets face increasing risk of automation rejects and operational disruptions.
                  </p>
                  <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-5 mb-6">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-6 h-6 text-destructive flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">Supply Chain Risk</h4>
                        <p className="text-muted-foreground text-sm">
                          Dependence on labor-intensive pallet repair creates vulnerabilities that 
                          plastic pallets eliminate entirely.
                        </p>
                      </div>
                    </div>
                  </div>
                  <Link href="/news/labor-shortages-wood-pallet-repair">
                    <Button className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground">
                      Read News Article
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
                <div className="space-y-4">
                  <div className="bg-card rounded-xl p-6 border border-border">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center">
                        <Users className="w-6 h-6 text-destructive" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">Labor Shortage</h3>
                        <p className="text-muted-foreground text-sm">Repair depot staffing crisis</p>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      Pallet repair facilities face 30-40% workforce shortages, leading to backlogs 
                      and delayed turnaround times for pooled pallet programs.
                    </p>
                  </div>
                  <div className="bg-card rounded-xl p-6 border border-border">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center">
                        <Wrench className="w-6 h-6 text-destructive" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">Repair Quality Issues</h3>
                        <p className="text-muted-foreground text-sm">Inconsistent standards</p>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      Rushed repairs and undertrained workers result in pallets that fail to meet 
                      automation tolerances, increasing reject rates.
                    </p>
                  </div>
                  <div className="bg-card rounded-xl p-6 border border-border">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center">
                        <Clock className="w-6 h-6 text-destructive" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">Extended Cycle Times</h3>
                        <p className="text-muted-foreground text-sm">Longer wait periods</p>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      Pallet repair cycles that once took days now take weeks, creating inventory 
                      shortages and forcing companies to purchase additional pallets.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CHEP vs Plastic Comparison Section */}
        <section className="py-12 sm:py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-10 sm:mb-14">
                <span className="inline-block text-accent font-semibold text-sm tracking-wide uppercase mb-3">
                  CHEP Pallet Replacement
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                  CHEP Style vs Plastic Pallets Comparison
                </h2>
                <p className="text-muted-foreground max-w-3xl mx-auto text-base sm:text-lg">
                  See why companies are switching from CHEP pooled pallets to owned plastic pallet programs 
                  for better performance, reliability, and total cost of ownership.
                </p>
              </div>

              {/* Comparison Table */}
              <div className="bg-card rounded-2xl border border-border overflow-hidden mb-12">
                <div className="grid grid-cols-3 bg-foreground text-background">
                  <div className="p-4 sm:p-6 font-semibold text-sm sm:text-base">Category</div>
                  <div className="p-4 sm:p-6 font-semibold text-sm sm:text-base border-l border-background/20">CHEP Style Wood Pallets</div>
                  <div className="p-4 sm:p-6 font-semibold text-sm sm:text-base border-l border-background/20 bg-accent text-accent-foreground">Plastic Pallets</div>
                </div>
                {chepComparison.map((row, index) => (
                  <div 
                    key={index} 
                    className={`grid grid-cols-3 ${index % 2 === 0 ? 'bg-card' : 'bg-muted/30'}`}
                  >
                    <div className="p-4 sm:p-6 font-medium text-foreground text-sm sm:text-base">
                      {row.category}
                    </div>
                    <div className="p-4 sm:p-6 border-l border-border text-sm sm:text-base">
                      <div className="flex items-start gap-2">
                        <XCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{row.chep}</span>
                      </div>
                    </div>
                    <div className="p-4 sm:p-6 border-l border-border bg-accent/5 text-sm sm:text-base">
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-foreground font-medium">{row.plastic}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Smart Pallets Section */}
        <section className="py-12 sm:py-16 md:py-24 bg-gradient-to-br from-primary/5 via-accent/5 to-primary/10">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-10 sm:mb-14">
                <span className="inline-block text-accent font-semibold text-sm tracking-wide uppercase mb-3">
                  Digital Infrastructure
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                  Smart Pallets: Beyond Physical Assets
                </h2>
                <p className="text-muted-foreground max-w-3xl mx-auto text-base sm:text-lg">
                  Smart plastic pallets are no longer just physical assets moving goods from A to B. 
                  They have become digital infrastructure, transforming everyday logistics assets into 
                  sources of insight.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-10 sm:mb-14">
                {smartPalletFeatures.map((feature, index) => (
                  <div 
                    key={index}
                    className="flex gap-5 p-5 sm:p-6 bg-card rounded-xl border border-border hover-lift"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground text-sm sm:text-base">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-section-dark text-section-dark-foreground rounded-2xl p-6 sm:p-8 md:p-12">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold mb-4">
                      Connect Your Supply Chain
                    </h3>
                    <p className="text-section-dark-foreground/80 mb-6">
                      By connecting pallets, crates, and roll cages to sensors and data platforms, 
                      businesses can track utilization, reduce losses, and gain real-time visibility 
                      across the entire supply chain.
                    </p>
                    <p className="text-section-dark-foreground/80">
                      This shift transforms everyday logistics assets into sources of insight, 
                      enabling smarter decision-making, greater predictability, and operational resilience.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 bg-white/10 rounded-lg">
                      <Eye className="w-8 h-8 text-accent flex-shrink-0" />
                      <div>
                        <span className="font-semibold block">Real-Time Visibility</span>
                        <span className="text-section-dark-foreground/70 text-sm">Track assets across the entire supply chain</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-white/10 rounded-lg">
                      <TrendingUp className="w-8 h-8 text-accent flex-shrink-0" />
                      <div>
                        <span className="font-semibold block">Smarter Decisions</span>
                        <span className="text-section-dark-foreground/70 text-sm">Data-driven insights for optimization</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-white/10 rounded-lg">
                      <Shield className="w-8 h-8 text-accent flex-shrink-0" />
                      <div>
                        <span className="font-semibold block">Operational Resilience</span>
                        <span className="text-section-dark-foreground/70 text-sm">Greater predictability and control</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Fixed Pricing Advantage Section */}
        <section className="py-12 sm:py-16 md:py-24 bg-gradient-to-br from-accent/10 via-primary/5 to-accent/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(245,158,11,0.1),transparent_50%)]" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-10 sm:mb-14">
                <span className="inline-block text-accent font-semibold text-sm tracking-wide uppercase mb-3">
                  Predictable Costs
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                  Fixed Pricing vs. Hidden Costs
                </h2>
                <p className="text-muted-foreground max-w-3xl mx-auto text-base sm:text-lg">
                  Stop the unpredictable expense cycle. Know exactly what you&apos;re paying every month.
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-8 mb-12">
                {/* Plastic Pallets - The Winner */}
                <div className="bg-card rounded-2xl border-2 border-accent shadow-xl overflow-hidden relative">
                  <div className="absolute top-4 right-4 bg-accent text-accent-foreground text-sm font-bold px-4 py-1.5 rounded-full">
                    Recommended
                  </div>
                  <div className="bg-accent/10 p-6 sm:p-8">
                    <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Plastic Pallets</h3>
                    <p className="text-accent font-semibold text-lg">100% Fixed Monthly Cost</p>
                  </div>
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center gap-4 mb-6 p-4 bg-accent/5 rounded-xl border border-accent/20">
                      <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <DollarSign className="w-8 h-8 text-accent" />
                      </div>
                      <div>
                        <p className="text-3xl font-bold text-foreground">$X.XX</p>
                        <p className="text-muted-foreground">per pallet/month - locked in</p>
                      </div>
                    </div>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-3">
                        <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                        <div>
                          <span className="font-semibold text-foreground">No Repair Costs Ever</span>
                          <p className="text-sm text-muted-foreground">Plastic pallets don&apos;t break down like wood - no surprise repair fees</p>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                        <div>
                          <span className="font-semibold text-foreground">No Loss Penalties</span>
                          <p className="text-sm text-muted-foreground">Built-in tracking means you always know where your pallets are</p>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                        <div>
                          <span className="font-semibold text-foreground">Full Asset Visibility</span>
                          <p className="text-sm text-muted-foreground">Smart sensors track location, condition, and usage in real-time</p>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                        <div>
                          <span className="font-semibold text-foreground">Budget With Confidence</span>
                          <p className="text-sm text-muted-foreground">Lock in your monthly cost for the entire contract term</p>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Wood Pallet Leasing - The Problem */}
                <div className="bg-card rounded-2xl border border-destructive/30 shadow-lg overflow-hidden relative">
                  <div className="absolute top-4 right-4 bg-destructive/10 text-destructive text-sm font-bold px-4 py-1.5 rounded-full">
                    Hidden Costs
                  </div>
                  <div className="bg-destructive/5 p-6 sm:p-8">
                    <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Wood Pallet Leasing</h3>
                    <p className="text-destructive font-semibold text-lg">Unpredictable Total Cost</p>
                  </div>
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center gap-4 mb-6 p-4 bg-destructive/5 rounded-xl border border-destructive/20">
                      <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <AlertTriangle className="w-8 h-8 text-destructive" />
                      </div>
                      <div>
                        <p className="text-3xl font-bold text-foreground">$??? </p>
                        <p className="text-muted-foreground">base rate + unknown fees</p>
                      </div>
                    </div>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-3">
                        <XCircle className="w-6 h-6 text-destructive flex-shrink-0" />
                        <div>
                          <span className="font-semibold text-foreground">Repair Cost Surprises</span>
                          <p className="text-sm text-muted-foreground">Charged for damage, broken boards, and normal wear and tear</p>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <XCircle className="w-6 h-6 text-destructive flex-shrink-0" />
                        <div>
                          <span className="font-semibold text-foreground">Lost Pallet Penalties</span>
                          <p className="text-sm text-muted-foreground">$25-40+ per pallet for units that go missing in your supply chain</p>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <XCircle className="w-6 h-6 text-destructive flex-shrink-0" />
                        <div>
                          <span className="font-semibold text-foreground">No Visibility</span>
                          <p className="text-sm text-muted-foreground">Pallets disappear into your supply chain with no way to track them</p>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <XCircle className="w-6 h-6 text-destructive flex-shrink-0" />
                        <div>
                          <span className="font-semibold text-foreground">Budget Uncertainty</span>
                          <p className="text-sm text-muted-foreground">Monthly invoices vary wildly based on damage assessments and losses</p>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Big CTA */}
              <div className="text-center bg-foreground rounded-2xl p-8 sm:p-12">
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                  Ready to Lock In Your Pallet Costs?
                </h3>
                <p className="text-white/80 max-w-2xl mx-auto mb-8 text-lg">
                  Get a custom quote with fixed monthly pricing. No hidden fees. No surprise charges. 
                  Full trackability included.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/contact">
                    <Button size="lg" className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-4">
                      Get Fixed Pricing Quote
                      <ArrowRight className="h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="/pallet-tracking">
                    <Button size="lg" variant="outline" className="gap-2 border-white text-white hover:bg-white/10 text-lg px-8 py-4">
                      Learn About Tracking
                      <MapPin className="h-5 w-5" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Purchase Options Section */}
        <section id="flexible-acquisition" className="py-12 sm:py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-10 sm:mb-14">
                <span className="inline-block text-accent font-semibold text-sm tracking-wide uppercase mb-3">
                  Flexible Acquisition
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                  Choose Your Pallet Program
                </h2>
                <p className="text-muted-foreground max-w-3xl mx-auto text-base sm:text-lg">
                  We offer flexible acquisition options to match your business needs, cash flow requirements, 
                  and operational goals. From outright purchase to short-term rentals, find the right fit for your supply chain.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Purchase Option */}
                <div className="bg-card rounded-xl border border-border overflow-hidden hover-lift">
                  <div className="bg-primary/10 p-6">
                    <div className="w-14 h-14 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                      <ShoppingCart className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">Purchase</h3>
                    <p className="text-muted-foreground text-sm mt-1">Outright Ownership</p>
                  </div>
                  <div className="p-6">
                    <ul className="space-y-3 mb-6">
                      <li className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        <span>Full asset ownership</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        <span>No recurring fees</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        <span>Depreciation benefits</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        <span>Best for long-term use</span>
                      </li>
                    </ul>
                    <Link href="/contact">
                      <Button variant="outline" className="w-full gap-2">
                        Get Quote
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Leasing Option */}
                <div className="bg-card rounded-xl border-2 border-accent overflow-hidden hover-lift relative">
                  <div className="absolute top-0 right-0 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-bl-lg">
                    Popular
                  </div>
                  <div className="bg-accent/10 p-6">
                    <div className="w-14 h-14 bg-accent/20 rounded-full flex items-center justify-center mb-4">
                      <Calendar className="w-7 h-7 text-accent" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">Leasing</h3>
                    <p className="text-muted-foreground text-sm mt-1">Long-Term Agreement</p>
                  </div>
                  <div className="p-6">
                    <ul className="space-y-3 mb-6">
                      <li className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        <span>Preserve capital</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        <span>Fixed monthly payments</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        <span>Maintenance included</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        <span>Upgrade flexibility</span>
                      </li>
                    </ul>
                    <Link href="/contact">
                      <Button className="w-full gap-2 bg-accent hover:bg-accent/90 text-accent-foreground">
                        Get Quote
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Short/Long Term Rental Option */}
                <div className="bg-card rounded-xl border border-border overflow-hidden hover-lift">
                  <div className="bg-primary/10 p-6">
                    <div className="w-14 h-14 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                      <CalendarRange className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">Rental</h3>
                    <p className="text-muted-foreground text-sm mt-1">Short or Long Term</p>
                  </div>
                  <div className="p-6">
                    <ul className="space-y-3 mb-6">
                      <li className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        <span>Flexible duration</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        <span>Scale up or down</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        <span>Seasonal demand support</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        <span>No long-term commitment</span>
                      </li>
                    </ul>
                    <Link href="/contact">
                      <Button variant="outline" className="w-full gap-2">
                        Get Quote
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Rent to Own Option */}
                <div className="bg-card rounded-xl border border-border overflow-hidden hover-lift">
                  <div className="bg-primary/10 p-6">
                    <div className="w-14 h-14 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                      <RefreshCw className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">Rent to Own</h3>
                    <p className="text-muted-foreground text-sm mt-1">Path to Ownership</p>
                  </div>
                  <div className="p-6">
                    <ul className="space-y-3 mb-6">
                      <li className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        <span>Low initial investment</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        <span>Build equity over time</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        <span>Try before you buy</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        <span>Flexible buyout options</span>
                      </li>
                    </ul>
                    <Link href="/contact">
                      <Button variant="outline" className="w-full gap-2">
                        Get Quote
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>

              <div className="mt-10 text-center">
                <p className="text-muted-foreground text-sm sm:text-base mb-4">
                  Not sure which option is right for you? Our team can help you evaluate the best program for your needs.
                </p>
                <Link href="/contact">
                  <Button variant="link" className="gap-2 text-accent">
                    Talk to a Specialist
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Innovation Message Section */}
        <section className="py-12 sm:py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Lightbulb className="w-8 h-8 text-accent" />
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
                Innovation Starts with What You Have
              </h2>
              <p className="text-muted-foreground text-base sm:text-lg md:text-xl mb-8 max-w-3xl mx-auto leading-relaxed">
                Innovation does not always start with new technology. Sometimes it begins by looking 
                at what is already in your operations and unlocking its hidden potential. Plastic pallet 
                leasing lets you transform existing assets into smart, connected infrastructure.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <Button size="lg" className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground w-full sm:w-auto">
                    Start Your Leasing Program
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/applications">
                  <Button size="lg" variant="outline" className="gap-2 w-full sm:w-auto">
                    View Applications
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 sm:py-16 md:py-24 section-gradient-dark text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-balance">
                Ready to Transform Your Pallet Strategy?
              </h2>
              <p className="text-white/80 text-base sm:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto">
                Contact us to learn how plastic pallet leasing can reduce costs, improve 
                automation compatibility, and provide real-time visibility across your supply chain.
              </p>
              <Link href="/contact">
                <Button size="lg" className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground hover-lift">
                  Schedule a Consultation
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
