import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { FloatingCTA } from '@/components/floating-cta'
import { RecaptchaProvider } from '@/components/recaptcha-provider'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: 'Pallet Shuttle Official Site | ASRS & Automated Racking Solutions',
    template: '%s | Pallet Shuttle Automation',
  },
  description: 'Increase your storage space and reduce redundant labor costs with 4D Fully and Semi Automated Pallet Shuttle Systems. High-density storage, dock to stock solutions, and autonomous transfer technology.',
  keywords: ['pallet shuttle', 'warehouse automation', 'ASRS', 'automated storage', 'AGV', 'AMR', 'high density storage', 'dock to stock', 'warehouse robotics', '4D shuttle system'],
  authors: [{ name: 'Pallet Shuttle Automation' }],
  creator: 'Pallet Shuttle Automation',
  publisher: 'Pallet Shuttle Automation',
  metadataBase: new URL('https://palletshuttle.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://palletshuttle.com',
    siteName: 'Pallet Shuttle Automation',
    title: 'Pallet Shuttle Official Site | ASRS & Automated Racking Solutions',
    description: 'Increase your storage space and reduce redundant labor costs with 4D Fully and Semi Automated Pallet Shuttle Systems.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Pallet Shuttle Automation - High Density Storage Solutions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pallet Shuttle Official Site | ASRS & Automated Racking Solutions',
    description: 'Increase your storage space and reduce redundant labor costs with 4D Fully and Semi Automated Pallet Shuttle Systems.',
    images: ['/images/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.webp',
    shortcut: '/favicon.webp',
    apple: '/favicon.webp',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="font-sans antialiased">
        <RecaptchaProvider>
          {children}
          <FloatingCTA />
        </RecaptchaProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
