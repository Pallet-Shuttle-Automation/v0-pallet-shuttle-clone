import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, LogOut, MonitorPlay, Presentation } from "lucide-react"
import { logout } from "./login/actions"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SimulationHero } from "@/components/simulation/simulation-hero"
import { DigitalTwinSection } from "@/components/simulation/digital-twin-section"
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
        <SimulationHero />

        <div className="border-b border-border bg-card">
          <div className="container mx-auto flex flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <MonitorPlay className="size-5 text-accent" aria-hidden="true" />
              <p className="text-sm font-semibold text-card-foreground">Simulation Command Center</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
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
                  className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm font-medium text-card-foreground transition-colors hover:bg-muted"
                >
                  <LogOut className="size-4" aria-hidden="true" />
                  Sign out
                </button>
              </form>
            </div>
          </div>
        </div>

        <DigitalTwinSection />

        <section
          id="library"
          className="container mx-auto flex scroll-mt-24 flex-col gap-8 px-4 py-12 sm:py-16"
          aria-labelledby="library-heading"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-2">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">Library</p>
              <h2 id="library-heading" className="text-2xl font-bold text-foreground text-balance sm:text-3xl">
                Pick a simulation to launch
              </h2>
            </div>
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
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-md bg-section-dark/80 px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-section-dark-foreground">
                      <MonitorPlay className="size-3.5" aria-hidden="true" />
                      {simulation.launchUrl ? "Ready to launch" : "Coming soon"}
                    </span>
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

        <section className="bg-section-dark text-section-dark-foreground" aria-labelledby="converter-heading">
          <div className="container mx-auto flex flex-col gap-8 px-4 py-12 md:flex-row md:items-center md:gap-12 md:py-16">
            <div className="relative aspect-video w-full overflow-hidden rounded-lg md:w-1/2">
              <Image
                src="https://fxco88weewbc4yos.public.blob.vercel-storage.com/hero/pallet-shuttle-hero-poster.png"
                alt="4D pallet shuttle carrying a pallet inside a high-density rack"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-4 md:w-1/2">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">In-world screens</p>
              <h2 id="converter-heading" className="text-2xl font-bold text-balance sm:text-3xl">
                Put your deck on the screen inside the simulation
              </h2>
              <p className="leading-relaxed text-section-dark-foreground/80 text-pretty">
                Upload a presentation and the converter turns it into slides that play on OpenSim screens, so visitors
                get the pitch while they watch the shuttle work.
              </p>
              <div>
                <Link
                  href="/simulation/slides"
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
                >
                  <Presentation className="size-4" aria-hidden="true" />
                  Open Slideshow Converter
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
