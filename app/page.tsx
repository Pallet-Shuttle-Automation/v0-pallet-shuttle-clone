import { Header } from "@/components/header"
import { Hero } from "@/components/hero"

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
      <Services />
      <FAQ />
      <News />
      <Footer />
    </main>
  )
}
