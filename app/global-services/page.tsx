import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Globe, Wrench, Code, Headphones, CheckCircle, ArrowRight, Calendar, MapPin, Building2, Users, Settings, Package, Cog, Boxes } from "lucide-react"
import Link from "next/link"

const regions = [
  "USA",
  "Canada",
  "Mexico",
  "China",
  "Taiwan",
  "South Korea",
  "Singapore",
  "Malaysia",
  "Vietnam"
]

const services = [
  {
    icon: Package,
    title: "Racking Systems",
    description: "High-density pallet racking designed for shuttle compatibility. Custom engineered for your specific load requirements and facility dimensions."
  },
  {
    icon: Code,
    title: "Software Integration",
    description: "TRAK-IT WMS/WCS integration services. Seamless connectivity with your existing shuttle hardware and ERP systems."
  },
  {
    icon: Wrench,
    title: "Installation Services",
    description: "Professional installation teams with experience in shuttle system deployments. On-site project management and commissioning."
  },
  {
    icon: Headphones,
    title: "Service & Support",
    description: "24/7 remote support, preventive maintenance programs, and rapid response service for ongoing operational excellence."
  }
]

const globalArticles = [
  {
    title: "Future Automation for Smarter Warehousing",
    excerpt: "Warehouse automation and high-density storage solutions powered by AGVs are transforming logistics...",
    slug: "future-automation-for-smarter-warehousing",
    date: "Dec 5, 2023",
    image: "/images/news/automated-warehouse-floor.png"
  },
  {
    title: "How To Choose The Right Automated Storage System",
    excerpt: "Struggling with limited storage space or ineffective warehouse management? Investing in an automated storage system...",
    slug: "how-to-choose-the-right-automated-storage-system",
    date: "Nov 5, 2023",
    image: "/images/news/robotic-warehouse.png"
  },
  {
    title: "Enhancing E-Commerce Fulfillment using ASRS Automated Solutions",
    excerpt: "E-commerce has become one of the fastest-growing sectors in global trade, and with that growth comes increasing fulfillment challenges...",
    slug: "enhancing-e-commerce-fulfillment-using-asrs-automated-solutions",
    date: "Dec 20, 2023",
    image: "/images/news/automation-showcase.png"
  }
]

export const metadata = {
  title: "Global Sourcing and Services | Pallet Shuttle Automation",
  description: "Racking, software integration, installation and service support for global shuttle companies. Serving USA, Canada, Mexico, Taiwan, China, South Korea, Singapore, Malaysia and Vietnam.",
}

