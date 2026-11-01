import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import {
  CreatePresentationForm,
  GeneratePresentationForm,
  PresentationGrid,
} from "@/components/simulation/presentation-library"
import { PptxQuickConvert } from "@/components/simulation/pptx-quick-convert"

export const metadata: Metadata = {
  title: "Slideshow Converter | Simulation",
  description: "Convert PowerPoint, image and video files into in-world slideshows.",
  robots: { index: false, follow: false },
}

export default function SlideshowConverterPage() {
  return (
    <>
      <Header />
      <main className="bg-background">
        <div className="container mx-auto flex flex-col gap-8 px-4 py-10 sm:py-14">
          <div className="flex flex-col gap-3">
            <Link
              href="/simulation"
              className="inline-flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="size-4" aria-hidden="true" /> Command Center
            </Link>
            <h1 className="text-3xl font-bold text-foreground text-balance">Slideshow Converter</h1>
            <p className="max-w-2xl leading-relaxed text-muted-foreground text-pretty">
              Each presentation lives in its own folder with a permanent viewer URL. Paste that URL into an OpenSim
              screen prim&apos;s media and avatars can click the arrows to flip pages — or let it cycle on its own.{" "}
              <Link href="/simulation/guide" className="font-medium text-foreground underline underline-offset-4">
                Read the manual
              </Link>
            </p>
          </div>
          <PptxQuickConvert />
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <GeneratePresentationForm />
            <CreatePresentationForm />
          </div>
          <section aria-labelledby="library-heading" className="flex flex-col gap-4">
            <h2 id="library-heading" className="text-xl font-semibold text-foreground">Presentation folders</h2>
            <PresentationGrid emptyHint="No folders yet — create one above, e.g. “Triumph Simulation”." />
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
