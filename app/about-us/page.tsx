import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Users, Award, Globe, Wrench, Clock, Rocket, Flag, Cpu, Headphones, Calendar, ArrowRight } from "lucide-react"
import Link from "next/link"

const aboutArticles = [
  {
    title: "Pallet Shuttle Automation high density storage solutions",
    excerpt: "Who We Are and Why It Matters. Warehousing, manufacturing, and logistics operations are constantly evolving...",
    slug: "pallet-shuttle-automation-high-density-storage-solutions",
    date: "Feb 15, 2024",
    image: "/images/news/pallet-shuttle-cart.png"
  },
  {
    title: "Take This Job and Fork-IT: Embracing Innovation in the Workplace",
    excerpt: "Pallet Shuttle's Fork-IT AMRs and Automated storage helps reduce hazardous forklift traffic...",
    slug: "take-this-job-and-fork-it-embracing-innovation",
    date: "Mar 15, 2024",
    image: "/images/news/fork-it-agv.png"
  },
  {
    title: "Future Automation for Smarter Warehousing",
    excerpt: "Warehouse automation and high-density storage solutions powered by AGVs are transforming logistics...",
    slug: "future-automation-for-smarter-warehousing",
    date: "Dec 5, 2023",
    image: "/images/news/automated-warehouse-floor.png"
  }
]

