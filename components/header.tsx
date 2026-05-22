"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, Phone, ChevronDown, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LanguageTranslator } from "@/components/language-translator"

const navItems = [
  { label: "About", href: "/about-us" },
  { label: "Shuttles", href: "/shuttles" },
  { label: "AGV", href: "/agv" },
  { label: "TRAK-IT", href: "/trak-it" },
  { label: "Pallet Leasing", href: "/pallet-leasing" },
  { label: "Applications", href: "/applications" },
  { label: "Financing", href: "/financing" },
  { label: "Affiliates", href: "/affiliates" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="w-full sticky top-0 z-50">
      {/* Top Bar - Blue */}
      <div className="bg-primary text-primary-foreground py-1.5 sm:py-2 px-2 sm:px-4">
        <div className="container mx-auto flex items-center justify-between text-xs sm:text-sm">
          <Link href="/global-services" className="hidden md:flex items-center gap-2 hover:opacity-80 font-semibold notranslate" translate="no">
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
          <a href="tel:+16154889934" className="flex items-center gap-1.5 hover:opacity-80">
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
                width={200}
                height={60}
                className="h-12 w-auto"
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-4 xl:gap-6 notranslate" translate="no">
              {navItems.map((item) => (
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
              ))}
            </div>

            <div className="hidden lg:block notranslate" translate="no">
              <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs xl:text-sm whitespace-nowrap">
                <Link href="/warehouse-storage-calculator">Storage Calculator</Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="lg:hidden pt-4 pb-2 border-t mt-4">
              <div className="flex flex-col gap-3 notranslate" translate="no">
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
                <Button asChild className="w-full sm:w-fit mt-2 bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Link href="/warehouse-storage-calculator" onClick={() => setIsMenuOpen(false)}>Storage Calculator</Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>

      
    </header>
  )
}
