import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import { Nav } from '@/components/shared'
import { SanctuaryModeOverlay, GoldenThreadProgress } from '@/components/layout'
import { OracleSearch } from '@/components/oracle'
import { SITE } from '@/lib/constants'
import './globals.css'

const cormorant = Cormorant_Garamond({
  variable: '--font-serif',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
})

const inter = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: SITE.name,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  keywords: ['sacred art', 'himalayan art', 'buddhist art', 'hindu sculpture', 'nepal art', 'thangka'],
  openGraph: {
    title: SITE.name,
    description: SITE.description,
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-[#0A0A0A] text-[#F5F5F0] antialiased">
        <GoldenThreadProgress />
        <Nav />
        <SanctuaryModeOverlay />
        <OracleSearch />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  )
}
