// Google Analytics / Google Ads conversion tracking helpers.
//
// The GA4 tag (G-Y48B2WY66B) is loaded once in app/layout.tsx. These helpers
// fire well-named GA4 events at each conversion point. Mark them as key events
// in GA4 (Admin > Events) and import them into Google Ads as conversions.

export const GA_MEASUREMENT_ID = "G-Y48B2WY66B"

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
 * Fire the standard GA4 "generate_lead" event when a lead form is submitted.
 * `formType` lets you distinguish which form converted in reports.
 */
export function trackLead(formType: string, params: GtagParams = {}) {
  trackEvent("generate_lead", {
    form_type: formType,
    ...params,
  })
}

/** Fire when a user opens/schedules via the Calendly discovery call widget. */
export function trackScheduleCall(location: string) {
  trackEvent("schedule_call", {
    method: "calendly",
    location,
  })
}

/** Fire when a user clicks a phone number link. */
export function trackPhoneClick(location: string) {
  trackEvent("contact_phone_click", { location })
}

/** Fire when a user clicks an email link. */
export function trackEmailClick(location: string) {
  trackEvent("contact_email_click", { location })
}
