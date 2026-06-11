import { NextRequest, NextResponse } from 'next/server'
import { runSpamChecks } from '@/lib/spam-detection'

const CONTACT_WEBHOOK_URL = "https://8dd3a877e4c7ee18a276355e1468b4.1e.environment.api.powerplatform.com:443/powerautomate/automations/direct/workflows/687f6e2340bf41a7b29d0a010343cfbb/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=Mf1RQPa-tcvh9z0sg7tMkDARcCCgV5P4M6qX_7hypI8"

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

    // Send to PowerAutomate webhook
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
