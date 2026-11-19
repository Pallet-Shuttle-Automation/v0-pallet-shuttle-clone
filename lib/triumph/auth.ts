import { cookies } from "next/headers"
import { TRIUMPH_SESSION_COOKIE, readTriumphSessionToken } from "./session"

export async function getTriumphUser() {
  const store = await cookies()
  return readTriumphSessionToken(store.get(TRIUMPH_SESSION_COOKIE)?.value)
}