export const metadata = {
  title: "About Us | Pallet Shuttle Automation",
  description: "Learn about Pallet Shuttle Automation, LLC - American made warehouse automation solutions built tough and durable for longer life and lower maintenance costs.",
}

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          title="About Pallet Shuttle Automation"
          subtitle="American Designed, Assembled and Serviced"
          description="Built tough and durable for longer life and lower maintenance costs."
          badge="About Us"
          backgroundImage="/images/americana-robotics-bg.jpg"
        />

        {/* Mission Section */}
        <section className="py-12 sm:py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 sm:mb-6">Our Mission</h2>
                  <p className="text-muted-foreground text-base sm:text-lg mb-4 sm:mb-6">
                    Productive warehouse operations are essential for businesses to stay competitive in today&apos;s fast-paced and ever changing distribution channels.
                  </p>
                  <p className="text-muted-foreground text-base sm:text-lg mb-4 sm:mb-6">
                    Streamline your operation by using Pallet Shuttle Dock to Stock and Goods to Person Solutions.
                  </p>
                  <p className="text-muted-foreground text-base sm:text-lg mb-4 sm:mb-6">
                    Our mission is to help your manufacturing and distribution operation reduce hazardous forklift traffic and labor.
                  </p>
                  <p className="text-muted-foreground text-base sm:text-lg">
                    As a customer centric and employee owned company, our team has a vested interest in the success of your project.
                  </p>
                </div>
                <div className="bg-card rounded-xl p-5 sm:p-6 md:p-8 border border-border">
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground text-center mb-4 sm:mb-6">Made in Tennessee</h3>
                  <div className="flex justify-center mb-6">
                    <img
                      src="/images/made-in-tennessee.png"
                      alt="Made in Tennessee - Celebrating and Connecting Our Manufacturers"
                      className="w-72 h-auto object-contain"
                    />
                  </div>
                  <p className="text-muted-foreground text-center">
                    In-house manufacturing including custom design, machining, fabrication, assembly and final testing.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* History Section */}
        <section className="py-12 sm:py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">Our History</h2>
                <p className="text-primary-foreground/80 text-base sm:text-lg max-w-2xl mx-auto px-2">
                  Pioneering 2D and 4D Shuttle Technology since 2008
                </p>
              </div>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-white/20">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                    <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-accent-foreground" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-2">Established 2008</h3>
                  <p className="text-primary-foreground/80">
                    First 2D Shuttle introduced in America, setting the foundation for innovation in warehouse automation.
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-white/20">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                    <Users className="w-5 h-5 sm:w-6 sm:h-6 text-accent-foreground" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-2">Industry Expertise</h3>
                  <p className="text-primary-foreground/80">
                    Represented several leading shuttle manufacturers until 2020, gaining invaluable industry knowledge.
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                    <Flag className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">American Manufacturing</h3>
                  <p className="text-primary-foreground/80">
                    In 2020, we began manufacturing our own units with final assembly and support provided in Tennessee.
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                    <Globe className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Global Sourcing</h3>
                  <p className="text-primary-foreground/80">
                    We source parts globally to ensure the best components are applied to our systems.
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                    <Rocket className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">4D Technology Pioneer</h3>
                  <p className="text-primary-foreground/80">
                    Pallet Shuttle Automation was the original pioneer of revolutionary 4D shuttle technology.
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                    <Headphones className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">24/7 US-Based Support</h3>
                  <p className="text-primary-foreground/80">
                    Our WMS/WCS platform is entirely US-based and supported around the clock, 24/7.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Employee & Veteran Owned Section */}
        <section className="py-12 sm:py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3 sm:mb-4">Employee & Veteran Owned</h2>
                <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto px-2">
                  Our commitment to excellence is backed by the dedication of our employee-owners and the discipline of our veteran leadership.
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                <div className="bg-card rounded-xl p-5 sm:p-6 md:p-8 border border-border">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Users className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">Employee Owned</h3>
                  </div>
                  <p className="text-muted-foreground text-lg mb-4">
                    As an employee-owned company, every team member has a personal stake in the success of your project. This ownership mentality drives us to deliver exceptional quality and service.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>Vested interest in customer success</span>
                    </li>
                    <li className="flex items-center gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>Long-term commitment to quality</span>
                    </li>
                    <li className="flex items-center gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>Dedicated and motivated workforce</span>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-card rounded-xl p-8 border border-border">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Flag className="w-8 h-8 text-accent" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">Veteran Owned</h3>
                  </div>
                  <p className="text-muted-foreground text-lg mb-4">
                    Founded and led by veterans, we bring military discipline, precision, and integrity to everything we do. Our veteran leadership ensures projects are executed with excellence.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>Discipline and attention to detail</span>
                    </li>
                    <li className="flex items-center gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>Mission-focused project execution</span>
                    </li>
                    <li className="flex items-center gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>Integrity and accountability</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-12 sm:py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-center mb-8 sm:mb-12">Why Choose Pallet Shuttle?</h2>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
                <div className="bg-card rounded-xl p-5 sm:p-6 md:p-8 border border-border text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Award className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">30+ Years Experience</h3>
                  <p className="text-muted-foreground">
                    Our design team has over 30 years of warehouse design experience bringing expertise to every project.
                  </p>
                </div>
                <div className="bg-card rounded-xl p-8 border border-border text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Cpu className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">4D Technology Pioneer</h3>
                  <p className="text-muted-foreground">
                    We pioneered revolutionary 4D shuttle technology, leading innovation in warehouse automation.
                  </p>
                </div>
                <div className="bg-card rounded-xl p-8 border border-border text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Wrench className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Custom Solutions</h3>
                  <p className="text-muted-foreground">
                    All systems can be customized for special sized product and product weight requirements.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-foreground text-center mb-12">Our Capabilities</h2>
              
              <div className="mb-12 rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="/images/machining-robotics.jpg"
                  alt="Precision CNC machining of robotics parts"
                  className="w-full h-64 md:h-80 object-cover"
                />
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">In-House Design</h3>
                    <p className="text-muted-foreground">State of the art 3D design from concept to manufacturing</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Custom Machining</h3>
                    <p className="text-muted-foreground">Precision manufacturing for all component requirements</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Fabrication</h3>
                    <p className="text-muted-foreground">Complete fabrication services for custom solutions</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Assembly & Testing</h3>
                    <p className="text-muted-foreground">Full assembly and final testing before deployment</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Project Management and Installation</h3>
                    <p className="text-muted-foreground">Dedicated team managing from design to installation</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">After Market Parts and Service</h3>
                    <p className="text-muted-foreground">Comprehensive support to keep your systems running at peak performance</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Global Reach */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Global Reach, Local Service</h2>
              <p className="text-lg text-muted-foreground mb-8">
                While we manufacture in Tennessee, USA, we globally source components and offer local code compliance. We design and assist global companies relocating to the USA.
              </p>
              <Link href="/contact">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  Schedule a Discovery Call
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Related News Section */}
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
                  Discover more about our company, mission, and the innovations driving warehouse automation.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {aboutArticles.map((article, index) => (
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
