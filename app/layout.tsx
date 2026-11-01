import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { FloatingCTA } from '@/components/floating-cta'
import { ChatWidget } from '@/components/chat-widget'
import { SiteChromeGate } from '@/components/site-chrome-gate'
import { RecaptchaProvider } from '@/components/recaptcha-provider'
import { JsonLd, organizationSchema, websiteSchema } from '@/components/json-ld'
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
        url: '/images/4d-pallet-shuttle-new.png',
        width: 1200,
        height: 675,
        alt: '4D Pallet Shuttle - Automated High Density Storage System',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pallet Shuttle Official Site | ASRS & Automated Racking Solutions',
    description: 'Increase your storage space and reduce redundant labor costs with 4D Fully and Semi Automated Pallet Shuttle Systems.',
    images: ['/images/4d-pallet-shuttle-new.png'],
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
  category: 'Warehouse Automation',
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <head>
        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-Y48B2WY66B"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-Y48B2WY66B');
            ${process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ? `gtag('config', '${process.env.NEXT_PUBLIC_GOOGLE_ADS_ID}');` : ""}
          `}
        </Script>
      </head>
      <body className="font-sans antialiased">
        <JsonLd id="schema-organization" data={organizationSchema} />
        <JsonLd id="schema-website" data={websiteSchema} />
        <RecaptchaProvider siteKey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? ''}>
          {children}
        </RecaptchaProvider>
        <SiteChromeGate>
          <FloatingCTA />
          <ChatWidget />
        </SiteChromeGate>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
