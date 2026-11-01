import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const STEPS = [
  {
    title: "Model your site",
    body: "We rebuild your building footprint, racking, docks and clear heights as a to-scale 3D twin.",
  },
  {
    title: "Add the robotics",
    body: "Drop in pallet shuttles, AGVs, humanoid robots and picking cells, each with real speeds and handoffs.",
  },
  {
    title: "Simulate with AI",
    body: "AI runs your order profiles through the twin to expose traffic jams, idle time and true throughput.",
  },
  {
    title: "Build with confidence",
    body: "The validated twin becomes the blueprint for installation, so the real warehouse performs as simulated.",
  },
]

export function DigitalTwinSection() {
  return (
    <section
      id="digital-twin"
      className="border-b border-border bg-background scroll-mt-24"
      aria-labelledby="digital-twin-heading"
    >
      <div className="container mx-auto flex flex-col gap-10 px-4 py-12 sm:py-16">
        <div className="flex flex-col gap-3 lg:max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">Digital twin</p>
          <h2 id="digital-twin-heading" className="text-2xl font-bold text-foreground text-balance sm:text-4xl">
            Build your future warehouse as a digital twin
          </h2>
          <p className="leading-relaxed text-muted-foreground text-pretty">
            Before steel goes up, we build an exact virtual copy of your warehouse. Every rack, shuttle and robot
            runs in the twin first, so you can see how the real thing will perform.
          </p>
        </div>

        <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-border bg-muted">
          <Image
            src="/images/simulation-digital-twin.png"
            alt="Split view of a warehouse: on the left, the real floor with pallet shuttles, AGVs and humanoid robots; on the right, its matching holographic digital twin"
            fill
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="object-cover"
          />
          <span className="absolute left-3 top-3 rounded-md bg-section-dark/80 px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-section-dark-foreground">
            Physical
          </span>
          <span className="absolute right-3 top-3 rounded-md bg-section-dark/80 px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-section-dark-foreground">
            Digital twin
          </span>
        </div>

        <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <li key={step.title} className="flex flex-col gap-2 border-t border-border pt-4">
              <span className="font-mono text-xs text-accent">Step {index + 1}</span>
              <h3 className="text-base font-semibold text-foreground">{step.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>

        <div>
          <Link
            href="#library"
            className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
          >
            See it in the simulation library
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
