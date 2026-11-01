import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Presentation } from "lucide-react"

export function SimulationHero() {
  return (
    <section className="relative isolate overflow-hidden bg-section-dark text-section-dark-foreground">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/simulation-hero.png"
          alt="AI-driven warehouse simulation: humanoid robots carrying a pallet alongside AMRs, AGV forklifts, a robotic arm, a drone and pallet shuttles in the racking, powered by a glowing AI chip on the back wall"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[65%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-section-dark via-section-dark/75 to-section-dark/10" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-section-dark to-transparent" />
      </div>

      <div className="container mx-auto flex min-h-[560px] flex-col justify-center px-4 py-20 sm:min-h-[620px]">
        <div className="flex max-w-2xl flex-col gap-5">
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
            Simulation / AI digital twin
          </p>
          <h1 className="text-4xl font-bold leading-tight text-balance sm:text-5xl lg:text-6xl">
            Run the warehouse before you build it
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-section-dark-foreground/80 text-pretty sm:text-lg">
            Humanoid robots, AGVs, robotic arms and pallet shuttles on one shared floor, coordinated by AI. Test
            layouts, traffic and throughput in simulation first.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="#library"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
            >
              Browse the library
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/simulation/slides"
              className="inline-flex items-center gap-2 rounded-md border border-section-dark-foreground/30 px-5 py-3 text-sm font-semibold transition-colors hover:bg-section-dark-foreground/10"
            >
              <Presentation className="size-4" aria-hidden="true" />
              Slideshow Converter
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
