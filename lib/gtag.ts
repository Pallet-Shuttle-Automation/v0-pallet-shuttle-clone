// Google Analytics / Google Ads conversion tracking helpers.
//
// The gtag.js loader is added once in app/layout.tsx and powers BOTH:
//   - GA4 (G-Y48B2WY66B): always on. Events below fire as GA4 events.
//   - Google Ads (AW-XXXXXXXXX): on only when NEXT_PUBLIC_GOOGLE_ADS_ID is set.
//     When set, lead/schedule events also fire a direct Ads conversion.
//
// Configure Google Ads with these env vars (Project Settings > Vars):
//   NEXT_PUBLIC_GOOGLE_ADS_ID          e.g. "AW-123456789"
//   NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL  the conversion label, e.g. "abCdEfGhIj"
// Using a single "Submit lead form" conversion action for all lead + schedule
// events keeps management simple; both share the same label.

export const GA_MEASUREMENT_ID = "G-Y48B2WY66B"
export const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID
export const GOOGLE_ADS_LEAD_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL

type GtagParams = Record<string, unknown>

declare global {
  interface Window {
    dataLayer: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

/**
 * Send a raw GA4 event. Safe to call on the server or before gtag loads
 * (it simply no-ops if window.gtag is unavailable).
 */
export function trackEvent(eventName: string, params: GtagParams = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return
  window.gtag("event", eventName, params)
}

/**
 * Fire a direct Google Ads conversion. No-ops unless both the Ads ID and a
 * conversion label are configured. `params` may include value/currency, etc.
 */
export function trackAdsConversion(label?: string, params: GtagParams = {}) {
  const conversionLabel = label || GOOGLE_ADS_LEAD_LABEL
  if (!GOOGLE_ADS_ID || !conversionLabel) return
  if (typeof window === "undefined" || typeof window.gtag !== "function") return
  window.gtag("event", "conversion", {
    send_to: `${GOOGLE_ADS_ID}/${conversionLabel}`,
    ...params,
  })
}

/**
 * Fire the standard GA4 "generate_lead" event when a lead form is submitted,
 * plus the Google Ads lead conversion. `formType` distinguishes forms in GA4.
 */
export function trackLead(formType: string, params: GtagParams = {}) {
  trackEvent("generate_lead", {
    form_type: formType,
    ...params,
  })
  trackAdsConversion()
}

/**
 * Fire when a user opens/schedules via the Calendly discovery call widget.
 * Counts as a lead conversion in Google Ads (shares the lead action).
 */
export function trackScheduleCall(location: string) {
  trackEvent("schedule_call", {
    method: "calendly",
    location,
  })
  trackAdsConversion()
}

/** Fire when a user clicks a phone number link. */
export function trackPhoneClick(location: string) {
  trackEvent("contact_phone_click", { location })
}

/** Fire when a user clicks an email link. */
export function trackEmailClick(location: string) {
  trackEvent("contact_email_click", { location })
}
