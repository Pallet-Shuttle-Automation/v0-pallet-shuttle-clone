"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader2, CheckCircle } from "lucide-react"
import { useGoogleReCaptcha } from "react-google-recaptcha-v3"

export function AffiliateForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formLoadTimestamp, setFormLoadTimestamp] = useState<number>(0)
  const { executeRecaptcha } = useGoogleReCaptcha()

  // Set form load timestamp for timing validation
  useEffect(() => {
    setFormLoadTimestamp(Date.now())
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
        recaptchaToken = await executeRecaptcha('affiliate_form')
      } catch (err) {
        console.error('reCAPTCHA error:', err)
      }
    }

    const data = {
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
      // reCAPTCHA
      recaptchaToken,
    }

    try {
      const response = await fetch('/api/affiliate', {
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
        setFormLoadTimestamp(Date.now()) // Reset timestamp for potential resubmission
      } else if (response.status === 403) {
        // Spam detected
        setError(result.error || "Your submission was flagged. Please contact us directly at info@palletshuttle.com.")
      } else {
        throw new Error(result.error || "Failed to submit form")
      }
    } catch (err) {
      setError("There was an error submitting your application. Please try again or contact us directly.")
      console.error("Form submission error:", err)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSuccess) {
    return (
      <div className="bg-card rounded-xl p-6 sm:p-8 border border-border shadow-sm text-center">
        <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-8 h-8 text-accent" />
        </div>
        <h3 className="text-2xl font-bold text-foreground mb-4">Application Submitted!</h3>
        <p className="text-muted-foreground mb-6">
          Thank you for your interest in our affiliate program. Our team will review your application and get back to you within 48 hours.
        </p>
        <Button 
          onClick={() => {
            setIsSuccess(false)
            setFormLoadTimestamp(Date.now())
          }} 
          variant="outline"
        >
          Submit Another Application
        </Button>
      </div>
    )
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
