import type { ReactNode } from "react"
import { redirect } from "next/navigation"
import { TriumphHeader } from "@/components/triumph/triumph-header"
import { StatusBar } from "@/components/triumph/status-bar"
import { TechSupportAgent } from "@/components/triumph/tech-support-agent"
import { UserGreeting } from "@/components/triumph/user-greeting"
import { getTriumphUser } from "@/lib/triumph/auth"
import { TRIUMPH_LOGIN } from "@/lib/triumph/session"

export default async function TriumphDashboardLayout({ children }: { children: ReactNode }) {
  const user = await getTriumphUser()
  if (!user) redirect(TRIUMPH_LOGIN)

  return (
    <div className="flex min-h-dvh flex-col">
      <TriumphHeader />
      <StatusBar />
      <main className="flex-1 px-4 py-6 pb-24 md:px-6">
        <UserGreeting name={user.name} />
        {children}
      </main>
      <TechSupportAgent userName={user.name} />
    </div>
  )
}
