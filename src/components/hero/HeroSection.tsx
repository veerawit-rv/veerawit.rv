'use client'

import { useEffect, useRef } from 'react'
import { motion, type Variants } from 'framer-motion'
import gsap from 'gsap'
import { Button } from '@/components/shared'
import { HeroCanvas } from './HeroCanvas'
import { useSanctuaryStore } from '@/hooks'

const E = [0.16, 1, 0.3, 1] as [number, number, number, number]

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: E, delay: i * 0.14 },
  }),
}

const lineReveal: Variants = {
  hidden: { scaleX: 0, originX: 0 },
  show: { scaleX: 1, transition: { duration: 1.4, ease: E, delay: 0.2 } },
}

export function HeroSection() {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const toggleImmersive = useSanctuaryStore((s) => s.toggleImmersive)
  const isImmersive = useSanctuaryStore((s) => s.isImmersive)
  const toggleOracle = useSanctuaryStore((s) => s.toggleOracle)

  useEffect(() => {
    if (!titleRef.current) return
    gsap.fromTo(
      titleRef.current,
      { filter: 'blur(28px)', opacity: 0, y: 20 },
      { filter: 'blur(0px)', opacity: 1, y: 0, duration: 2.4, ease: 'power4.out', delay: 0.6 }
    )
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      {/* Gold dust particles */}
      <div className="absolute inset-0 pointer-events-none">
        <HeroCanvas />
      </div>

      {/* Ableton-style grid */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(#D4AF37 1px, transparent 1px), linear-gradient(90deg, #D4AF37 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Central aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full bg-[#D4AF37] opacity-[0.025] blur-[160px] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Eyebrow */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="flex items-center justify-center gap-5 mb-10"
        >
          <motion.div variants={lineReveal} initial="hidden" animate="show" className="h-px w-14 bg-[#D4AF37]" />
          <span className="font-sans text-[10px] tracking-[0.55em] uppercase text-[#D4AF37]">
            Sacred Art — Himalayan World
          </span>
          <motion.div variants={lineReveal} initial="hidden" animate="show" className="h-px w-14 bg-[#D4AF37]" />
        </motion.div>

        {/* Headline — GSAP controls opacity/blur, initial opacity 0 */}
        <h1
          ref={titleRef}
          className="font-serif font-light leading-[0.88] text-[#F5F5F0] mb-10"
          style={{
            fontSize: 'clamp(4rem, 10vw, 120px)',
            letterSpacing: '-0.02em',
            opacity: 0,
          }}
        >
          The
          <br />
          <span className="italic text-[#D4AF37]">Dewaart</span>
        </h1>

        {/* Subtitle */}
        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="font-sans text-sm font-light text-[#555555] max-w-sm mx-auto leading-relaxed mb-14"
          style={{ letterSpacing: '0.025em' }}
        >
          Where divinity meets craftsmanship — five sacred traditions rendered in gold and silence.
        </motion.p>

        {/* CTAs */}
        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button variant="gold" size="lg">Enter the Sanctuary</Button>
          <Button variant="ghost" size="lg" onClick={toggleOracle}>
            Seek an Intention
          </Button>
        </motion.div>

        {/* Sanctuary mode toggle */}
        <motion.div custom={4} variants={fadeUp} initial="hidden" animate="show" className="mt-12">
          <button
            onClick={toggleImmersive}
            className="font-sans text-[9px] tracking-[0.45em] uppercase transition-colors duration-500"
            style={{ color: isImmersive ? '#D4AF37' : '#2A2A2A' }}
          >
            {isImmersive ? '[ Sanctuary Mode — Active ]' : '[ Sanctuary Mode ]'}
          </button>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1.2 }}
      >
        <span className="font-sans text-[9px] tracking-[0.45em] uppercase text-[#222222]">Scroll</span>
        <motion.div
          className="w-px h-14 bg-gradient-to-b from-[#D4AF37] to-transparent"
          animate={{ scaleY: [1, 0.25, 1] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  )
}
