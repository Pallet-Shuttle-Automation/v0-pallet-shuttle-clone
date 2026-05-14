import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AffiliateForm } from "@/components/affiliate-form"
import { Users, DollarSign, TrendingUp, Handshake, CheckCircle, ArrowRight, Calendar } from "lucide-react"
import Link from "next/link"

const affiliateArticles = [
  {
    title: "Reduce Redundant Forklift Costs with AMRs and AGVs",
    excerpt: "Warehouse automation is no longer a futuristic concept; it's a present-day necessity for businesses...",
    slug: "reduce-redundant-forklift-costs-with-amrs-and-agvs",
    date: "Jan 10, 2024",
    image: "/images/news/equipment-lineup.png"
  },
  {
    title: "10 Clear Signs It's Time to Automate Your Warehouse",
    excerpt: "Warehouse operations are at the heart of supply chain efficiency. However, as markets evolve...",
    slug: "10-clear-signs-its-time-to-automate-your-warehouse",
    date: "Jan 5, 2024",
    image: "/images/news/10-signs-automate-thumb.png"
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
  title: "Affiliate Program | Pallet Shuttle Automation",
  description: "Join our affiliate program and earn commissions by referring warehouse automation projects. Partner with Pallet Shuttle Automation.",
}

export default function AffiliatesPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          title="Join Our Affiliate Program"
          subtitle="Partner with Pallet Shuttle Automation"
          description="Earn commissions by connecting businesses with warehouse automation solutions."
          badge="Affiliate Program"
          ctaText="Apply Now"
          ctaHref="#affiliate-form"
          backgroundImage="/images/affiliate-bg.jpg"
        />

        {/* Overview Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl font-bold text-foreground mb-6">Why Become an Affiliate?</h2>
                  <p className="text-muted-foreground text-lg mb-6">
                    The warehouse automation market is growing rapidly as businesses seek to improve efficiency and reduce labor costs. By joining our affiliate program, you can help connect these businesses with proven solutions while earning attractive commissions.
                  </p>
                  <p className="text-muted-foreground text-lg mb-6">
                    Whether you&apos;re a consultant, integrator, industry professional, or have connections in manufacturing and logistics, our program provides an opportunity to monetize your network.
                  </p>
                  <ul className="space-y-4">
                    <li className="flex gap-3">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                      <span className="text-foreground">Competitive commission structure</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                      <span className="text-foreground">Dedicated affiliate support</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                      <span className="text-foreground">Marketing materials provided</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-muted/50 rounded-xl p-8 border border-border">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <Handshake className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">Strategic Partners</h3>
                  <p className="text-muted-foreground mb-6">
                    We work with strategic partners across the industry to deliver complete warehouse automation solutions.
                  </p>
                  <Link href="/contact">
                    <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                      Become a Partner
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-foreground text-center mb-12">Program Benefits</h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-card rounded-xl p-8 border border-border text-center">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <DollarSign className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Competitive Commissions</h3>
                  <p className="text-muted-foreground">
                    Earn attractive commissions on successful referrals. Our commission structure rewards partners who bring quality opportunities.
                  </p>
                </div>
                <div className="bg-card rounded-xl p-8 border border-border text-center">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Users className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Dedicated Support</h3>
                  <p className="text-muted-foreground">
                    Work with a dedicated affiliate manager who provides support, answers questions, and helps you succeed.
                  </p>
                </div>
                <div className="bg-card rounded-xl p-8 border border-border text-center">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <TrendingUp className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Growing Market</h3>
                  <p className="text-muted-foreground">
                    Warehouse automation is one of the fastest growing sectors. Capitalize on increasing demand for automated solutions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Who Should Apply */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-foreground text-center mb-12">Who Should Apply?</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-card rounded-xl p-8 border border-border">
                  <h3 className="text-xl font-semibold text-foreground mb-4">Industry Consultants</h3>
                  <p className="text-muted-foreground mb-4">
                    Supply chain consultants, logistics advisors, and warehouse optimization specialists who advise businesses on improving operations.
                  </p>
                  <Link href="/contact" className="text-primary hover:underline flex items-center gap-2">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="bg-card rounded-xl p-8 border border-border">
                  <h3 className="text-xl font-semibold text-foreground mb-4">System Integrators</h3>
                  <p className="text-muted-foreground mb-4">
                    Technology integrators who implement warehouse management systems, ERP solutions, or other automation technologies.
                  </p>
                  <Link href="/contact" className="text-primary hover:underline flex items-center gap-2">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="bg-card rounded-xl p-8 border border-border">
                  <h3 className="text-xl font-semibold text-foreground mb-4">Equipment Dealers</h3>
                  <p className="text-muted-foreground mb-4">
                    Material handling equipment dealers and distributors looking to expand their product offerings with automation solutions.
                  </p>
                  <Link href="/contact" className="text-primary hover:underline flex items-center gap-2">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="bg-card rounded-xl p-8 border border-border">
                  <h3 className="text-xl font-semibold text-foreground mb-4">Industry Professionals</h3>
                  <p className="text-muted-foreground mb-4">
                    Professionals with connections in manufacturing, distribution, logistics, or e-commerce who can identify automation opportunities.
                  </p>
                  <Link href="/contact" className="text-primary hover:underline flex items-center gap-2">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-foreground text-center mb-12">How It Works</h2>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Apply to Join</h3>
                    <p className="text-muted-foreground">
                      Submit your application and tell us about your business and network. Our team will review and respond within 48 hours.
                    </p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Get Onboarded</h3>
                    <p className="text-muted-foreground">
                      Once approved, you&apos;ll receive access to marketing materials, product training, and your dedicated affiliate manager.
                    </p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
                    3
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Refer Opportunities</h3>
                    <p className="text-muted-foreground">
                      When you identify a potential customer, submit the referral through our partner portal. We handle the sales process from there.
                    </p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
                    4
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Earn Commissions</h3>
                    <p className="text-muted-foreground">
                      When your referral results in a closed deal, you earn your commission. Payments are made promptly according to our payment schedule.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Affiliate Application Form */}
        <section id="affiliate-form" className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-foreground mb-4">Apply to Become an Affiliate</h2>
                <p className="text-muted-foreground text-lg">
                  Fill out the form below and our team will review your application within 48 hours.
                </p>
              </div>
              <AffiliateForm />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Ready to Partner With Us?</h2>
              <p className="text-xl opacity-90 mb-8">
                Join our growing network of affiliates and strategic partners. Apply today to start earning commissions on warehouse automation projects.
              </p>
              <Link href="#affiliate-form">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  Apply to Join
                </Button>
              </Link>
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
                  Explore insights on warehouse automation trends and opportunities.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {affiliateArticles.map((article, index) => (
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
