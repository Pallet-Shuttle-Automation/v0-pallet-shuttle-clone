import { cookies } from "next/headers"
import { NextResponse } from "next/server"
import { SESSION_COOKIE, verifySessionToken } from "./session"

export async function isSimulationAuthenticated() {
  const store = await cookies()
  return verifySessionToken(store.get(SESSION_COOKIE)?.value)
}

export const unauthorizedResponse = () => NextResponse.json({ error: "Unauthorized" }, { status: 401 })
