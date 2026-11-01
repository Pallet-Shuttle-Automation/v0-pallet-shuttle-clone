import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ExternalLink } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SIMULATIONS, getSimulation } from "@/lib/simulation/catalog"

export function generateStaticParams() {
  return SIMULATIONS.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const simulation = getSimulation(slug)
  return {
    title: simulation ? `${simulation.title} Simulation` : "Simulation",
    robots: { index: false, follow: false },
  }
}

export default async function SimulationDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const simulation = getSimulation(slug)
  if (!simulation) notFound()

  return (
    <>
      <Header />
      <main className="bg-background">
        <div className="container mx-auto flex max-w-4xl flex-col gap-6 px-4 py-10">
          <Link
            href="/simulation"
            className="inline-flex w-fit items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to library
          </Link>

          <div className="relative aspect-video overflow-hidden rounded-lg border border-border bg-muted">
            <Image
              src={simulation.image || "/placeholder.svg"}
              alt={`${simulation.title} simulation preview`}
              fill
              priority
              sizes="(min-width: 896px) 896px, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex flex-col gap-2">
              <h1 className="text-3xl font-bold text-foreground text-balance">{simulation.title}</h1>
              <p className="max-w-2xl leading-relaxed text-muted-foreground text-pretty">{simulation.description}</p>
            </div>
            {simulation.launchUrl ? (
              <a
                href={simulation.launchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
              >
                Launch simulation
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            ) : (
              <span className="inline-flex shrink-0 items-center rounded-md border border-border px-4 py-2 text-sm text-muted-foreground">
                Launch link coming soon
              </span>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
