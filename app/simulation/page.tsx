import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, LogOut, Presentation } from "lucide-react"
import { logout } from "./login/actions"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SIMULATIONS } from "@/lib/simulation/catalog"

export const metadata: Metadata = {
  title: "Simulation Command Center",
  description: "Library of Pallet Shuttle in-world simulations and the slideshow converter for OpenSim screens.",
  alternates: { canonical: "/simulation" },
  robots: { index: false, follow: false },
}

export default function SimulationHubPage() {
  return (
    <>
      <Header />
      <main className="bg-background">
        <section className="bg-section-dark text-section-dark-foreground">
          <div className="container mx-auto flex flex-col gap-6 px-4 py-12 sm:flex-row sm:items-end sm:justify-between sm:py-16">
            <div className="flex flex-col gap-3">
              <p className="font-mono text-xs uppercase tracking-widest text-section-dark-foreground/70">Simulation</p>
              <h1 className="text-3xl font-bold text-balance sm:text-4xl">Command Center</h1>
              <p className="max-w-2xl leading-relaxed text-section-dark-foreground/80 text-pretty">
                Pick a simulation to launch, or convert a deck for an in-world screen.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/simulation/slides"
                className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
              >
                <Presentation className="size-4" aria-hidden="true" />
                Slideshow Converter
              </Link>
              <form action={logout}>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-md border border-section-dark-foreground/30 px-3 py-2 text-sm font-medium transition-colors hover:bg-section-dark-foreground/10"
                >
                  <LogOut className="size-4" aria-hidden="true" />
                  Sign out
                </button>
              </form>
            </div>
          </div>
        </section>

        <section className="container mx-auto flex flex-col gap-6 px-4 py-10 sm:py-14" aria-labelledby="library-heading">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="library-heading" className="text-xl font-semibold text-foreground">
              Simulation Library
            </h2>
            <p className="text-sm text-muted-foreground">{SIMULATIONS.length} simulations</p>
          </div>
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {SIMULATIONS.map((simulation) => (
              <li key={simulation.slug}>
                <Link
                  href={`/simulation/library/${simulation.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-accent"
                >
                  <div className="relative aspect-video bg-muted">
                    <Image
                      src={simulation.image || "/placeholder.svg"}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-5">
                    <span className="text-lg font-semibold text-card-foreground">{simulation.title}</span>
                    <span className="text-sm leading-relaxed text-muted-foreground">{simulation.summary}</span>
                    <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-medium text-accent">
                      View simulation
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  )
}
