import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function DigitalTwinSection() {
  return (
    <section
      id="digital-twin"
      className="border-b border-border bg-background scroll-mt-24"
      aria-labelledby="digital-twin-heading"
    >
      <div className="container mx-auto flex flex-col gap-6 px-4 py-12 sm:flex-row sm:items-center sm:justify-between sm:py-16">
        <h2
          id="digital-twin-heading"
          className="text-2xl font-bold text-foreground text-balance sm:max-w-2xl sm:text-4xl"
        >
          See your vision come to life in our Digital Twin environment
        </h2>
        <Link
          href="#library"
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-md bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90 sm:self-auto"
        >
          Explore the library
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
