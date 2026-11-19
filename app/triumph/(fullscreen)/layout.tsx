import type { ReactNode } from "react"
import { redirect } from "next/navigation"
import { TriumphHeader } from "@/components/triumph/triumph-header"
import { TechSupportAgent } from "@/components/triumph/tech-support-agent"
import { getTriumphUser } from "@/lib/triumph/auth"
import { TRIUMPH_LOGIN } from "@/lib/triumph/session"

export default async function TriumphFullscreenLayout({ children }: { children: ReactNode }) {
  const user = await getTriumphUser()
  if (!user) redirect(TRIUMPH_LOGIN)

  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <TriumphHeader />
      <main className="relative min-h-0 flex-1">{children}</main>
      <TechSupportAgent userName={user.name} />
    </div>
  )
}
