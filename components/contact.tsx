"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Calendar, Mail, Phone, MapPin, ArrowRight } from "lucide-react"
import { useEffect, useRef } from "react"

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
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
            <h3 className="text-xl sm:text-2xl font-bold mb-2">Request a Consultation</h3>
            <p className="text-muted-foreground mb-4 sm:mb-6 text-sm sm:text-base">Fill out the form and we&apos;ll get back to you within 24 hours.</p>
            <form className="space-y-4 sm:space-y-5">
              <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                    First Name
                  </label>
                  <Input id="firstName" placeholder="John" className="h-10 sm:h-12" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                    Last Name
                  </label>
                  <Input id="lastName" placeholder="Doe" className="h-10 sm:h-12" />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                  Email Address
                </label>
                <Input id="email" type="email" placeholder="john@company.com" className="h-10 sm:h-12" />
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                  Phone Number
                </label>
                <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" className="h-10 sm:h-12" />
              </div>

              <div>
                <label htmlFor="company" className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                  Company Name
                </label>
                <Input id="company" placeholder="Your Company" className="h-10 sm:h-12" />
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
                      value="dealer-reseller"
                      required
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
                      className="w-4 h-4 text-primary border-border focus:ring-primary focus:ring-offset-0"
                    />
                    <span className="text-xs sm:text-sm text-foreground">End User</span>
                  </label>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                  Tell us about your project
                </label>
                <Textarea 
                  id="message" 
                  placeholder="Describe your warehouse automation needs..."
                  rows={4}
                  className="resize-none text-sm"
                />
              </div>

              <Button type="submit" size="lg" className="w-full h-10 sm:h-12 gap-2 bg-accent hover:bg-accent/90 text-accent-foreground text-sm sm:text-base">
                Schedule Discovery Call
                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
