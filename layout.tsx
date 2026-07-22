import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Poppins } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://nvsolaris.in'),
  title: {
    default: 'NV Solaris | Solar EPC Company in India — Rooftop, C&I, Battery & EV',
    template: '%s | NV Solaris',
  },
  description:
    'NV Solaris is a leading Indian solar EPC company delivering residential rooftop solar, commercial & industrial solar EPC, solar battery storage and EV charging solutions. Get a free quote today.',
  keywords: [
    'solar EPC India',
    'rooftop solar',
    'residential solar',
    'commercial solar',
    'industrial solar',
    'solar battery storage',
    'EV charging',
    'NV Solaris',
    'solar power company India',
  ],
  authors: [{ name: 'NV Solaris' }],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://nvsolaris.in',
    siteName: 'NV Solaris',
    title: 'NV Solaris | Solar EPC Company in India',
    description:
      'Residential rooftop solar, commercial & industrial EPC, solar batteries and EV charging — engineered for India.',
    images: [{ url: '/images/hero-rooftop.png', width: 1200, height: 630, alt: 'NV Solaris solar installation' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NV Solaris | Solar EPC Company in India',
    description:
      'Residential rooftop solar, commercial & industrial EPC, solar batteries and EV charging — engineered for India.',
    images: ['/images/hero-rooftop.png'],
  },
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0e4b8f',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`light bg-background ${inter.variable} ${poppins.variable}`}>
      <body className="min-h-dvh font-sans antialiased">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <WhatsAppButton />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
