"use client"

import { usePathname } from "next/navigation"
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3"

export function RecaptchaProvider({
  children,
  siteKey,
}: {
  children: React.ReactNode
  siteKey: string
}) {
  const pathname = usePathname()
  // Simulation pages have no reCAPTCHA-protected forms, so the floating badge is just noise there.
  const hideBadge = pathname?.startsWith("/simulation") ?? false

  if (!siteKey) {
    return <>{children}</>
  }

  return (
    <GoogleReCaptchaProvider
      reCaptchaKey={siteKey}
      scriptProps={{ async: true, defer: true, appendTo: "head" }}
      useRecaptchaNet={false}
    >
      {hideBadge && <style>{".grecaptcha-badge{visibility:hidden!important}"}</style>}
      {children}
    </GoogleReCaptchaProvider>
  )
}
