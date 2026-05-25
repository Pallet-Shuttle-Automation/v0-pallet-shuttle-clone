"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar, ChevronLeft, ChevronRight, Clock } from "lucide-react"
import Link from "next/link"

const articles = [
  {
    slug: "memorial-day-honoring-those-who-served",
    title: "Memorial Day: Honoring Those Who Served",
    excerpt: "On Memorial Day, Pallet Shuttle honors the brave men and women who made the ultimate sacrifice for our freedom. We remember their courage, service, and dedication to our great nation.",
    date: "2025-05-26",
    category: "Company News",
    image: "/images/blog/memorial-day-tribute.jpg",
    readTime: "4 min read",
  },
  {
    slug: "labor-shortages-wood-pallet-repair",
    title: "Labor Shortages Are Crippling Wood Pallet Repair Operations",
    excerpt: "The wood pallet repair industry faces a critical labor crisis affecting CHEP and GMA pallets. Learn why smart plastic and steel pallets with OPEX financing are the game-changer for modern automation.",
    date: "2025-05-22",
    category: "Industry Insights",
    image: "/images/blog/broken-chep-pallet.jpg",
    readTime: "6 min read",
  },
  {
    slug: "take-this-job-and-fork-it-embracing-innovation",
    title: "Take This Job and Fork-IT: Embracing Innovation in the Workplace",
    excerpt: "Pallet Shuttle's Fork-IT AMRs and Automated storage helps reduce forklift labor with \"Dock to Stock\" pallet storage automation.",
    date: "2024-01-15",
    category: "AMR Solutions",
    image: "/images/news/fork-it-agv.png",
    readTime: "5 min read",
  },
  {
    slug: "reduce-redundant-forklift-costs-with-amrs-and-agvs",
    title: "Reduce Redundant Forklift Costs with AMRs and AGVs",
    excerpt: "Warehouse automation is no longer a futuristic concept; it's a present-day necessity for businesses seeking efficiency.",
    date: "2024-01-10",
    category: "Cost Reduction",
    image: "/images/news/equipment-lineup.png",
    readTime: "4 min read",
  },
  {
    slug: "10-clear-signs-its-time-to-automate-your-warehouse",
    title: "10 Clear Signs It's Time to Automate Your Warehouse",
    excerpt: "Warehouse operations are at the heart of supply chain efficiency. However, as markets evolve and customer demands increase...",
    date: "2024-01-05",
    category: "Automation",
    image: "/images/news/10-signs-automate-thumb.png",
    readTime: "6 min read",
  },
  {
    slug: "what-is-a-2d-semi-automated-pallet-shuttle",
    title: "What Is a 2D Semi-Automated Pallet Shuttle?",
    excerpt: "When it comes to warehouse efficiency and storage optimization, businesses are turning to innovative solutions like the 2D Pallet Shuttle.",
    date: "2023-12-28",
    category: "Technology",
    image: "/images/news/warehouse-racking.png",
    readTime: "4 min read",
  },
  {
    slug: "enhancing-e-commerce-fulfillment-using-asrs-automated-solutions",
    title: "Enhancing E-Commerce Fulfillment using ASRS Automated Solutions",
    excerpt: "E-commerce has become one of the fastest-growing sectors in global trade, and with that growth comes increasing fulfillment challenges.",
    date: "2023-12-20",
    category: "E-Commerce",
    image: "/images/news/automation-showcase.png",
    readTime: "5 min read",
  },
  {
    slug: "pallet-shuttle-automation-high-density-storage-solutions",
    title: "Pallet Shuttle Automation High Density Storage Solutions",
    excerpt: "Who We Are and Why It Matters - Warehousing, manufacturing, and logistics operations increasingly rely on cutting-edge technology.",
    date: "2023-12-15",
    category: "Storage",
    image: "/images/news/pallet-shuttle-cart.png",
    readTime: "4 min read",
  },
  {
    slug: "lowering-labor-costs-for-the-modern-warehouse-with-vision-based-agvs",
    title: "Lowering Labor Costs for the Modern Warehouse with Vision Based AGVs",
    excerpt: "Efficiency and flexibility are crucial in today's fast-paced logistics and manufacturing sectors. Vision-based AGVs offer a solution.",
    date: "2023-12-10",
    category: "AGVs",
    image: "/images/news/reach-truck-moveit.png",
    readTime: "4 min read",
  },
  {
    slug: "future-automation-for-smarter-warehousing",
    title: "Future Automation for Smarter Warehousing",
    excerpt: "Warehouse automation and high-density storage solutions powered by Automated Guided Vehicles (AGVs) are transforming logistics.",
    date: "2023-12-05",
    category: "Future Trends",
    image: "/images/news/automated-warehouse-floor.png",
    readTime: "4 min read",
  },
  {
    slug: "smart-storage-decisions-how-pallet-flow-and-pallet-shuttle-compare",
    title: "Smart Storage Decisions: How Pallet Flow And Pallet Shuttle Compare",
    excerpt: "Efficient warehouse management is built on the foundation of reliable storage solutions, particularly high-density pallet storage.",
    date: "2023-11-28",
    category: "Comparison",
    image: "/images/news/manual-vs-automation.png",
    readTime: "5 min read",
  },
  {
    slug: "unlock-more-storage-and-efficiency-with-a-high-density-pallet-shuttle-system",
    title: "Unlock More Storage and Efficiency with a High-Density Pallet Shuttle System",
    excerpt: "The Importance of Efficient Bulk Storage Solutions - Hiring dependable and skilled warehouse forklift drivers is becoming increasingly difficult.",
    date: "2023-11-20",
    category: "Efficiency",
    image: "/images/news/asrs-racking-system.png",
    readTime: "4 min read",
  },
  {
    slug: "push-back-racking-or-pallet-shuttle-systems-how-to-choose",
    title: "Push Back Racking Or Pallet Shuttle Systems? How To Choose",
    excerpt: "Efficient warehouse storage solutions have always been at the forefront of supply chain optimization. With increasing demands...",
    date: "2023-11-15",
    category: "Comparison",
    image: "/images/news/warehouse-transformation.png",
    readTime: "5 min read",
  },
  {
    slug: "pallet-shuttle-or-drive-in-racking-how-to-choose",
    title: "Pallet Shuttle or Drive-In Racking? How to Choose",
    excerpt: "When it comes to modern warehouse operations, efficient storage solutions are critical for optimizing space, reducing costs.",
    date: "2023-11-10",
    category: "Comparison",
    image: "/images/news/pallet-racking-installation.png",
    readTime: "4 min read",
  },
  {
    slug: "how-to-choose-the-right-automated-storage-system",
    title: "How To Choose The Right Automated Storage System",
    excerpt: "Struggling with limited storage space or ineffective warehouse management? Investing in an automated storage system could be the answer.",
    date: "2023-11-05",
    category: "Buying Guide",
    image: "/images/news/robotic-warehouse.png",
    readTime: "5 min read",
  },
  {
    slug: "take-this-job-and-fork-it",
    title: "Take this Job and Fork-IT",
    excerpt: "Revolutionizing Manufacturing and Distribution Operations with Advanced Autonomous Counterbalance AMR Solutions.",
    date: "2023-10-28",
    category: "AMR Solutions",
    image: "/images/news/move-it-pallet-jack.png",
    readTime: "4 min read",
  },
  {
    slug: "augmented-reality-the-future-of-training",
    title: "Augmented Reality the Future of Training",
    excerpt: "The integration of Virtual Reality (VR) and Augmented Reality (AR) into vocational training presents a significant opportunity.",
    date: "2023-10-20",
    category: "Training",
    image: "/images/news/ar-training-interface.png",
    readTime: "4 min read",
  },
]

