"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import {
  TRIUMPH_LOGIN,
  TRIUMPH_SESSION_COOKIE,
  TRIUMPH_SESSION_MAX_AGE_SECONDS,
  checkTriumphPassword,
  createTriumphSessionToken,
  findTriumphUser,
  isTriumphAccessConfigured,
  safeTriumphNext,
  triumphCookieOptions,
} from "@/lib/triumph/session"

export type TriumphLoginState = { error?: string; userId?: string }

export async function triumphLogin(_prev: TriumphLoginState, formData: FormData): Promise<TriumphLoginState> {
  const userId = String(formData.get("user") ?? "")
  const password = String(formData.get("password") ?? "")
  const next = safeTriumphNext(formData.get("next"))
  const user = findTriumphUser(userId)

  if (!user) return { error: "Choose who is signing in.", userId }
  if (!isTriumphAccessConfigured()) return { error: "Sign-in isn't configured on this server yet.", userId }
  if (!checkTriumphPassword(password)) {
    // Slow down brute-force guessing.
    await new Promise((resolve) => setTimeout(resolve, 800))
    return { error: "That password is incorrect.", userId }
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
