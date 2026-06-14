"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DollarSign, CheckCircle, TrendingUp, Calendar, Shield, FileText, Calculator } from "lucide-react"
import Link from "next/link"
import { CalendlyPopup } from "@/components/calendly-popup"
import { useState } from "react"

// Metadata moved to layout or head for client component
// export const metadata = {
//   title: "Financing Options | Pallet Shuttle Automation",
//   description: "Flexible financing options for warehouse automation equipment. Lease, loan, and custom financing solutions for Pallet Shuttle systems.",
// }

export default function FinancingPage() {
  const [leaseAmount, setLeaseAmount] = useState<string>("")
  const [leaseTerm, setLeaseTerm] = useState<string>("5")
  
  const interestRate = 8.5
  
  const calculateMonthlyPayment = () => {
    const principal = parseFloat(leaseAmount.replace(/,/g, "")) || 0
    const years = parseInt(leaseTerm) || 5
    const monthlyRate = interestRate / 100 / 12
    const numberOfPayments = years * 12
    
    if (principal <= 0) return 0
    
    const payment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / (Math.pow(1 + monthlyRate, numberOfPayments) - 1)
    return payment
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value)
  }

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, "")
    if (value) {
      const formatted = parseInt(value).toLocaleString("en-US")
      setLeaseAmount(formatted)
    } else {
      setLeaseAmount("")
    }
  }

  const monthlyPayment = calculateMonthlyPayment()

  return (
    <>
      <Header />
      <main>
        <PageHero
          title="Flexible Financing Options"
          subtitle="Robots as a Service (RaaS) and Software as a Service (SaaS) - avoid phone tag and schedule a discovery call with our design and budgeting team."
          badge="Financing"
          ctaText="Book a Discovery Call"
          ctaHref="https://calendly.com/steve-palletshuttle/30min"
          backgroundImage="/images/financing-bg.jpg"
        />

        {/* Overview Section */}
        <section className="py-12 sm:py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 sm:mb-6">Reduce Upfront Capex Costs</h2>
                  <p className="text-muted-foreground text-base sm:text-lg mb-4 sm:mb-6">
                    We understand that investing in warehouse automation represents a significant capital expenditure. That&apos;s why we partner with leading equipment financing providers to offer flexible payment options.
                  </p>
                  <p className="text-muted-foreground text-base sm:text-lg mb-4 sm:mb-6">
                    Whether you prefer leasing, loans, or custom financing arrangements, we can help structure a solution that fits your budget and cash flow requirements.
                  </p>
                  <ul className="space-y-4">
                    <li className="flex gap-3">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                      <span className="text-foreground">Preserve working capital for operations</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                      <span className="text-foreground">Predictable monthly payments</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                      <span className="text-foreground">Potential tax advantages</span>
                    </li>
                  </ul>
                  <p className="text-muted-foreground text-lg mt-6 mb-4">
                    Avoid phone tag and schedule a discovery call with our design and budgeting team.
                  </p>
                  <CalendlyPopup 
                    text="Book a Discovery Call"
                    className="inline-flex items-center justify-center bg-accent hover:bg-accent/90 text-accent-foreground h-10 px-4 py-2 rounded-md font-medium transition-colors cursor-pointer"
                  />
                </div>
                <div className="bg-card rounded-xl p-6 border border-border shadow-lg">
                  <div className="flex items-center gap-2 mb-4">
                    <Calculator className="w-5 h-5 text-primary" />
                    <span className="font-semibold text-foreground">Lease Calculator</span>
                  </div>
                  
                  <div className="space-y-4 mb-4">
                    <div>
                      <Label htmlFor="leaseAmountTop" className="text-foreground text-sm font-semibold mb-1 block">
                        Lease Amount
                      </Label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
                        <Input
                          id="leaseAmountTop"
                          type="text"
                          value={leaseAmount}
                          onChange={handleAmountChange}
                          placeholder="Enter amount"
                          className="pl-7 h-10"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="leaseTermTop" className="text-foreground text-sm font-semibold mb-1 block">
                        Term of Lease
                      </Label>
                      <Select value={leaseTerm} onValueChange={setLeaseTerm}>
                        <SelectTrigger className="h-10">
                          <SelectValue placeholder="Select term" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="3">3 Years (36 months)</SelectItem>
                          <SelectItem value="4">4 Years (48 months)</SelectItem>
                          <SelectItem value="5">5 Years (60 months)</SelectItem>
                          <SelectItem value="6">6 Years (72 months)</SelectItem>
                          <SelectItem value="7">7 Years (84 months)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="bg-primary rounded-lg p-4 text-primary-foreground">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="opacity-80">Lease Amount:</span>
                      <span className="font-semibold">{leaseAmount ? `$${leaseAmount}` : "$0"}</span>
                    </div>
                    <div className="flex justify-between text-sm mb-3">
                      <span className="opacity-80">Term:</span>
                      <span className="font-semibold">{leaseTerm} Years</span>
                    </div>
                    <div className="border-t border-primary-foreground/20 pt-3">
                      <span className="text-xs opacity-80">Estimated Monthly Payment</span>
                      <div className="text-2xl font-bold">
                        {formatCurrency(monthlyPayment)}
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-xs text-muted-foreground mt-3 text-center">
                    Estimates only. Actual terms may vary.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Financing Options */}
        <section className="py-12 sm:py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-center mb-8 sm:mb-12">Financing Options</h2>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
                <div className="bg-card rounded-xl p-5 sm:p-6 md:p-8 border border-border">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <Calendar className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Equipment Leasing</h3>
                  <p className="text-muted-foreground mb-6">
                    Lease your Pallet Shuttle equipment with flexible terms. At the end of the lease, choose to purchase, upgrade, or return.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-accent" />
                      Lower monthly payments
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-accent" />
                      Upgrade flexibility
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-accent" />
                      Off-balance sheet options
                    </li>
                  </ul>
                </div>
                <div className="bg-card rounded-xl p-8 border border-border">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <TrendingUp className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Equipment Loans</h3>
                  <p className="text-muted-foreground mb-6">
                    Traditional financing with competitive rates. Build equity in your equipment while making affordable monthly payments.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-accent" />
                      Ownership from day one
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-accent" />
                      Fixed interest rates
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-accent" />
                      Terms up to 7 years
                    </li>
                  </ul>
                </div>
                <div className="bg-card rounded-xl p-8 border border-border">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Custom Solutions</h3>
                  <p className="text-muted-foreground mb-6">
                    Work with our team to structure a financing package that aligns with your specific business requirements and cash flow.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-accent" />
                      Deferred payments available
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-accent" />
                      Seasonal payment structures
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-accent" />
                      Step-up/step-down options
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-12 sm:py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-center mb-8 sm:mb-12">Benefits of Financing</h2>
              <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Preserve Capital</h3>
                    <p className="text-muted-foreground">
                      Keep your working capital available for day-to-day operations and other strategic investments.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Immediate ROI</h3>
                    <p className="text-muted-foreground">
                      Start realizing labor savings and efficiency gains immediately while paying over time.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Predictable Budgeting</h3>
                    <p className="text-muted-foreground">
                      Fixed monthly payments make it easy to plan and budget for your automation investment.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <DollarSign className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Tax Benefits</h3>
                    <p className="text-muted-foreground">
                      Potential Section 179 deductions and other tax advantages may apply to your equipment investment.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 sm:py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">Ready to Explore Financing Options?</h2>
              <p className="text-base sm:text-lg md:text-xl opacity-90 mb-6 sm:mb-8 px-2">
                Contact our team to discuss the best financing solution for your warehouse automation project.
              </p>
              <Link href="/contact">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  Get a Financing Quote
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
