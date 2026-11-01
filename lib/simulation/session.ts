import { createHmac, timingSafeEqual } from "node:crypto"

export const SESSION_COOKIE = "sim_session"
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 12
export const SIMULATION_HOME = "/palletshuttle/simulation"
export const SIMULATION_LOGIN = "/palletshuttle/simulation/login"

// Deriving the signing key from the password means rotating the password signs everyone out.
const signingKey = () => process.env.SIMULATION_PASSWORD ?? ""

const sign = (value: string, key: string) => createHmac("sha256", key).update(value).digest("base64url")

function safeEqual(a: string, b: string) {
  const bufA = Buffer.from(a)
  const bufB = Buffer.from(b)
  return bufA.length === bufB.length && timingSafeEqual(bufA, bufB)
}

export const isAccessConfigured = () => signingKey().length > 0

export function checkPassword(input: string) {
  const password = signingKey()
  if (!password) return false
  // Hash both sides so the comparison is constant-time regardless of input length.
  return safeEqual(sign(input, "sim-password"), sign(password, "sim-password"))
}

export function createSessionToken() {
  const expiresAt = Date.now() + SESSION_MAX_AGE_SECONDS * 1000
  return `${expiresAt}.${sign(`sim:${expiresAt}`, signingKey())}`
}

export function verifySessionToken(token: string | undefined) {
  const key = signingKey()
  if (!token || !key) return false
  const [expiresAt, signature] = token.split(".")
  if (!expiresAt || !signature || Number(expiresAt) < Date.now()) return false
  return safeEqual(signature, sign(`sim:${expiresAt}`, key))
}

export const sessionCookieOptions = {
  httpOnly: true,
  secure: true,
  // The v0 preview runs inside a cross-site iframe, which only sends SameSite=None cookies.
  sameSite: process.env.NODE_ENV === "production" ? ("lax" as const) : ("none" as const),
  path: "/",
}

export function safeNextPath(next: unknown) {
  if (
    typeof next === "string" &&
    next.startsWith(SIMULATION_HOME) &&
    !next.startsWith(SIMULATION_LOGIN) &&
    !next.includes("//")
  ) {
    return next
  }
  return SIMULATION_HOME
}
