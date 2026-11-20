import { createHmac, timingSafeEqual } from "node:crypto"

export const TRIUMPH_SESSION_COOKIE = "triumph_session"
export const TRIUMPH_SESSION_MAX_AGE_SECONDS = 60 * 60 * 12
export const TRIUMPH_HOME = "/triumph"
export const TRIUMPH_LOGIN = "/triumph/login"

export const TRIUMPH_USERS = [
  { id: "dave", name: "Dave" },
  { id: "jeff", name: "Jeff" },
  { id: "jon", name: "Jon" },
  { id: "kris", name: "Kris" },
  { id: "steve", name: "Steve" },
] as const

export type TriumphUser = (typeof TRIUMPH_USERS)[number]

// Draft credentials requested for the look-and-feel phase. Replace with per-user passwords before go-live.
const SHARED_PASSWORD = "123456"

const signingKey = () => process.env.TRIUMPH_SESSION_SECRET || process.env.SIMULATION_PASSWORD || ""

const sign = (value: string, key: string) => createHmac("sha256", key).update(value).digest("base64url")

function safeEqual(a: string, b: string) {
  const bufA = Buffer.from(a)
  const bufB = Buffer.from(b)
  return bufA.length === bufB.length && timingSafeEqual(bufA, bufB)
}

export const isTriumphAccessConfigured = () => signingKey().length > 0

export const findTriumphUser = (id: unknown) => TRIUMPH_USERS.find((user) => user.id === id)

export const findTriumphUserByUsername = (username: string) => findTriumphUser(username.trim().toLowerCase())

export function checkTriumphPassword(input: string) {
  return safeEqual(sign(input, "triumph-password"), sign(SHARED_PASSWORD, "triumph-password"))
}

export function createTriumphSessionToken(userId: TriumphUser["id"]) {
  const expiresAt = Date.now() + TRIUMPH_SESSION_MAX_AGE_SECONDS * 1000
  return `${userId}.${expiresAt}.${sign(`triumph:${userId}:${expiresAt}`, signingKey())}`
}

export function readTriumphSessionToken(token: string | undefined): TriumphUser | null {
  const key = signingKey()
  if (!token || !key) return null
  const [userId, expiresAt, signature] = token.split(".")
  const user = findTriumphUser(userId)
  if (!user || !expiresAt || !signature || Number(expiresAt) < Date.now()) return null
  return safeEqual(signature, sign(`triumph:${userId}:${expiresAt}`, key)) ? user : null
}

export const triumphCookieOptions = {
  httpOnly: true,
  secure: true,
  // The v0 preview runs inside a cross-site iframe, which only sends SameSite=None cookies.
  sameSite: process.env.NODE_ENV === "production" ? ("lax" as const) : ("none" as const),
  path: "/triumph",
}

export function safeTriumphNext(next: unknown) {
  if (
    typeof next === "string" &&
    next.startsWith(TRIUMPH_HOME) &&
    !next.startsWith(TRIUMPH_LOGIN) &&
    !next.includes("//")
  ) {
    return next
  }
  return TRIUMPH_HOME
}
