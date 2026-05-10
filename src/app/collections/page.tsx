import type { Metadata } from 'next'
import { SITE } from '@/lib/constants'
import { CollectionsClient } from './CollectionsClient'

export const metadata: Metadata = {
  title: 'Collections',
  description: `Sacred artworks from five Himalayan traditions — ${SITE.description}`,
  openGraph: {
    title: `Collections — ${SITE.name}`,
    description: 'Sacred masterworks from India, Nepal, Myanmar, Thailand, and Bhutan.',
  },
}

export default function CollectionsPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="pt-32 pb-16 px-8 md:px-16 border-b border-[#111111]">
        <div className="max-w-7xl mx-auto">
          <p className="font-sans text-[9px] tracking-[0.55em] uppercase text-[#D4AF37] mb-5">The Collection</p>
          <h1
            className="font-serif font-light text-[#F5F5F0] leading-[0.88]"
            style={{ fontSize: 'clamp(3rem, 7vw, 88px)', letterSpacing: '-0.02em' }}
          >
            Sacred<br /><span className="italic">Masterworks</span>
          </h1>
        </div>
      </div>

      <CollectionsClient />
    </div>
  )
}
