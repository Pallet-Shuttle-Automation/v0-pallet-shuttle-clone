"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader2 } from "lucide-react"
import { useGoogleReCaptcha } from "react-google-recaptcha-v3"
import { trackLead } from "@/lib/gtag"

export function AffiliateForm() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formLoadTimestamp, setFormLoadTimestamp] = useState<number>(0)
  const { executeRecaptcha } = useGoogleReCaptcha()

  // Set form load timestamp for timing validation
  useEffect(() => {
    setFormLoadTimestamp(Date.now())
  }, [])

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (isSubmitting) return
    setIsSubmitting(true)
    setError(null)

    // Capture all values synchronously before navigation unmounts the form.
    const formData = new FormData(e.currentTarget)
    const payload = {
      companyName: formData.get("companyName"),
      contactName: formData.get("contactName"),
      phoneNumber: formData.get("phoneNumber"),
      email: formData.get("email"),
      location: formData.get("location"),
      industryServed: formData.get("industryServed"),
      // Honeypot fields (should be empty)
      website: formData.get("website"),
      faxNumber: formData.get("faxNumber"),
      // Timing validation
      formLoadTimestamp,
    }

    // Fire the submission in the background. The fetch survives the client-side
    // navigation below because the document stays alive, so the user gets an
    // instant confirmation while the request completes.
    void (async () => {
      let recaptchaToken = ""
      if (executeRecaptcha) {
        try {
          recaptchaToken = await executeRecaptcha("affiliate_form")
        } catch (err) {
          console.error("reCAPTCHA error:", err)
        }
      }

      try {
        await fetch("/api/affiliate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          keepalive: true,
          body: JSON.stringify({ ...payload, recaptchaToken }),
        })
      } catch (err) {
        console.error("Form submission error:", err)
      }
    })()

    trackLead("affiliate_form", { industry_served: payload.industryServed })
    router.push("/thank-you")
  }

  return (
    <form 
      onSubmit={handleSubmit}
      className="bg-card rounded-xl p-6 sm:p-8 border border-border shadow-sm"
    >
      {/* Honeypot fields - hidden from real users but visible to bots */}
      <div className="absolute left-[-9999px]" aria-hidden="true" tabIndex={-1}>
        <label htmlFor="website">Website (leave blank)</label>
        <input
          type="text"
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
        <label htmlFor="faxNumber">Fax Number (leave blank)</label>
        <input
          type="text"
          id="faxNumber"
          name="faxNumber"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="companyName">Company Name</Label>
          <Input
            id="companyName"
            name="companyName"
            type="text"
            placeholder="Your company name"
            required
            disabled={isSubmitting}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="contactName">Contact Name</Label>
          <Input
            id="contactName"
            name="contactName"
            type="text"
            placeholder="Your full name"
            required
            disabled={isSubmitting}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phoneNumber">Phone Number</Label>
          <Input
            id="phoneNumber"
            name="phoneNumber"
            type="tel"
            placeholder="+1 (555) 000-0000"
            required
            disabled={isSubmitting}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="you@company.com"
            required
            disabled={isSubmitting}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="location">Location</Label>
          <Input
            id="location"
            name="location"
            type="text"
            placeholder="City, State/Country"
            required
            disabled={isSubmitting}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="industryServed">Industry Served</Label>
          <Input
            id="industryServed"
            name="industryServed"
            type="text"
            placeholder="e.g. Logistics, Manufacturing"
            required
            disabled={isSubmitting}
          />
        </div>
      </div>
      
      {error && (
        <div className="mt-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
          <p className="text-destructive text-sm">{error}</p>
        </div>
      )}
      
      <div className="mt-8">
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
            "Submit Application"
          )}
        </Button>
      </div>

      <p className="text-xs text-muted-foreground mt-4 text-center">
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
  )
}
