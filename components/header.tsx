"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, Phone, ChevronDown, Globe, Calendar, ArrowRight, Calculator } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LanguageTranslator } from "@/components/language-translator"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

const navItems = [
  { label: "About", href: "/about-us" },
  { label: "4D Shuttles", href: "/shuttles" },
  { label: "TRAK-IT", href: "/trak-it" },
  { label: "FORK-iT", href: "/fork-it" },
  { label: "PiK-Pods", href: "/pik-pods" },
  { label: "Applications", href: "/applications" },
  { label: "News", href: "/news", isMegaMenu: true },
  { label: "Financing", href: "/financing" },
]

const recentArticles = [
  {
    slug: "memorial-day-honoring-those-who-served",
    title: "Memorial Day: Honoring Those Who Served",
    date: "2025-05-26",
    category: "Company News",
    image: "/images/blog/memorial-day-tribute.jpg",
  },
  {
    slug: "labor-shortages-wood-pallet-repair",
    title: "Labor Shortages Are Crippling Wood Pallet Repair Operations",
    date: "2025-05-22",
    category: "Industry Insights",
    image: "/images/blog/broken-chep-pallet.jpg",
  },
  {
    slug: "take-this-job-and-fork-it-embracing-innovation",
    title: "Take This Job and Fork-IT: Embracing Innovation",
    date: "2024-01-15",
    category: "AMR Solutions",
    image: "/images/news/fork-it-agv.png",
  },
  {
    slug: "reduce-redundant-forklift-costs-with-amrs-and-agvs",
    title: "Reduce Redundant Forklift Costs with AMRs and AGVs",
    date: "2024-01-10",
    category: "Cost Reduction",
    image: "/images/news/equipment-lineup.png",
  },
  {
    slug: "10-clear-signs-its-time-to-automate-your-warehouse",
    title: "10 Clear Signs It&apos;s Time to Automate Your Warehouse",
    date: "2024-01-05",
    category: "Automation",
    image: "/images/news/10-signs-automate-thumb.png",
  },
]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="w-full sticky top-0 z-50">
      {/* Top Bar - Blue */}
      <div className="bg-primary text-primary-foreground py-1.5 sm:py-2 px-2 sm:px-4">
        <div className="container mx-auto flex items-center justify-between text-xs sm:text-sm">
          <Link href="/global-services" className="hidden md:flex items-center gap-2 hover:opacity-80 font-semibold notranslate ml-6 lg:ml-10" translate="no">
            <Globe className="h-4 w-4" />
            <span>Global Sourcing</span>
          </Link>
          <div className="flex items-center gap-2 sm:gap-4">
            <a
              href="https://www.linkedin.com/company/90618864"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80"
              aria-label="LinkedIn"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a
              href="https://x.com/PalletShuttleAS"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80"
              aria-label="X"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a
              href="https://www.youtube.com/@palletshuttleautomationllc"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80"
              aria-label="YouTube"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
            <div className="border-l border-primary-foreground/30 pl-2 sm:pl-4">
              <LanguageTranslator />
            </div>
          </div>

          {/* Storage Space Calculator CTA */}
          <Link
            href="/warehouse-storage-calculator"
            className="storage-calc-cta group relative flex items-center gap-1.5 overflow-hidden rounded-full border-2 border-storage-calc-foreground/80 bg-storage-calc px-3 py-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wide text-storage-calc-foreground shadow-md transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-storage-calc-foreground/60"
          >
            <Calculator className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden sm:inline">Storage Space Calculator</span>
            <span className="sm:hidden">Calculator</span>
          </Link>

          <a href="tel:+16154889934" className="flex items-center gap-1.5 hover:opacity-80 mr-6 lg:mr-10">
            <Phone className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">(615)-488-9934</span>
            <span className="sm:hidden">Call</span>
          </a>
        </div>
      </div>

      {/* Main Navigation - White */}
      <nav className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center">
              <Image 
                src="/images/logo.png" 
                alt="Pallet Shuttle Automation, LLC Official logo"
                width={240}
                height={72}
                className="h-14 w-auto"
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden xl:flex items-center gap-4 2xl:gap-6 notranslate ml-6 mr-4 xl:mr-8" translate="no">
              {navItems.map((item) => (
                item.isMegaMenu ? (
                  /* News Mega Menu */
                  <NavigationMenu key={item.label} viewport={false}>
                    <NavigationMenuList>
                      <NavigationMenuItem>
                        <Link href={item.href} legacyBehavior passHref>
                          <NavigationMenuTrigger className="text-xs xl:text-sm font-bold uppercase tracking-wide text-foreground hover:text-primary bg-transparent hover:bg-transparent data-[state=open]:bg-transparent px-0 h-auto">
                            {item.label}
                          </NavigationMenuTrigger>
                        </Link>
                        <NavigationMenuContent>
                          <div className="w-[600px] p-4">
                            <div className="flex items-center justify-between mb-4 pb-3 border-b border-border">
                              <h3 className="text-sm font-semibold text-foreground">Latest News</h3>
                              <Button asChild variant="ghost" size="sm" className="text-primary hover:text-primary/80">
                                <Link href="/news" className="flex items-center gap-1">
                                  View All News <ArrowRight className="w-3 h-3" />
                                </Link>
                              </Button>
                            </div>
                            <div className="max-h-[400px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-muted-foreground/20 scrollbar-track-transparent">
                              <div className="grid gap-4">
                                {recentArticles.map((article) => (
                                  <NavigationMenuLink key={article.slug} asChild>
                                    <Link
                                      href={`/news/${article.slug}`}
                                      className="flex items-start gap-4 p-2 rounded-lg hover:bg-muted transition-colors group/article"
                                    >
                                      <div className="w-56 h-40 rounded-md overflow-hidden flex-shrink-0 bg-muted">
                                        <img
                                          src={article.image}
                                          alt={article.title}
                                          className="w-full h-full object-cover"
                                        />
                                      </div>
                                      <div className="flex-1 min-w-0 py-2">
                                        <p className="text-base font-medium text-foreground line-clamp-2 group-hover/article:text-primary transition-colors">
                                          {article.title}
                                        </p>
                                        <div className="flex items-center gap-2 mt-3">
                                          <span className="text-xs text-primary/80 font-medium">{article.category}</span>
                                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                                            <Calendar className="w-3 h-3" />
                                            {new Date(article.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                          </span>
                                        </div>
                                      </div>
                                    </Link>
                                  </NavigationMenuLink>
                                ))}
                              </div>
                            </div>
                            <div className="mt-4 pt-3 border-t border-border">
                              <Button asChild className="w-full">
                                <Link href="/news">
                                  See All News
                                </Link>
                              </Button>
                            </div>
                          </div>
                        </NavigationMenuContent>
                      </NavigationMenuItem>
                    </NavigationMenuList>
                  </NavigationMenu>
                ) : (
                  <div key={item.label} className="relative group">
                    <Link 
                      href={item.href} 
                      className="text-xs xl:text-sm font-bold uppercase tracking-wide text-foreground hover:text-primary transition-colors flex items-center gap-1 whitespace-nowrap"
                    >
                      {item.label}
                      {item.submenu && <ChevronDown className="w-3 h-3" />}
                    </Link>
                    {item.submenu && (
                      <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                        <div className="bg-card border border-border rounded-lg shadow-lg py-2 min-w-[200px]">
                          {item.submenu.map((subitem) => (
                            <Link
                              key={subitem.label}
                              href={subitem.href}
                              className="block px-4 py-2 text-sm text-foreground hover:bg-muted transition-colors"
                            >
                              {subitem.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )
              ))}
              
              {/* Contact Link */}
              <Link 
                href="/contact" 
                className="text-xs xl:text-sm font-bold uppercase tracking-wide text-foreground hover:text-primary transition-colors whitespace-nowrap"
              >
                Contact
              </Link>
            </div>



            {/* Mobile Menu Button */}
            <button
              className="xl:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="xl:hidden pt-4 pb-2 border-t mt-4">
              <div className="flex flex-col gap-3 notranslate" translate="no">
                <Link
                  href="/warehouse-storage-calculator"
                  onClick={() => setIsMenuOpen(false)}
                  className="storage-calc-cta group relative flex items-center justify-center gap-2 overflow-hidden rounded-full border-2 border-storage-calc-foreground/80 bg-storage-calc px-4 py-2.5 text-sm font-bold uppercase tracking-wide text-storage-calc-foreground shadow-md transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-storage-calc-foreground/60"
                >
                  <Calculator className="h-4 w-4 shrink-0" />
                  Storage Space Calculator
                </Link>
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="text-sm font-bold uppercase tracking-wide text-foreground hover:text-primary transition-colors py-1"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/news"
                  className="text-sm font-bold uppercase tracking-wide text-foreground hover:text-primary transition-colors py-1"
                  onClick={() => setIsMenuOpen(false)}
                >
                  News
                </Link>
                <Link
                  href="/contact"
                  className="text-sm font-bold uppercase tracking-wide text-foreground hover:text-primary transition-colors py-1"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Contact
                </Link>

              </div>
            </div>
          )}
        </div>
      </nav>

      
    </header>
  )
}
