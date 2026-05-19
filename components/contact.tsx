"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Calendar, Mail, Phone, MapPin, ArrowRight, Loader2, CheckCircle } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { useGoogleReCaptcha } from "react-google-recaptcha-v3"

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formLoadTimestamp, setFormLoadTimestamp] = useState<number>(0)
  const { executeRecaptcha } = useGoogleReCaptcha()

  useEffect(() => {
    // Set form load timestamp for timing validation
    setFormLoadTimestamp(Date.now())

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
            entry.target.classList.remove("opacity-0")
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = sectionRef.current?.querySelectorAll(".animate-on-scroll")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    const formData = new FormData(e.currentTarget)

    // Get reCAPTCHA token
    let recaptchaToken = ''
    if (executeRecaptcha) {
      try {
        recaptchaToken = await executeRecaptcha('contact_form')
      } catch (err) {
        console.error('reCAPTCHA error:', err)
      }
    }

    const data = {
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      company: formData.get("company"),
      customerType: formData.get("customerType"),
      areaOfInterest: formData.get("areaOfInterest"),
      message: formData.get("message"),
      // Honeypot fields (should be empty)
      website: formData.get("website"),
      faxNumber: formData.get("faxNumber"),
      // Timing validation
      formLoadTimestamp,
      // reCAPTCHA
      recaptchaToken,
    }

    try {
      const response = await fetch('/api/contact', {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (response.ok) {
        setIsSuccess(true)
        e.currentTarget.reset()
        setFormLoadTimestamp(Date.now())
      } else if (response.status === 403) {
        setError(result.error || "Your submission was flagged. Please contact us directly at info@palletshuttle.com.")
      } else {
        throw new Error(result.error || "Failed to submit form")
      }
    } catch (err) {
      setError("There was an error submitting your request. Please try again or contact us directly.")
      console.error("Form submission error:", err)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section ref={sectionRef} id="contact" className="py-12 sm:py-16 md:py-24 section-gradient-dark text-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/30 rounded-full blur-3xl" />
      
      {/* Top decorative line */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent" />
      
      <div className="container mx-auto px-3 sm:px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-start">
          {/* Left Side - Info */}
          <div>
            <span className="animate-on-scroll opacity-0 inline-block text-accent font-semibold text-xs sm:text-sm tracking-wide uppercase mb-2 sm:mb-3">
              Get In Touch
            </span>
            <h2 className="animate-on-scroll opacity-0 text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6" style={{ animationDelay: "0.1s" }}>
              Schedule a Discovery Call
            </h2>
            <p className="animate-on-scroll opacity-0 text-white/70 mb-6 sm:mb-10 text-sm sm:text-base md:text-lg leading-relaxed" style={{ animationDelay: "0.2s" }}>
              Book a 30 minute discovery call with our design team to review feasibility and budget for your warehouse automation needs.
            </p>

            <div className="space-y-4 sm:space-y-6">
              <div className="animate-on-scroll opacity-0 flex items-start gap-3 sm:gap-4 group" style={{ animationDelay: "0.3s" }}>
                <div className="w-11 h-11 sm:w-14 sm:h-14 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                  <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 text-white text-sm sm:text-base">Address</h3>
                  <p className="text-white/60 text-sm sm:text-base">Nashville, Tennessee, USA</p>
                </div>
              </div>

              <div className="animate-on-scroll opacity-0 flex items-start gap-3 sm:gap-4 group" style={{ animationDelay: "0.4s" }}>
                <div className="w-11 h-11 sm:w-14 sm:h-14 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                  <Mail className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 text-white text-sm sm:text-base">Email</h3>
                  <a href="mailto:info@palletshuttle.com" className="text-white/60 hover:text-accent transition-colors text-sm sm:text-base">
                    info@palletshuttle.com
                  </a>
                </div>
              </div>

              <div className="animate-on-scroll opacity-0 flex items-start gap-3 sm:gap-4 group" style={{ animationDelay: "0.5s" }}>
                <div className="w-11 h-11 sm:w-14 sm:h-14 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                  <Phone className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 text-white text-sm sm:text-base">Phone</h3>
                  <a href="tel:+16154889934" className="text-white/60 hover:text-accent transition-colors text-sm sm:text-base">
                    (615) 488-9934
                  </a>
                </div>
              </div>

              <div className="animate-on-scroll opacity-0 flex items-start gap-3 sm:gap-4 group" style={{ animationDelay: "0.6s" }}>
                <div className="w-11 h-11 sm:w-14 sm:h-14 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                  <Calendar className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 text-white text-sm sm:text-base">Business Hours</h3>
                  <p className="text-white/60 text-sm sm:text-base">Monday - Friday: 9:00 AM - 6:00 PM CST</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="animate-on-scroll opacity-0 bg-card text-card-foreground rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 shadow-2xl hover-lift" style={{ animationDelay: "0.3s" }}>
            {isSuccess ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Request Submitted!</h3>
                <p className="text-muted-foreground mb-6">
                  Thank you for your interest. Our team will get back to you within 24 hours.
                </p>
                <Button 
                  onClick={() => {
                    setIsSuccess(false)
                    setFormLoadTimestamp(Date.now())
                  }} 
                  variant="outline"
                >
                  Submit Another Request
                </Button>
              </div>
            ) : (
              <>
                <h3 className="text-xl sm:text-2xl font-bold mb-2">Request a Consultation</h3>
                <p className="text-muted-foreground mb-4 sm:mb-6 text-sm sm:text-base">Fill out the form and we&apos;ll get back to you within 24 hours.</p>
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  {/* Honeypot fields - hidden from real users but visible to bots */}
                  <div className="absolute left-[-9999px]" aria-hidden="true" tabIndex={-1}>
                    <label htmlFor="contact-website">Website (leave blank)</label>
                    <input
                      type="text"
                      id="contact-website"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                    <label htmlFor="contact-faxNumber">Fax Number (leave blank)</label>
                    <input
                      type="text"
                      id="contact-faxNumber"
                      name="faxNumber"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                        First Name
                      </label>
                      <Input id="firstName" name="firstName" placeholder="John" className="h-10 sm:h-12" required disabled={isSubmitting} />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                        Last Name
                      </label>
                      <Input id="lastName" name="lastName" placeholder="Doe" className="h-10 sm:h-12" required disabled={isSubmitting} />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                      Email Address
                    </label>
                    <Input id="email" name="email" type="email" placeholder="john@company.com" className="h-10 sm:h-12" required disabled={isSubmitting} />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                      Phone Number
                    </label>
                    <Input id="phone" name="phone" type="tel" placeholder="+1 (555) 000-0000" className="h-10 sm:h-12" disabled={isSubmitting} />
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                      Company Name
                    </label>
                    <Input id="company" name="company" placeholder="Your Company" className="h-10 sm:h-12" disabled={isSubmitting} />
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                      Customer Type <span className="text-destructive">*</span>
                    </label>
                    <div className="flex items-center gap-4 sm:gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input 
                          type="radio" 
                          name="customerType" 
                          value="dealer"
                          required
                          disabled={isSubmitting}
                          className="w-4 h-4 text-primary border-border focus:ring-primary focus:ring-offset-0"
                        />
                        <span className="text-xs sm:text-sm text-foreground">Dealer / Reseller</span>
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
                        <span className="text-xs sm:text-sm text-foreground">End User</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="areaOfInterest" className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                      Area of Interest
                    </label>
                    <select
                      id="areaOfInterest"
                      name="areaOfInterest"
                      disabled={isSubmitting}
                      className="flex h-10 sm:h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <option value="">Select an option</option>
                      <option value="pallet-shuttle">Pallet Shuttle Systems</option>
                      <option value="design-services">Design Services</option>
                      <option value="installation">Installation</option>
                      <option value="maintenance">Maintenance & Support</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                      Tell us about your project
                    </label>
                    <Textarea 
                      id="message"
                      name="message" 
                      placeholder="Describe your warehouse automation needs..."
                      rows={4}
                      className="resize-none text-sm"
                      disabled={isSubmitting}
                    />
                  </div>

                  {error && (
                    <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                      <p className="text-destructive text-sm">{error}</p>
                    </div>
                  )}

                  <Button type="submit" size="lg" className="w-full h-10 sm:h-12 gap-2 bg-accent hover:bg-accent/90 text-accent-foreground text-sm sm:text-base" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 sm:h-5 sm:w-5 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        Schedule Discovery Call
                        <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    This site is protected by reCAPTCHA and the Google{" "}
                    <a href="https://policies.google.com/privacy" className="underline hover:text-foreground" target="_blank" rel="noopener noreferrer">
                      Privacy Policy
                    </a>{" "}
                    and{" "}
                    <a href="https://policies.google.com/terms" className="underline hover:text-foreground" target="_blank" rel="noopener noreferrer">
                      Terms of Service
                    </a>{" "}
                    apply.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
