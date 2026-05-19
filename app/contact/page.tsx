"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail, MapPin, Clock, Calendar, ArrowRight, Loader2, CheckCircle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { useState, useEffect, FormEvent } from "react"
import { useGoogleReCaptcha } from "react-google-recaptcha-v3"

const contactArticles = [
  {
    title: "10 Clear Signs It's Time to Automate Your Warehouse",
    excerpt: "Warehouse operations are at the heart of supply chain efficiency. However, as markets evolve...",
    slug: "10-clear-signs-its-time-to-automate-your-warehouse",
    date: "Jan 5, 2024",
    image: "/images/news/10-signs-automate-thumb.png"
  },
  {
    title: "How To Choose The Right Automated Storage System",
    excerpt: "Struggling with limited storage space or ineffective warehouse management? Investing in an automated storage system...",
    slug: "how-to-choose-the-right-automated-storage-system",
    date: "Nov 5, 2023",
    image: "/images/news/robotic-warehouse.png"
  },
  {
    title: "Pallet Shuttle Automation high density storage solutions",
    excerpt: "Who We Are and Why It Matters. Warehousing, manufacturing, and logistics operations are constantly evolving...",
    slug: "pallet-shuttle-automation-high-density-storage-solutions",
    date: "Feb 15, 2024",
    image: "/images/news/pallet-shuttle-cart.png"
  }
]

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formLoadTimestamp, setFormLoadTimestamp] = useState<number>(0)
  const { executeRecaptcha } = useGoogleReCaptcha()

  // Set form load timestamp when component mounts
  useEffect(() => {
    setFormLoadTimestamp(Date.now())
  }, [])

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    
    // Check honeypot fields (should be empty)
    const honeypotWebsite = formData.get("website") as string
    const honeypotFax = formData.get("faxNumber") as string
    
    if (honeypotWebsite || honeypotFax) {
      // Silently reject but show success to not alert bots
      setTimeout(() => {
        setIsSubmitted(true)
        setIsSubmitting(false)
      }, 1000)
      return
    }

    // Get reCAPTCHA token
    let recaptchaToken = ""
    if (executeRecaptcha) {
      try {
        recaptchaToken = await executeRecaptcha("contact_form")
      } catch (err) {
        console.error("reCAPTCHA error:", err)
      }
    }
    
    const data = {
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      company: formData.get("company"),
      customerType: formData.get("customerType"),
      areaOfInterest: formData.get("interest"),
      message: formData.get("message"),
      // Spam protection fields
      website: honeypotWebsite,
      faxNumber: honeypotFax,
      formLoadTimestamp,
      recaptchaToken,
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (response.ok) {
        setIsSubmitted(true)
      } else if (response.status === 403) {
        // Spam detected
        setError(result.error || "Your submission was flagged as potential spam. If this is a mistake, please contact us directly at info@palletshuttle.com.")
      } else {
        throw new Error(result.error || "Failed to submit form")
      }
    } catch (err) {
      setError("There was an error submitting the form. Please try again or contact us directly.")
      console.error("Form submission error:", err)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <Header />
      <main>
        <PageHero
          title="Contact Pallet Shuttle"
          subtitle="Avoid phone tag and schedule a discovery call with our design team."
          badge="Get in Touch"
          ctaText="Book a Discovery Call"
          ctaHref="https://calendly.com/steve-palletshuttle/30min"
          backgroundImage="/images/robots-handshake.jpg"
        />

        {/* Contact Section */}
        <section id="contact-form" className="py-12 sm:py-16 md:py-24 scroll-mt-24">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
                {/* Contact Form */}
                <div className="bg-card rounded-xl p-4 sm:p-6 md:p-8 border border-border">
                  <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6">Have a Storage Consultant Contact Me</h2>
                  <p className="text-muted-foreground mb-6 sm:mb-8 text-sm sm:text-base">
                    Fill out the form below and one of our storage consultants will reach out to discuss your project.
                  </p>
                  {isSubmitted ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-8 h-8 text-green-600" />
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-2">Thank You!</h3>
                      <p className="text-muted-foreground mb-6">
                        Your request has been submitted successfully. One of our storage consultants will contact you within 24 hours.
                      </p>
                      <Button 
                        variant="outline" 
                        onClick={() => {
                          setIsSubmitted(false)
                          setFormLoadTimestamp(Date.now())
                        }}
                      >
                        Submit Another Request
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Honeypot fields - hidden from users but bots will fill them */}
                      <div className="absolute -left-[9999px] opacity-0 pointer-events-none" aria-hidden="true">
                        <label htmlFor="website">Website</label>
                        <input 
                          type="text" 
                          id="website" 
                          name="website" 
                          tabIndex={-1} 
                          autoComplete="off"
                        />
                        <label htmlFor="faxNumber">Fax Number</label>
                        <input 
                          type="text" 
                          id="faxNumber" 
                          name="faxNumber" 
                          tabIndex={-1} 
                          autoComplete="off"
                        />
                      </div>
                      {error && (
                        <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 text-destructive text-sm">
                          {error}
                        </div>
                      )}
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="firstName" className="block text-sm font-medium text-foreground mb-2">
                            First Name *
                          </label>
                          <Input id="firstName" name="firstName" placeholder="First name" required disabled={isSubmitting} />
                        </div>
                        <div>
                          <label htmlFor="lastName" className="block text-sm font-medium text-foreground mb-2">
                            Last Name *
                          </label>
                          <Input id="lastName" name="lastName" placeholder="Last name" required disabled={isSubmitting} />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                          Email *
                        </label>
                        <Input id="email" name="email" type="email" placeholder="Email address" required disabled={isSubmitting} />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                          Phone Number *
                        </label>
                        <Input id="phone" name="phone" type="tel" placeholder="Phone number" required disabled={isSubmitting} />
                      </div>
                      <div>
                        <label htmlFor="company" className="block text-sm font-medium text-foreground mb-2">
                          Company Name *
                        </label>
                        <Input id="company" name="company" placeholder="Company name" required disabled={isSubmitting} />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Customer Type <span className="text-destructive">*</span>
                        </label>
                        <div className="flex items-center gap-6">
                          <label className="flex items-center gap-2 cursor-pointer">
                            <input 
                              type="radio" 
                              name="customerType" 
                              value="dealer"
                              required
                              disabled={isSubmitting}
                              className="w-4 h-4 text-primary border-border focus:ring-primary focus:ring-offset-0"
                            />
                            <span className="text-sm text-foreground">Dealer</span>
                          </label>
                          <label className="flex items-center gap-2 cursor-pointer">
                            <input 
                              type="radio" 
                              name="customerType" 
                              value="end-user"
                              required
                              disabled={isSubmitting}
                              className="w-4 h-4 text-primary border-border focus:ring-primary focus:ring-offset-0"
                            />
                            <span className="text-sm text-foreground">End User</span>
                          </label>
                        </div>
                      </div>
                      <div>
                        <label htmlFor="interest" className="block text-sm font-medium text-foreground mb-2">
                          Area of Interest
                        </label>
                        <select
                          id="interest"
                          name="interest"
                          disabled={isSubmitting}
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <option value="">Select an option</option>
                          <option value="2d-shuttle">2D Pallet Shuttle</option>
                          <option value="4d-shuttle">4D Pallet Shuttle</option>
                          <option value="agvs">AGVs / AMRs</option>
                          <option value="trak-it">TRAK-IT WMS</option>
                          <option value="design-services">Design Services</option>
                          <option value="financing">Financing Options</option>
                          <option value="affiliate">Affiliate Program</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                          Message
                        </label>
                        <Textarea
                          id="message"
                          name="message"
                          placeholder="Tell us about your project and requirements..."
                          rows={5}
                          disabled={isSubmitting}
                        />
                      </div>
                      <Button 
                        type="submit" 
                        size="lg" 
                        className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          "Submit Request"
                        )}
                      </Button>
                    </form>
                  )}
                </div>

                {/* Contact Info */}
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6">Get in Touch</h2>
                  <p className="text-muted-foreground mb-6 sm:mb-8 text-sm sm:text-base">
                    Our team is ready to help you optimize your warehouse operations. Reach out to discuss your project requirements.
                  </p>

                  <div className="space-y-4 sm:space-y-6 mb-8 sm:mb-12">
                    <div className="flex gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Phone className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-1">Phone</h3>
                        <a href="tel:+16154889934" className="text-muted-foreground hover:text-primary">
                          (615) 488-9934
                        </a>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Mail className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-1">Email</h3>
                        <a href="mailto:info@palletshuttle.com" className="text-muted-foreground hover:text-primary">
                          info@palletshuttle.com
                        </a>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-1">Location</h3>
                        <p className="text-muted-foreground">
                          695 Shady Lane<br />
                          Pulaski, TN 38478
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Clock className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-1">Business Hours</h3>
                        <p className="text-muted-foreground">
                          Monday - Friday: 8:00 AM - 5:00 PM CST
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Social Links */}
                  <div className="bg-muted/50 rounded-xl p-6 border border-border">
                    <h3 className="text-lg font-semibold text-foreground mb-4">Connect With Us</h3>
                    <div className="flex gap-4">
                      <a
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                      </a>
                      <a
                        href="https://twitter.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                        </svg>
                      </a>
                      <a
                        href="https://youtube.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Google Maps Section */}
        <section className="pb-16 md:pb-24">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-2">Our Location</h2>
                <p className="text-muted-foreground">695 Shady Lane, Pulaski, TN 38478</p>
              </div>
              <div className="rounded-xl overflow-hidden border border-border shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=Pallet+Shuttle+Automation,695+Shady+Lane,Pulaski,TN+38478&zoom=12"
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Pallet Shuttle Automation Location"
                  className="w-full"
                />
              </div>

              {/* UT Southern Card */}
              <div className="mt-8 bg-card rounded-xl p-8 border border-border flex flex-col md:flex-row items-center gap-8">
                <div className="w-40 h-40 md:w-48 md:h-48 rounded-xl overflow-hidden flex-shrink-0 bg-white p-4 shadow-sm">
                  <img 
                    src="/images/ut-southern-logo.jpg" 
                    alt="UT Southern Logo" 
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="text-center md:text-left">
                  <h3 className="text-xl font-bold text-foreground mb-2">Home to UT Southern</h3>
                  <p className="text-muted-foreground text-lg">
                    Pulaski, Tennessee is home to the University of Tennessee Southern, a growing academic institution serving the region with quality higher education programs.
                  </p>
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
                  Explore insights on warehouse automation and how to get started with your project.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {contactArticles.map((article, index) => (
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
