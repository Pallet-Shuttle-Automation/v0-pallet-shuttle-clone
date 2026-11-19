"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import {
  TRIUMPH_LOGIN,
  TRIUMPH_SESSION_COOKIE,
  TRIUMPH_SESSION_MAX_AGE_SECONDS,
  checkTriumphPassword,
  createTriumphSessionToken,
  findTriumphUserByUsername,
  isTriumphAccessConfigured,
  safeTriumphNext,
  triumphCookieOptions,
} from "@/lib/triumph/session"

export type TriumphLoginState = { error?: string; username?: string }

export async function triumphLogin(_prev: TriumphLoginState, formData: FormData): Promise<TriumphLoginState> {
  const username = String(formData.get("username") ?? "").slice(0, 64)
  const password = String(formData.get("password") ?? "")
  const next = safeTriumphNext(formData.get("next"))

  if (!username.trim() || !password) return { error: "Enter your username and password.", username }
  if (!isTriumphAccessConfigured()) return { error: "Sign-in isn't configured on this server yet.", username }

  const user = findTriumphUserByUsername(username)
  // Check the password even for unknown users so both failures look and take the same.
  const passwordOk = checkTriumphPassword(password)
  if (!user || !passwordOk) {
    // Slow down brute-force guessing.
    await new Promise((resolve) => setTimeout(resolve, 800))
    return { error: "Incorrect username or password.", username }
  }

  const store = await cookies()
  store.set(TRIUMPH_SESSION_COOKIE, createTriumphSessionToken(user.id), {
    ...triumphCookieOptions,
    maxAge: TRIUMPH_SESSION_MAX_AGE_SECONDS,
  })
  redirect(next)
}

export async function triumphLogout() {
  const store = await cookies()
  store.set(TRIUMPH_SESSION_COOKIE, "", { ...triumphCookieOptions, maxAge: 0 })
  redirect(TRIUMPH_LOGIN)
}
