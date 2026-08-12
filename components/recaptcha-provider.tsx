"use client"

import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3"

export function RecaptchaProvider({
  children,
  siteKey,
}: {
  children: React.ReactNode
  siteKey: string
}) {
  if (!siteKey) {
    return <>{children}</>
  }

  return (
    <GoogleReCaptchaProvider
      reCaptchaKey={siteKey}
      scriptProps={{ async: false, defer: false, appendTo: "head" }}
      useRecaptchaNet={false}
    >
      {children}
    </GoogleReCaptchaProvider>
  )
}
