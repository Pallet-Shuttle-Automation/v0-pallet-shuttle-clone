import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { TrakItSection } from "@/components/trak-it-section"
import { Solutions } from "@/components/solutions"
import { Services } from "@/components/services"
import { FAQ } from "@/components/faq"
import { News } from "@/components/news"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Solutions />
      <TrakItSection />
      <Services />
      <FAQ />
      <News />
      <Footer />
    </main>
  )
}
