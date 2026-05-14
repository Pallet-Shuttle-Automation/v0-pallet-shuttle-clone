"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader2, CheckCircle } from "lucide-react"

const WEBHOOK_URL = "https://1bcaf15a01cce09eb5651f6e84cefa.19.environment.api.powerplatform.com:443/powerautomate/automations/direct/workflows/0e011d3f37754733847e6048aee3649b/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=bLsmKyhFpAWYjohaNqrETtpYFAK-kyyIPpyFopiMXGc"

export function AffiliateForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    const data = {
      companyName: formData.get("companyName"),
      contactName: formData.get("contactName"),
      phoneNumber: formData.get("phoneNumber"),
      email: formData.get("email"),
      location: formData.get("location"),
      industryServed: formData.get("industryServed"),
      submittedAt: new Date().toISOString(),
      formType: "Affiliate Application"
    }

    try {
      const response = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setIsSuccess(true)
        e.currentTarget.reset()
      } else {
        throw new Error("Failed to submit form")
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
          onClick={() => setIsSuccess(false)} 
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
    </form>
  )
}