const ARTICLES_PER_PAGE = 6

export default function NewsPage() {
  const [currentPage, setCurrentPage] = useState(1)
  
  const totalPages = Math.ceil(articles.length / ARTICLES_PER_PAGE)
  const startIndex = (currentPage - 1) * ARTICLES_PER_PAGE
  const endIndex = startIndex + ARTICLES_PER_PAGE
  const currentArticles = articles.slice(startIndex, endIndex)

  const goToPage = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 400, behavior: 'smooth' })
  }

  return (
    <>
      <Header />
      <main>
        <PageHero
          title="Pallet Shuttle News and Warehouse Robotics Trends"
          subtitle="Learn about trends in Pallet Shuttle and Autonomous Warehousing"
          badge="News & Insights"
          ctaText=""
          backgroundImage="/images/robotics-trends.jpg"
        />

        {/* Articles Grid */}
        <section className="py-10 sm:py-16 md:py-24">
          <div className="container mx-auto px-3 sm:px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                {currentArticles.map((article, index) => (
                  <article key={article.slug} className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow group">
                    <Link href={`/news/${article.slug}`} className="block">
                      <div className="aspect-video bg-muted overflow-hidden">
                        {article.image ? (
                          <img 
                            src={article.image} 
                            alt={article.title} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-primary/5">
                            <span className="text-primary/30 text-4xl font-bold">{startIndex + index + 1}</span>
                          </div>
                        )}
                      </div>
                    </Link>
                    <div className="p-4 sm:p-6">
                      <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4 flex-wrap">
                        <span className="text-xs font-medium bg-primary/10 text-primary px-2 sm:px-3 py-1 rounded-full">
                          {article.category}
                        </span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(article.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </span>
                        {article.readTime && (
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {article.readTime}
                          </span>
                        )}
                      </div>
                      <h2 className="text-base sm:text-lg font-semibold text-foreground mb-2 sm:mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                        <Link href={`/news/${article.slug}`}>
                          {article.title}
                        </Link>
                      </h2>
                      <p className="text-muted-foreground text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-3">
                        {article.excerpt}
                      </p>
                      <Link href={`/news/${article.slug}`} className="text-primary hover:underline flex items-center gap-2 text-xs sm:text-sm font-medium group/link">
                        Read More <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover/link:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>

              {/* Pagination */}
              <div className="mt-12 flex items-center justify-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </Button>
                
                <div className="flex items-center gap-1 mx-4">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <Button
                      key={page}
                      variant={currentPage === page ? "default" : "outline"}
                      size="sm"
                      onClick={() => goToPage(page)}
                      className="w-10 h-10"
                    >
                      {page}
                    </Button>
                  ))}
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-1"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>

              {/* Page Info */}
              <p className="text-center text-sm text-muted-foreground mt-4">
                Showing {startIndex + 1}-{Math.min(endIndex, articles.length)} of {articles.length} articles
              </p>
            </div>
          </div>
        </section>

        
      </main>
      <Footer />
    </>
  )
}
