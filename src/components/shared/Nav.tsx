'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { SITE, NAV_LINKS } from '@/lib/constants'
import { useSanctuaryStore, useScrollProgress } from '@/hooks'
import { AudioControl } from '@/components/audio/AudioControl'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const scrollProgress = useScrollProgress()
  const isImmersive = useSanctuaryStore((s) => s.isImmersive)
  const toggleImmersive = useSanctuaryStore((s) => s.toggleImmersive)
  const toggleOracle = useSanctuaryStore((s) => s.toggleOracle)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-16 h-16"
        style={{
          backgroundColor: scrolled ? 'rgba(10,10,10,0.96)' : 'transparent',
          borderBottom: scrolled ? '1px solid #1E1E1E' : '1px solid transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          transition: 'all 0.45s ease',
        }}
        initial={{ y: -64, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Scroll progress line */}
        <div
          className="absolute bottom-0 left-0 h-px bg-[#D4AF37] transition-none origin-left"
          style={{ width: `${scrollProgress * 100}%`, opacity: scrolled ? 0.6 : 0 }}
        />

        {/* Logotype */}
        <Link href="/" className="flex flex-col leading-none group">
          <span className="font-serif text-xl font-light tracking-[0.1em] text-[#F5F5F0] group-hover:text-[#D4AF37] transition-colors duration-300">
            {SITE.name}
          </span>
          <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#444444] group-hover:text-[#D4AF37] transition-colors duration-300">
            Sacred Art Gallery
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#666666] hover:text-[#D4AF37] transition-colors duration-300"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Controls */}
        <div className="hidden md:flex items-center gap-6">
          {/* Sacred Audio */}
          <AudioControl />

          {/* Oracle search */}
          <button
            onClick={toggleOracle}
            className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#444444] hover:text-[#D4AF37] transition-colors duration-300"
            aria-label="Open Oracle Search"
          >
            Seek
          </button>

          {/* Sanctuary mode */}
          <button
            onClick={toggleImmersive}
            className="flex items-center gap-2 transition-colors duration-400"
            style={{ color: isImmersive ? '#D4AF37' : '#2A2A2A' }}
            aria-label="Toggle Sanctuary Mode"
          >
            <span className="font-sans text-[9px] tracking-[0.3em] uppercase">
              {isImmersive ? 'Sanctuary' : 'Sanctuary'}
            </span>
            <span
              className="w-1.5 h-1.5 rounded-full transition-all duration-500"
              style={{
                backgroundColor: isImmersive ? '#D4AF37' : '#2A2A2A',
                boxShadow: isImmersive ? '0 0 8px #D4AF37' : 'none',
              }}
            />
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <motion.span className="block w-6 h-px bg-[#888888]" animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 5 : 0 }} />
          <motion.span className="block w-6 h-px bg-[#888888]" animate={{ opacity: menuOpen ? 0 : 1 }} />
          <motion.span className="block w-6 h-px bg-[#888888]" animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -5 : 0 }} />
        </button>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-[#0A0A0A] flex flex-col items-center justify-center gap-10 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {NAV_LINKS.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-serif text-3xl font-light text-[#F5F5F0] hover:text-[#D4AF37] transition-colors"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.button
              className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#444444] mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              onClick={() => { setMenuOpen(false); toggleOracle() }}
            >
              Seek an Intention
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
