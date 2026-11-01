"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE_SECONDS,
  SIMULATION_LOGIN,
  checkPassword,
  createSessionToken,
  isAccessConfigured,
  safeNextPath,
  sessionCookieOptions,
} from "@/lib/simulation/session"

export type LoginState = { error?: string }

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const password = String(formData.get("password") ?? "")
  const next = safeNextPath(formData.get("next"))

  if (!isAccessConfigured()) {
    return { error: "Access hasn't been configured yet. Set SIMULATION_PASSWORD in the project." }
  }
  if (!checkPassword(password)) {
    // Slow down brute-force guessing of the shared password.
    await new Promise((resolve) => setTimeout(resolve, 800))
    return { error: "That password is incorrect." }
  }

  const store = await cookies()
  store.set(SESSION_COOKIE, createSessionToken(), {
    ...sessionCookieOptions,
    maxAge: SESSION_MAX_AGE_SECONDS,
  })
  redirect(next)
}

export async function logout() {
  const store = await cookies()
  store.set(SESSION_COOKIE, "", { ...sessionCookieOptions, maxAge: 0 })
  redirect(SIMULATION_LOGIN)
}
