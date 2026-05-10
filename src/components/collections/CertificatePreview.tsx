'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Artwork } from '@/lib/data'

const E = [0.16, 1, 0.3, 1] as [number, number, number, number]

function CuratorSeal({ accent }: { accent: string }) {
  return (
    <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
      {/* Outer circle */}
      <circle cx="36" cy="36" r="34" stroke={accent} strokeWidth="0.8" strokeDasharray="3 2" />
      {/* Inner circle */}
      <circle cx="36" cy="36" r="28" stroke={accent} strokeWidth="0.5" opacity="0.5" />
      {/* Eight-pointed star */}
      <path
        d="M36 10 L38.5 26 L52 20 L42 32 L58 36 L42 40 L52 52 L38.5 46 L36 62 L33.5 46 L20 52 L30 40 L14 36 L30 32 L20 20 L33.5 26 Z"
        stroke={accent} strokeWidth="0.6" fill="none" opacity="0.4"
      />
      {/* Central diamond */}
      <path d="M36 28 L42 36 L36 44 L30 36 Z" stroke={accent} strokeWidth="0.8" fill={`${accent}15`} />
      <circle cx="36" cy="36" r="2" fill={accent} opacity="0.7" />
      {/* Text arc — simplified as lines */}
      <text
        x="36" y="36" textAnchor="middle" dominantBaseline="middle"
        fontSize="3.5" fill={accent} opacity="0.6" letterSpacing="1.5"
        style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}
      >
        CERTIFIED
      </text>
    </svg>
  )
}

function CertificateDoc({ artwork, accent }: { artwork: Artwork; accent: string }) {
  const refId = `DEW-${artwork.id.toUpperCase().slice(0, 8).replace(/-/g, '')}`
  const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  const provenanceSummary = artwork.provenance.map((p) => `${p.year}: ${p.location}`).join(' · ')

  return (
    <div
      id="dewaart-certificate"
      className="bg-[#070707] border border-[#1A1A1A] p-10 md:p-14 max-w-2xl w-full mx-auto relative"
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      {/* Corner decorations */}
      {['top-4 left-4', 'top-4 right-4', 'bottom-4 left-4', 'bottom-4 right-4'].map((pos) => (
        <div key={pos} className={`absolute ${pos} w-4 h-4`}>
          <div className="w-full h-px" style={{ backgroundColor: `${accent}40` }} />
          <div className="h-full w-px" style={{ backgroundColor: `${accent}40` }} />
        </div>
      ))}

      {/* Header */}
      <div className="text-center mb-10">
        <p className="font-serif text-3xl font-light text-[#F5F5F0] tracking-[0.08em] mb-1">
          The Dewaart
        </p>
        <p className="font-sans text-[9px] tracking-[0.45em] uppercase text-[#444444]">
          Sacred Art from the Himalayan World
        </p>
        <div className="my-6 flex items-center justify-center gap-4">
          <div className="h-px flex-1" style={{ backgroundColor: `${accent}30` }} />
          <CuratorSeal accent={accent} />
          <div className="h-px flex-1" style={{ backgroundColor: `${accent}30` }} />
        </div>
        <p className="font-sans text-[10px] tracking-[0.5em] uppercase" style={{ color: accent }}>
          Certificate of Authenticity
        </p>
      </div>

      {/* Artwork title */}
      <div className="text-center mb-10">
        <h2 className="font-serif text-xl font-light text-[#F5F5F0] leading-snug mb-2">
          {artwork.title}
        </h2>
        <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#555555]">
          {artwork.century} · {artwork.material} · {artwork.origin}
        </p>
      </div>

      {/* Certificate fields */}
      <div className="space-y-4 mb-10">
        {[
          ['Reference No.', refId],
          ['Origin', artwork.origin],
          ['Period', `${artwork.period}, ${artwork.century}`],
          ['Medium', artwork.material],
          ['Dimensions', artwork.dimensions],
          ['Condition', artwork.condition.split('—')[0].trim()],
        ].map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between border-b border-[#0F0F0F] pb-3">
            <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#333333]">{k}</span>
            <span className="font-sans text-[10px] text-[#666666] text-right max-w-[60%]">{v}</span>
          </div>
        ))}
      </div>

      {/* Provenance summary */}
      <div className="mb-10">
        <p className="font-sans text-[9px] tracking-[0.35em] uppercase text-[#333333] mb-3">Provenance Chain</p>
        <p className="font-sans text-[10px] text-[#444444] leading-relaxed">{provenanceSummary}</p>
      </div>

      {/* Footer */}
      <div className="border-t border-[#111111] pt-8 flex items-center justify-between">
        <div>
          <p className="font-sans text-[8px] tracking-[0.3em] uppercase text-[#2A2A2A] mb-1">Issued by</p>
          <p className="font-serif text-base font-light text-[#888888]">The Dewaart Curatorial Dept.</p>
        </div>
        <div className="text-right">
          <p className="font-sans text-[8px] tracking-[0.3em] uppercase text-[#2A2A2A] mb-1">Date of Issue</p>
          <p className="font-sans text-[10px] text-[#555555]">{today}</p>
        </div>
      </div>
    </div>
  )
}

export function CertificatePreview({ artwork, accent }: { artwork: Artwork; accent: string }) {
  const [isOpen, setIsOpen] = useState(false)

  const handlePrint = () => {
    window.print()
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-3 group"
      >
        <span className="w-4 h-4 border rotate-45 transition-colors duration-400 group-hover:border-[#D4AF37]"
          style={{ borderColor: '#2A2A2A' }}
        />
        <span className="font-sans text-[9px] tracking-[0.35em] uppercase text-[#333333] group-hover:text-[#D4AF37] transition-colors duration-400">
          Certificate of Authenticity
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[150] flex items-center justify-center p-6 overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: E }}
          >
            <motion.div
              className="absolute inset-0 bg-[#020202]"
              style={{ opacity: 0.92 }}
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              className="relative z-10 w-full"
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 16, opacity: 0 }}
              transition={{ duration: 0.5, ease: E }}
            >
              <div className="flex justify-between items-center max-w-2xl mx-auto mb-4">
                <button
                  onClick={handlePrint}
                  className="font-sans text-[9px] tracking-[0.35em] uppercase text-[#333333] hover:text-[#D4AF37] transition-colors"
                >
                  Print / Save
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="font-sans text-[9px] tracking-[0.35em] uppercase text-[#333333] hover:text-[#D4AF37] transition-colors"
                >
                  Close
                </button>
              </div>
              <CertificateDoc artwork={artwork} accent={accent} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
