import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CheckCircle, ArrowRight, Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Thank You | Pallet Shuttle Automation",
  description: "Thank you for reaching out. Our team will be in touch with you shortly.",
  robots: { index: false, follow: false },
}

export default function ThankYouPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background flex items-center justify-center py-24 px-4">
        <div className="max-w-2xl w-full mx-auto text-center">
          {/* Icon */}
          <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="w-10 h-10 text-accent" />
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">
            Thank You!
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
            Your submission has been received. A member of our team will review your information and get back to you shortly.
          </p>

          {/* Divider */}
          <div className="w-16 h-px bg-border mx-auto mb-8" />

          {/* What happens next */}
          <div className="bg-card border border-border rounded-xl p-6 sm:p-8 mb-8 text-left">
            <h2 className="text-lg font-semibold text-foreground mb-4">What happens next?</h2>
            <ol className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center mt-0.5">1</span>
                <p className="text-muted-foreground text-sm leading-relaxed">Our team reviews your submission and prepares a tailored response.</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center mt-0.5">2</span>
                <p className="text-muted-foreground text-sm leading-relaxed">A Pallet Shuttle specialist will reach out within 1–2 business days.</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center mt-0.5">3</span>
                <p className="text-muted-foreground text-sm leading-relaxed">We schedule a discovery call to discuss your warehouse automation goals.</p>
              </li>
            </ol>
          </div>

          {/* Contact info */}
          <p className="text-sm text-muted-foreground mb-4">Need immediate assistance?</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
            <a
              href="tel:+16154889934"
              className="flex items-center gap-2 text-sm text-foreground hover:text-accent transition-colors"
            >
              <Phone className="w-4 h-4 text-accent" />
              (615) 488-9934
            </a>
            <span className="hidden sm:block text-border">|</span>
            <a
              href="mailto:info@palletshuttle.com"
              className="flex items-center gap-2 text-sm text-foreground hover:text-accent transition-colors"
            >
              <Mail className="w-4 h-4 text-accent" />
              info@palletshuttle.com
            </a>
          </div>

          {/* CTA */}
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2">
            <Link href="/">
              Back to Home
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </main>
      <Footer />
    </>
  )
}
