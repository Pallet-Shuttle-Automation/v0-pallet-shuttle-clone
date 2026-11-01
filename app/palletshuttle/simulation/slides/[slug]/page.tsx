import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { DeckEditor } from "@/components/simulation/deck-editor"

export const metadata: Metadata = {
  title: "Edit Presentation | Simulation",
  robots: { index: false, follow: false },
}

export default async function DeckEditorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  return (
    <>
      <Header />
      <main className="bg-background">
        <div className="container mx-auto px-4 py-10 sm:py-14">
          <DeckEditor slug={slug} />
        </div>
      </main>
      <Footer />
    </>
  )
}
