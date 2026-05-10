'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { COUNTRIES } from '@/lib/constants'
import type { Artwork } from '@/lib/data'
import { MasterpieceStage, SacredAttributes, ProvenanceTimeline, InquiryModal, WhiteGloveSection, SacredCollectionToggle, CertificatePreview } from '@/components/collections'
import { Footer } from '@/components/shared'

const E = [0.16, 1, 0.3, 1] as [number, number, number, number]

const accentMap = Object.fromEntries(COUNTRIES.map((c) => [c.code, c.accent]))

export function MasterpieceClient({ artwork }: { artwork: Artwork }) {
  const [inquiryOpen, setInquiryOpen] = useState(false)
  const accent = accentMap[artwork.countryCode] ?? '#D4AF37'

  return (
    <>
      {/* ─── Altar Section ──────────────────────────────────────── */}
      <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">

        {/* Left — 3D Stage */}
        <div className="relative h-[60vh] lg:h-screen lg:sticky lg:top-0">
          {/* Background glow */}
          <div
            className="absolute inset-0 opacity-[0.04] blur-[100px]"
            style={{ backgroundColor: accent }}
          />
          <div className="absolute inset-0">
            <MasterpieceStage category={artwork.materialCategory} accent={accent} />
          </div>

          {/* Light instruction */}
          <motion.p
            className="absolute bottom-6 left-1/2 -translate-x-1/2 font-sans text-[9px] tracking-[0.35em] uppercase text-[#2A2A2A] whitespace-nowrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
          >
            Move cursor to control the light
          </motion.p>
        </div>

        {/* Right — Detail */}
        <div className="px-8 md:px-12 py-20 border-l border-[#111111] flex flex-col gap-14">

          {/* Breadcrumb */}
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <a href="/collections" className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#2A2A2A] hover:text-[#D4AF37] transition-colors">
              Collections
            </a>
            <span className="text-[#1A1A1A]">/</span>
            <span className="font-sans text-[9px] tracking-[0.3em] uppercase" style={{ color: accent }}>
              {artwork.origin.split(',')[0]}
            </span>
          </motion.div>

          {/* Title block */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: E, delay: 0.15 }}
          >
            <p className="font-sans text-[9px] tracking-[0.4em] uppercase mb-4" style={{ color: accent }}>
              {artwork.century} · {artwork.period}
            </p>
            <h1
              className="font-serif font-light text-[#F5F5F0] leading-[0.9] mb-6"
              style={{ fontSize: 'clamp(1.8rem, 3vw, 44px)', letterSpacing: '-0.015em' }}
            >
              {artwork.title}
            </h1>
            <p className="font-sans text-sm text-[#555555] leading-relaxed mb-8 max-w-md">
              {artwork.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {artwork.energy.map((e) => (
                <span
                  key={e}
                  className="font-sans text-[9px] tracking-[0.2em] uppercase px-3 py-1 border"
                  style={{ borderColor: `${accent}35`, color: accent }}
                >
                  {e}
                </span>
              ))}
              {artwork.traditions.map((t) => (
                <span
                  key={t}
                  className="font-sans text-[9px] tracking-[0.2em] uppercase px-3 py-1 border border-[#1A1A1A] text-[#333333]"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-4">
              {artwork.isAvailable ? (
                <motion.button
                  onClick={() => setInquiryOpen(true)}
                  className="w-full border font-sans text-xs tracking-[0.25em] uppercase py-4 transition-all duration-400"
                  style={{ borderColor: accent, color: accent }}
                  whileHover={{ backgroundColor: `${accent}12`, scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  Begin Inquiry
                </motion.button>
              ) : (
                <div className="w-full border border-[#1A1A1A] font-sans text-xs tracking-[0.25em] uppercase py-4 text-center text-[#2A2A2A]">
                  Acquired — Not Available
                </div>
              )}
              <SacredCollectionToggle artworkId={artwork.id} accent={accent} />
              <CertificatePreview artwork={artwork} accent={accent} />
            </div>
          </motion.div>

          {/* Long description */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: E }}
          >
            <p className="font-sans text-[9px] tracking-[0.4em] uppercase text-[#333333] mb-6">Curatorial Notes</p>
            <p className="font-serif text-lg font-light text-[#888888] leading-relaxed">{artwork.longDescription}</p>
          </motion.div>

          {/* Symbolism */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: E }}
          >
            <p className="font-sans text-[9px] tracking-[0.4em] uppercase text-[#333333] mb-4">Sacred Symbolism</p>
            <p className="font-sans text-sm text-[#444444] leading-relaxed">{artwork.symbolism}</p>
          </motion.div>

          {/* Dimensions */}
          <motion.div
            className="grid grid-cols-3 gap-4 py-6 border-t border-b border-[#111111]"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: E }}
          >
            {[
              ['Dimensions', artwork.dimensions],
              ['Weight', artwork.weight],
              ['Condition', artwork.condition.split('—')[0].trim()],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="font-sans text-[8px] tracking-[0.35em] uppercase text-[#2A2A2A] mb-2">{k}</p>
                <p className="font-sans text-xs text-[#666666]">{v}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ─── Sacred Attributes ────────────────────────────────────── */}
      <section className="py-20 px-8 md:px-16 border-t border-[#111111]">
        <div className="max-w-7xl mx-auto">
          <motion.p
            className="font-sans text-[9px] tracking-[0.55em] uppercase text-[#D4AF37] mb-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: E }}
          >
            Sacred Attributes
          </motion.p>
          <SacredAttributes attributes={artwork.attributes} accent={accent} />
        </div>
      </section>

      {/* ─── Provenance Timeline ─────────────────────────────────── */}
      <section className="py-20 px-8 md:px-16 border-t border-[#111111]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: E }}
            >
              <p className="font-sans text-[9px] tracking-[0.55em] uppercase text-[#D4AF37] mb-6">Provenance</p>
              <h2 className="font-serif font-light text-[#F5F5F0] leading-[0.9] mb-6" style={{ fontSize: 'clamp(1.6rem, 3vw, 36px)' }}>
                Journey of<br /><span className="italic">the Sacred</span>
              </h2>
              <p className="font-sans text-xs text-[#444444] leading-relaxed">
                The documented history of this work — from its creation in the master's studio to its arrival at The Dewaart.
              </p>
            </motion.div>
          </div>
          <div className="md:col-span-8">
            <ProvenanceTimeline entries={artwork.provenance} accent={accent} />
          </div>
        </div>
      </section>

      {/* ─── White Glove Services ─────────────────────────────────── */}
      <WhiteGloveSection accent={accent} />

      {/* ─── Related / Back ──────────────────────────────────────── */}
      <section className="py-16 px-8 md:px-16 border-t border-[#111111] text-center">
        <a
          href="/collections"
          className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#333333] hover:text-[#D4AF37] transition-colors duration-300 border-b border-[#1A1A1A] hover:border-[#D4AF37] pb-1"
        >
          Return to the Collection
        </a>
      </section>

      <Footer />

      {/* Inquiry Modal */}
      <InquiryModal
        isOpen={inquiryOpen}
        onClose={() => setInquiryOpen(false)}
        artworkTitle={artwork.title}
        accent={accent}
      />
    </>
  )
}
