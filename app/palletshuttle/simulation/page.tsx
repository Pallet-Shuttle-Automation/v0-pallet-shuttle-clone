import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, LogOut, Presentation } from "lucide-react"
import { logout } from "./login/actions"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "Simulation Command Center | Pallet Shuttle Automation",
  description: "Central hub for Pallet Shuttle simulation tools, including the slideshow converter for OpenSim in-world screens.",
  alternates: { canonical: "/palletshuttle/simulation" },
  robots: { index: false, follow: false },
}

const TOOLS = [
  {
    href: "/palletshuttle/simulation/slides",
    title: "Slideshow Converter",
    description:
      "Convert PowerPoint decks, images and videos into web slideshows with arrows and auto-cycling, ready to paste into an OpenSim media screen.",
    icon: Presentation,
  },
]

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
                Everything that powers our in-world simulations, in one place.
              </p>
            </div>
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
        </section>

        <section className="container mx-auto px-4 py-10 sm:py-14">
          <h2 className="sr-only">Tools</h2>
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {TOOLS.map((tool) => (
              <li key={tool.href}>
                <Link
                  href={tool.href}
                  className="group flex h-full flex-col gap-4 rounded-lg border border-border bg-card p-5 transition-colors hover:border-accent"
                >
                  <span className="flex size-11 items-center justify-center rounded-md bg-accent text-accent-foreground">
                    <tool.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="flex flex-col gap-1">
                    <span className="text-lg font-semibold text-card-foreground">{tool.title}</span>
                    <span className="text-sm leading-relaxed text-muted-foreground">{tool.description}</span>
                  </span>
                  <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-accent">
                    Open <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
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