export default function GlobalServicesPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          title="Global Sourcing and Services"
          subtitle="Racking, Software, Installation & Support"
          description="Partner with Pallet Shuttle Automation for comprehensive support services. We help global shuttle companies deliver complete solutions to their customers."
          badge="Asia Pacific Services"
          backgroundImage="/images/global-services-bg.jpg"
          ctaText="Join Our International Affiliate Program"
          ctaHref="/affiliates"
        />

        {/* Overview Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl font-bold text-foreground mb-6">Global Partnerships</h2>
                  <p className="text-muted-foreground text-lg mb-6">
                    Global shuttle manufacturers often need local support for racking systems, software integration, and on-site services. Pallet Shuttle Automation provides the expertise and infrastructure to help you deliver complete turnkey solutions.
                  </p>
                  <p className="text-muted-foreground text-lg mb-6">
                    Whether you&apos;re a shuttle manufacturer in Asia looking to serve North American customers, or a local dealer seeking a reliable automation partner, we offer the capabilities you need.
                  </p>
                  <ul className="space-y-4">
                    <li className="flex gap-3">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                      <span className="text-foreground">US and Asian based racking manufacturing and supply</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                      <span className="text-foreground">TRAK-IT WMS/WCS software platform</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                      <span className="text-foreground">Professional installation teams</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                      <span className="text-foreground">24/7 service and support</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-primary text-primary-foreground rounded-xl p-8">
                  <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-6">
                    <Globe className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Why Partner With Us?</h3>
                  <p className="text-primary-foreground/80 mb-6">
                    With over 30 years of warehouse automation experience, we provide turnkey design, facility planning, US and Asian based installation and follow up service support.
                    <br /><br />
                    Our local expertise helps global companies succeed in international markets.
                  </p>
                  <Link href="/contact">
                    <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                      Discuss Partnership
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-4">Our Services</h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  Comprehensive support services for shuttle manufacturers, dealers, and end users.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                {services.map((service, index) => (
                  <div key={index} className="bg-card rounded-xl p-8 border border-border">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <service.icon className="w-7 h-7 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
                        <p className="text-muted-foreground">{service.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* For Shuttle Manufacturers Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12">
                <div className="bg-card rounded-xl p-8 border border-border">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <Building2 className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">For Shuttle Manufacturers</h3>
                  <p className="text-muted-foreground mb-6">
                    Partner with us to offer your customers a complete solution. We provide the racking, software integration, and local support your shuttle systems need.
                  </p>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-center gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>Racking engineered for your shuttle specifications</span>
                    </li>
                    <li className="flex items-center gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>TRAK-IT software integration with your hardware</span>
                    </li>
                    <li className="flex items-center gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>US-based installation and commissioning</span>
                    </li>
                    <li className="flex items-center gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>Ongoing service and maintenance support</span>
                    </li>
                  </ul>
                  <Link href="/contact">
                    <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                      Partner With Us
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>

                <div className="bg-card rounded-xl p-8 border border-border">
                  <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mb-6">
                    <Users className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">For End Users & Dealers</h3>
                  <p className="text-muted-foreground mb-6">
                    Looking for local support for your shuttle system? We provide service, maintenance, and software support for operations across the Americas.
                  </p>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-center gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>24/7 remote and on-site support</span>
                    </li>
                    <li className="flex items-center gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>Preventive maintenance programs</span>
                    </li>
                    <li className="flex items-center gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>Spare parts inventory and fast shipping</span>
                    </li>
                    <li className="flex items-center gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>Software upgrades and optimization</span>
                    </li>
                  </ul>
                  <Link href="/contact">
                    <Button variant="outline">
                      Get Support
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* International Material Handling Section */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-4">International Material Handling Sourcing</h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  Your global partner for equipment, raw materials, hardware, and custom fabrication solutions.
                </p>
              </div>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="bg-card rounded-xl p-6 border border-border text-center">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Boxes className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Equipment</h3>
                  <p className="text-muted-foreground text-sm">
                    Shuttle systems, conveyors, lifts, and automation equipment sourced globally.
                  </p>
                </div>
                <div className="bg-card rounded-xl p-6 border border-border text-center">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Package className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Raw Materials</h3>
                  <p className="text-muted-foreground text-sm">
                    Steel, aluminum, and specialty materials for racking and structural components.
                  </p>
                </div>
                <div className="bg-card rounded-xl p-6 border border-border text-center">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Cog className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Hardware</h3>
                  <p className="text-muted-foreground text-sm">
                    Motors, sensors, controllers, and electrical components for automation systems.
                  </p>
                </div>
                <div className="bg-card rounded-xl p-6 border border-border text-center">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Wrench className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Custom Fabrication</h3>
                  <p className="text-muted-foreground text-sm">
                    Specialized manufacturing for unique project requirements and specifications.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Regions Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">Serving South East Asia and North America</h2>
                <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
                  We partner with shuttle companies and dealers across South East Asia and North America to provide comprehensive support for warehouse automation projects.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-4">
                {regions.map((region, index) => (
                  <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg px-5 py-3 border border-white/20">
                    <span className="font-semibold">{region}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Integration Process */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-4">How We Work Together</h2>
                <p className="text-muted-foreground text-lg">
                  A streamlined process to integrate our services with your shuttle solutions.
                </p>
              </div>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Initial Consultation</h3>
                    <p className="text-muted-foreground">
                      We discuss your shuttle specifications, project requirements, and support needs. Our team evaluates compatibility and develops a tailored solution.
                    </p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Technical Integration</h3>
                    <p className="text-muted-foreground">
                      Our engineering team works with your technical staff to ensure seamless integration between your shuttle hardware and our racking and software systems.
                    </p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
                    3
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Project Deployment</h3>
                    <p className="text-muted-foreground">
                      We handle US-based installation, commissioning, and customer training. Your team can focus on the shuttle technology while we manage local logistics.
                    </p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
                    4
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Ongoing Support</h3>
                    <p className="text-muted-foreground">
                      Our 24/7 support team provides continuous service for the installed system. We handle maintenance, troubleshooting, and software updates on your behalf.
                    </p>
                  </div>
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
                  Explore insights on warehouse automation and global partnership opportunities.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {globalArticles.map((article, index) => (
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
