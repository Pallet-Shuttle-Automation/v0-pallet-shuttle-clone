import Link from "next/link"
import Image from "next/image"
import { Linkedin, Youtube, MapPin, Phone, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 lg:gap-12">
          
          {/* Company Info - Left */}
          <div className="md:col-span-4 lg:col-span-3">
            <Link href="/" className="inline-block mb-5">
              <Image 
                src="/images/logo.png" 
                alt="Pallet Shuttle Automation, LLC Official logo"
                width={180}
                height={54}
                className="h-10 w-auto brightness-0 invert opacity-90"
              />
            </Link>
            <p className="text-background/70 text-sm leading-relaxed mb-5">
              High-density storage and automation solutions for modern warehousing needs.
            </p>
            <div className="flex gap-3">
              <a href="https://x.com/PalletShuttleAS" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-background/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors" aria-label="X">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="https://www.linkedin.com/company/90618864" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-background/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors" aria-label="LinkedIn">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="https://www.youtube.com/@palletshuttleautomationllc" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-background/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors" aria-label="YouTube">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Sitemap - Center */}
          <div className="md:col-span-5 lg:col-span-6">
            <h3 className="font-bold text-sm uppercase tracking-wider mb-4 sm:mb-5 text-center md:text-left">Sitemap</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-2 sm:gap-y-3 gap-x-4 text-center md:text-left">
              <Link href="/" className="text-background/70 hover:text-accent text-sm transition-colors">
                Home
              </Link>
              <Link href="/shuttles" className="text-background/70 hover:text-accent text-sm transition-colors">
                Shuttles
              </Link>
              <Link href="/financing" className="text-background/70 hover:text-accent text-sm transition-colors">
                Financing
              </Link>
              <Link href="/about-us" className="text-background/70 hover:text-accent text-sm transition-colors">
                About
              </Link>
              <Link href="/pik-pods" className="text-background/70 hover:text-accent text-sm transition-colors">
                PiK-Pods
              </Link>
              <Link href="/fork-it" className="text-background/70 hover:text-accent text-sm transition-colors">
                FORK-iT
              </Link>
              <Link href="/affiliates" className="text-background/70 hover:text-accent text-sm transition-colors">
                Affiliates
              </Link>
              <Link href="/applications" className="text-background/70 hover:text-accent text-sm transition-colors">
                Applications
              </Link>
              <Link href="/trak-it" className="text-background/70 hover:text-accent text-sm transition-colors">
                TRAK-IT
              </Link>
              <Link href="/pallet-solutions" className="text-background/70 hover:text-accent text-sm transition-colors">
                Pallet Leasing
              </Link>
              <Link href="/news" className="text-background/70 hover:text-accent text-sm transition-colors">
                News
              </Link>
              <Link href="/warehouse-storage-calculator" className="text-background/70 hover:text-accent text-sm transition-colors">
                Storage Calculator
              </Link>
              <Link href="/rfi" className="text-background/70 hover:text-accent text-sm transition-colors">
                RFI
              </Link>
              <Link href="/contact" className="text-background/70 hover:text-accent text-sm transition-colors">
                Contact
              </Link>
              <Link href="/global-services" className="text-background/70 hover:text-accent text-sm transition-colors">
                Global Services
              </Link>
            </div>
          </div>

          {/* Contact - Right */}
          <div className="md:col-span-3 lg:col-span-3">
            <h3 className="font-bold text-sm uppercase tracking-wider mb-4 sm:mb-5 text-center md:text-left">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0 text-accent mt-0.5" />
                <span className="text-background/70 text-sm leading-relaxed">
                  695 Shady Lane<br />Pulaski, TN 38478
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="w-5 h-5 flex-shrink-0 text-accent" />
                <a href="tel:+16154889934" className="text-background/70 hover:text-accent text-sm transition-colors">
                  (615) 488-9934
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="w-5 h-5 flex-shrink-0 text-accent" />
                <a href="mailto:info@palletshuttle.com" className="text-background/70 hover:text-accent text-sm transition-colors">
                  info@palletshuttle.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container mx-auto px-4 py-4 sm:py-5">
          <div className="flex flex-col items-center gap-3 text-center md:flex-row md:justify-between md:text-left">
            <p className="text-background/50 text-xs order-3 md:order-1">
              &copy; {new Date().getFullYear()} Pallet Shuttle Automation, LLC. All rights reserved.
            </p>
            <p className="text-accent text-sm font-bold uppercase tracking-wide order-1 md:order-2">
              Made in Tennessee
            </p>
            <div className="flex gap-4 sm:gap-6 text-xs text-background/50 order-2 md:order-3">
              <Link href="/privacy" className="hover:text-background transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-background transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
