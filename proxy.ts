import { NextResponse, type NextRequest } from "next/server"
import { SESSION_COOKIE, SIMULATION_LOGIN, verifySessionToken } from "@/lib/simulation/session"

export function proxy(request: NextRequest) {
  if (verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value)) {
    return NextResponse.next()
  }
  const loginUrl = new URL(SIMULATION_LOGIN, request.url)
  loginUrl.searchParams.set("next", request.nextUrl.pathname + request.nextUrl.search)
  return NextResponse.redirect(loginUrl)
}

// The public viewer (/simulation/view/*) and the login page are intentionally excluded.
export const config = {
  matcher: ["/simulation", "/simulation/slides/:path*", "/simulation/library/:path*", "/simulation/guide"],
}
