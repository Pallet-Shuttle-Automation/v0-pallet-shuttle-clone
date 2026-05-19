import { NextRequest, NextResponse } from 'next/server'
import { runSpamChecks } from '@/lib/spam-detection'

const WEBHOOK_URL = "https://1bcaf15a01cce09eb5651f6e84cefa.19.environment.api.powerplatform.com:443/powerautomate/automations/direct/workflows/0e011d3f37754733847e6048aee3649b/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=bLsmKyhFpAWYjohaNqrETtpYFAK-kyyIPpyFopiMXGc"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const {
      companyName,
      contactName,
      phoneNumber,
      email,
      location,
      industryServed,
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
        companyName,
        contactName,
        location,
        industryServed,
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
      console.log('[Affiliate Form] Spam submission blocked:', spamResult.reason)
      return NextResponse.json(
        { 
          error: 'Your submission was flagged as potential spam. If this is a mistake, please contact us directly at info@palletshuttle.com.',
          reason: spamResult.reason 
        },
        { status: 403 }
      )
    }

    // Prepare data for PowerAutomate (excluding honeypot and spam-check fields)
    const webhookData = {
      companyName,
      contactName,
      phoneNumber,
      email,
      location,
      industryServed,
      submittedAt: new Date().toISOString(),
      formType: "Affiliate Application"
    }

    // Send to PowerAutomate webhook
    const response = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(webhookData),
    })

    if (!response.ok) {
      throw new Error(`Webhook failed with status: ${response.status}`)
    }

    console.log('[Affiliate Form] Submission successful:', email)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[Affiliate Form] Error:', error)
    return NextResponse.json(
      { error: 'Failed to submit form. Please try again.' },
      { status: 500 }
    )
  }
}
