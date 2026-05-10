'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { COUNTRIES } from '@/lib/constants'
import { ARTWORKS } from '@/lib/data'
import { ArtworkCard } from './ArtworkCard'

const E = [0.16, 1, 0.3, 1] as [number, number, number, number]

const accentMap = Object.fromEntries(COUNTRIES.map((c) => [c.code, c.accent]))
const FEATURED = ARTWORKS.filter((a) => a.isFeatured).slice(0, 6)

export function CollectionsPreview() {
  return (
    <section className="py-32 px-8 md:px-16 border-t border-[#1A1A1A]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-end justify-between mb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: E }}
          >
            <p className="font-sans text-[9px] tracking-[0.55em] uppercase text-[#D4AF37] mb-4">The Collection</p>
            <h2 className="font-serif font-light text-[#F5F5F0] leading-[0.9]" style={{ fontSize: 'clamp(2.5rem, 5vw, 64px)' }}>
              Sacred<br /><span className="italic">Masterworks</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="hidden md:block"
          >
            <Link
              href="/collections"
              className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#444444] hover:text-[#D4AF37] transition-colors duration-300 pb-1 border-b border-[#222222] hover:border-[#D4AF37]"
            >
              View All
            </Link>
          </motion.div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {FEATURED.map((art, i) => (
            <Link key={art.id} href={`/collections/${art.id}`} className="block">
              <ArtworkCard
                title={art.title}
                origin={art.origin.split(',')[0]}
                period={art.century}
                medium={art.material}
                accent={accentMap[art.countryCode] ?? '#D4AF37'}
                index={i}
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
