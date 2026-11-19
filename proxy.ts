import { NextResponse, type NextRequest } from "next/server"
import { SESSION_COOKIE, SIMULATION_LOGIN, verifySessionToken } from "@/lib/simulation/session"
import { TRIUMPH_LOGIN, TRIUMPH_SESSION_COOKIE, readTriumphSessionToken } from "@/lib/triumph/session"

function redirectToLogin(request: NextRequest, loginPath: string) {
  const loginUrl = new URL(loginPath, request.url)
  loginUrl.searchParams.set("next", request.nextUrl.pathname + request.nextUrl.search)
  return NextResponse.redirect(loginUrl)
}

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/triumph")) {
    if (readTriumphSessionToken(request.cookies.get(TRIUMPH_SESSION_COOKIE)?.value)) return NextResponse.next()
    return redirectToLogin(request, TRIUMPH_LOGIN)
  }

  if (verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value)) {
    return NextResponse.next()
  }
  return redirectToLogin(request, SIMULATION_LOGIN)
}

// The public viewer (/simulation/view/*) and both login pages are intentionally excluded.
export const config = {
  matcher: [
    "/simulation",
    "/simulation/slides/:path*",
    "/simulation/library/:path*",
    "/simulation/guide",
    "/triumph",
    "/triumph/shuttles/:path*",
  ],
}
