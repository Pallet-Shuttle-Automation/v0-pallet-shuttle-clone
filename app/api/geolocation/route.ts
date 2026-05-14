import { NextRequest, NextResponse } from "next/server"

// Map country codes to language codes
const countryToLanguage: Record<string, string> = {
  US: "en",
  CA: "en",
  MX: "es",
  CN: "zh-CN",
  TW: "zh-TW",
  KR: "ko",
  SG: "en", // Singapore - English is official
  MY: "ms",
  VN: "vi",
}

export async function GET(request: NextRequest) {
  // Vercel provides geolocation headers automatically on deployed sites
  const country = request.headers.get("x-vercel-ip-country") || "US"
  const city = request.headers.get("x-vercel-ip-city") || ""
  
  // Map country to default language
  const defaultLanguage = countryToLanguage[country] || "en"
  
  return NextResponse.json({
    country,
    city,
    defaultLanguage,
  })
}
