import { NextRequest, NextResponse } from 'next/server'
import { runSpamChecks } from '@/lib/spam-detection'

// You'll need to add your PowerAutomate webhook URL for the contact form here
const CONTACT_WEBHOOK_URL = process.env.CONTACT_WEBHOOK_URL || ""

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const {
      firstName,
      lastName,
      email,
      phone,
      company,
      customerType,
      areaOfInterest,
      message,
      // Honeypot fields
      website,
      faxNumber,
      // Timing validation
      formLoadTimestamp,
      // reCAPTCHA
      recaptchaToken,
    } = body

    // Run spam checks
    const spamResult = await runSpamChecks({
      textFields: {
        firstName,
        lastName,
        company,
        message,
      },
      email,
      honeypotFields: {
        website,
        faxNumber,
      },
      formLoadTimestamp,
      recaptchaToken,
      recaptchaSecretKey: process.env.RECAPTCHA_SECRET_KEY,
    })

    if (spamResult.isSpam) {
      console.log('[Contact Form] Spam submission blocked:', spamResult.reason)
      return NextResponse.json(
        { 
          error: 'Your submission was flagged as potential spam. If this is a mistake, please contact us directly at info@palletshuttle.com.',
          reason: spamResult.reason 
        },
        { status: 403 }
      )
    }

    // Prepare data for webhook (excluding honeypot and spam-check fields)
    const webhookData = {
      firstName,
      lastName,
      name: `${firstName} ${lastName}`.trim(),
      email,
      phone,
      company,
      customerType,
      areaOfInterest,
      message,
      submittedAt: new Date().toISOString(),
      formType: "Contact Form"
    }

    // Send to PowerAutomate webhook if configured
    if (CONTACT_WEBHOOK_URL) {
      const response = await fetch(CONTACT_WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(webhookData),
      })

      if (!response.ok) {
        throw new Error(`Webhook failed with status: ${response.status}`)
      }
    } else {
      console.log('[Contact Form] No webhook URL configured. Submission data:', webhookData)
    }

    console.log('[Contact Form] Submission successful:', email)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[Contact Form] Error:', error)
    return NextResponse.json(
      { error: 'Failed to submit form. Please try again.' },
      { status: 500 }
    )
  }
}
