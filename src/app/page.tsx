'use client'

import { motion } from 'framer-motion'
import { HeroSection } from '@/components/hero'
import { SacredTraditions, CollectionsPreview } from '@/components/sections'
import { SanctuaryCanvas } from '@/components/sanctuary'
import { Footer } from '@/components/shared'

const E = [0.16, 1, 0.3, 1] as [number, number, number, number]

export default function HomePage() {
  return (
    <>
      {/* 1 — Hero: The Void */}
      <HeroSection />

      {/* 2 — Five Sacred Traditions (GSAP ScrollTrigger) */}
      <SacredTraditions />

      {/* 3 — Golden Pedestal Showcase */}
      <section className="relative py-32 border-t border-[#111111] overflow-hidden">
        {/* Subtle accent line */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-[#D4AF37] to-transparent opacity-30" />

        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
            {/* Copy */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1.1, ease: E }}
            >
              <p className="font-sans text-[9px] tracking-[0.55em] uppercase text-[#D4AF37] mb-6">The Sanctuary</p>
              <h2
                className="font-serif font-light text-[#F5F5F0] leading-[0.9] mb-8"
                style={{ fontSize: 'clamp(2.2rem, 4vw, 56px)' }}
              >
                Museum-Quality<br /><span className="italic">Sacred Objects</span>
              </h2>
              <p className="font-sans text-sm text-[#444444] leading-relaxed mb-10 max-w-sm">
                Each piece is authenticated, documented, and presented in an immersive 3D environment — the closest you can be to the divine without entering a sacred space.
              </p>

              <div className="flex flex-col gap-4">
                {[
                  'Museum Provenance Documentation',
                  'Certificate of Authenticity',
                  'White Glove Global Delivery',
                  'Private Viewing Available',
                ].map((f, i) => (
                  <motion.div
                    key={f}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: E, delay: 0.2 + i * 0.08 }}
                  >
                    <div className="w-1 h-1 rounded-full bg-[#D4AF37] flex-shrink-0" />
                    <span className="font-sans text-[10px] tracking-[0.15em] uppercase text-[#333333]">{f}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* 3D Pedestal */}
            <motion.div
              className="aspect-square relative"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1.1, ease: E, delay: 0.15 }}
            >
              {/* Glow behind canvas */}
              <div className="absolute inset-0 rounded-full bg-[#D4AF37] opacity-[0.03] blur-[80px] pointer-events-none" />
              <SanctuaryCanvas />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4 — Collections Preview */}
      <CollectionsPreview />

      {/* 5 — Acquisition CTA */}
      <section className="py-40 px-8 md:px-16 border-t border-[#111111] text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle at 50% 50%, #D4AF37 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        <motion.div
          className="max-w-2xl mx-auto relative z-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: E }}
        >
          <p className="font-sans text-[9px] tracking-[0.55em] uppercase text-[#D4AF37] mb-8">Private Acquisition</p>
          <h2
            className="font-serif font-light text-[#F5F5F0] leading-[0.88] mb-10"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 72px)' }}
          >
            Acquire the<br /><span className="italic">Divine</span>
          </h2>
          <p className="font-sans text-sm text-[#444444] leading-relaxed mb-12 max-w-md mx-auto">
            For serious collectors and institutions. Each inquiry is handled with absolute discretion by our curatorial team.
          </p>
          <a
            href="/acquire"
            className="inline-block font-sans text-xs tracking-[0.25em] uppercase border border-[#D4AF37] text-[#D4AF37] px-14 py-4 hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-all duration-400"
          >
            Begin an Inquiry
          </a>
        </motion.div>
      </section>

      <Footer />
    </>
  )
}
