import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getPresentation } from "@/lib/simulation/store"
import { SlideViewer } from "@/components/simulation/slide-viewer"
import { isPublished } from "@/lib/simulation/types"
import { isSimulationAuthenticated } from "@/lib/simulation/auth"

export const dynamic = "force-dynamic"

type Props = {
  params: Promise<{ slug: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const deck = await getPresentation(slug)
  return {
    title: deck ? `${deck.title} — Slideshow` : "Slideshow",
    robots: { index: false, follow: false },
  }
}

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)

export default async function SlideshowViewerPage({ params, searchParams }: Props) {
  const [{ slug }, query] = await Promise.all([params, searchParams])
  const deck = await getPresentation(slug)
  if (!deck || (!isPublished(deck) && !(await isSimulationAuthenticated()))) notFound()

  const slide = Number(one(query.slide))
  const interval = Number(one(query.interval))

  return (
    <>
      {/* The root layout's reCAPTCHA provider injects a floating badge; in-world screens must stay clean. */}
      <style>{".grecaptcha-badge{visibility:hidden!important}"}</style>
      <SlideViewer
      initial={deck}
      startIndex={Number.isFinite(slide) && slide > 0 ? slide - 1 : 0}
      autoplay={one(query.auto) !== "0"}
      intervalOverride={Number.isFinite(interval) && interval >= 2 ? Math.min(interval, 600) : undefined}
      sound={one(query.sound) === "1"}
      />
    </>
  )
}
