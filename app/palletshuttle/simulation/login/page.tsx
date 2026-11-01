import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { LoginForm } from "@/components/simulation/login-form"
import { isSimulationAuthenticated } from "@/lib/simulation/auth"
import { safeNextPath } from "@/lib/simulation/session"

export const metadata: Metadata = {
  title: "Sign in | Simulation | Pallet Shuttle Automation",
  robots: { index: false, follow: false },
}

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }

export default async function SimulationLoginPage({ searchParams }: Props) {
  const query = await searchParams
  const next = safeNextPath(Array.isArray(query.next) ? query.next[0] : query.next)

  if (await isSimulationAuthenticated()) redirect(next)

  return (
    <>
      <Header />
      <main className="bg-background">
        <section className="bg-section-dark text-section-dark-foreground">
          <div className="container mx-auto flex flex-col gap-3 px-4 py-12 sm:py-16">
            <p className="font-mono text-xs uppercase tracking-widest text-section-dark-foreground/70">Simulation</p>
            <h1 className="text-3xl font-bold text-balance sm:text-4xl">Command Center</h1>
            <p className="max-w-2xl leading-relaxed text-section-dark-foreground/80 text-pretty">
              This area is restricted. Enter the team password to continue.
            </p>
          </div>
        </section>

        <section className="container mx-auto px-4 py-10 sm:py-14">
          <div className="mx-auto flex max-w-sm flex-col gap-6 rounded-lg border border-border bg-card p-6 text-card-foreground">
            <h2 className="text-lg font-semibold">Sign in</h2>
            <LoginForm next={next} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
