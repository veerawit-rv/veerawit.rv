'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { COUNTRIES } from '@/lib/constants'
import type { Artwork } from '@/lib/data'
import { GoldLoader } from '@/components/ui'
import { SacredCollectionToggle } from './SacredCollectionToggle'

const E = [0.16, 1, 0.3, 1] as [number, number, number, number]
const PAGE_SIZE = 6

const accentMap = Object.fromEntries(COUNTRIES.map((c) => [c.code, c.accent]))

function SacredGeometry({ accent }: { accent: string }) {
  return (
    <div className="w-full h-full flex items-center justify-center bg-[#0C0C0C]">
      <div className="relative w-24 h-24">
        <div className="absolute inset-0 border border-[#D4AF3715] rotate-45" />
        <div className="absolute inset-3 border border-[#D4AF3710] rotate-[22.5deg]" />
        <div className="absolute inset-6 border border-[#D4AF370C]" />
        <div
          className="absolute w-2.5 h-2.5 rounded-full"
          style={{
            backgroundColor: accent,
            opacity: 0.45,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            boxShadow: `0 0 16px ${accent}30`,
          }}
        />
      </div>
    </div>
  )
}

function ArtworkCard({ artwork, index }: { artwork: Artwork; index: number }) {
  const accent = accentMap[artwork.countryCode] ?? '#D4AF37'

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.8, ease: E, delay: (index % PAGE_SIZE) * 0.08 }}
      layout
    >
      <Link href={`/collections/${artwork.id}`} className="group block">
        {/* Image / placeholder */}
        <div
          className="relative aspect-[3/4] overflow-hidden border border-[#111111] group-hover:border-[#D4AF3735] transition-colors duration-500"
        >
          <motion.div
            className="w-full h-full"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.9, ease: E }}
          >
            <SacredGeometry accent={accent} />
          </motion.div>

          {/* Hover glow */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            style={{ boxShadow: `inset 0 0 80px ${accent}14, inset 0 0 0 1px ${accent}45` }}
          />

          {/* Origin badge */}
          <div className="absolute top-3 left-3">
            <span
              className="font-sans text-[8px] tracking-[0.2em] uppercase px-2 py-0.5"
              style={{ color: accent, backgroundColor: `${accent}12`, border: `1px solid ${accent}30` }}
            >
              {artwork.origin.split(',')[0]}
            </span>
          </div>

          {/* Availability */}
          {!artwork.isAvailable && (
            <div className="absolute top-3 right-3">
              <span className="font-sans text-[8px] tracking-[0.15em] uppercase px-2 py-0.5 bg-[#0A0A0A] text-[#2A2A2A] border border-[#1A1A1A]">
                Acquired
              </span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="pt-4 pb-2">
          <p className="font-sans text-[9px] tracking-[0.25em] uppercase text-[#3A3A3A] mb-2">
            {artwork.century} · {artwork.material}
          </p>
          <h3 className="font-serif text-lg font-light text-[#C8C8C0] group-hover:text-[#D4AF37] transition-colors duration-400 leading-snug mb-3">
            {artwork.title}
          </h3>
          <div className="flex items-center justify-between">
            <SacredCollectionToggle artworkId={artwork.id} accent={accent} size="sm" />
            <span
              className="font-sans text-[8px] tracking-[0.3em] uppercase"
              style={{ color: artwork.isAvailable ? accent : '#2A2A2A' }}
            >
              {artwork.isAvailable ? 'Available' : 'Acquired'}
            </span>
          </div>
          <motion.div
            className="h-px mt-3"
            style={{ backgroundColor: accent, opacity: 0.22 }}
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, ease: E, delay: (index % PAGE_SIZE) * 0.08 + 0.3 }}
          />
        </div>
      </Link>
    </motion.div>
  )
}

export function CollectionsGrid({ artworks }: { artworks: Artwork[] }) {
  const [visible, setVisible] = useState(PAGE_SIZE)
  const [loading, setLoading] = useState(false)

  const shown = artworks.slice(0, visible)
  const hasMore = visible < artworks.length

  const loadMore = () => {
    setLoading(true)
    setTimeout(() => {
      setVisible((v) => Math.min(v + PAGE_SIZE, artworks.length))
      setLoading(false)
    }, 800)
  }

  return (
    <div>
      {artworks.length === 0 ? (
        <motion.div
          className="py-32 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <p className="font-serif text-3xl font-light text-[#1A1A1A]">No works match this filter</p>
          <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#222222] mt-4">
            Try refining your intention
          </p>
        </motion.div>
      ) : (
        <>
          <AnimatePresence mode="sync">
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
              layout
            >
              {shown.map((art, i) => (
                <ArtworkCard key={art.id} artwork={art} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Load more */}
          {hasMore && (
            <div className="flex justify-center mt-20">
              {loading ? (
                <GoldLoader label="Loading more works" />
              ) : (
                <motion.button
                  onClick={loadMore}
                  className="font-sans text-[10px] tracking-[0.35em] uppercase text-[#444444] hover:text-[#D4AF37] transition-colors duration-400 border-b border-[#1A1A1A] hover:border-[#D4AF37] pb-1"
                  whileHover={{ y: -2 }}
                >
                  Load More — {artworks.length - visible} remaining
                </motion.button>
              )}
            </div>
          )}
        </>
      )}
    </div>
  )
}
