'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSanctuaryStore } from '@/hooks'

const E = [0.16, 1, 0.3, 1] as [number, number, number, number]

const INTENTIONS = [
  { label: 'Peace',          sanskrit: 'शांति',      description: 'Stillness, serenity, and the meditative void' },
  { label: 'Power',          sanskrit: 'शक्ति',      description: 'Fierce deities and divine warrior manifestations' },
  { label: 'Protection',     sanskrit: 'रक्षा',      description: 'Guardian spirits, amulets, and sacred armor' },
  { label: 'Devotion',       sanskrit: 'भक्ति',      description: 'Acts of surrender and the loving divine' },
  { label: 'Wisdom',         sanskrit: 'प्रज्ञा',    description: 'Bodhisattvas, illuminated mind, and truth' },
  { label: 'Abundance',      sanskrit: 'समृद्धि',    description: 'Lakshmi, Kubera, and divine prosperity' },
  { label: 'Transformation', sanskrit: 'परिवर्तन',   description: 'Tantric deities and the alchemy of the soul' },
  { label: 'Liberation',     sanskrit: 'मोक्ष',      description: 'Enlightened masters and the final release' },
] as const

export function OracleSearch() {
  const isOpen = useSanctuaryStore((s) => s.isOracleOpen)
  const toggle = useSanctuaryStore((s) => s.toggleOracle)
  const [query, setQuery] = useState('')
  const [chosen, setChosen] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 350)
      return () => clearTimeout(t)
    } else {
      setQuery('')
      setChosen(null)
    }
  }, [isOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') toggle() }
    if (isOpen) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, toggle])

  const filtered = INTENTIONS.filter(
    (i) =>
      i.label.toLowerCase().includes(query.toLowerCase()) ||
      i.description.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] bg-[#040404] flex flex-col"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.45, ease: E }}
        >
          {/* Background grid */}
          <div
            className="absolute inset-0 opacity-[0.02] pointer-events-none"
            style={{
              backgroundImage: 'linear-gradient(#D4AF37 1px, transparent 1px), linear-gradient(90deg, #D4AF37 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
          />

          {/* Close */}
          <motion.button
            className="absolute top-8 right-10 font-sans text-[9px] tracking-[0.45em] uppercase text-[#2A2A2A] hover:text-[#D4AF37] transition-colors z-10"
            onClick={toggle}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Esc — Close
          </motion.button>

          {/* Center content */}
          <div className="flex-1 flex flex-col items-center justify-center px-8 max-w-3xl mx-auto w-full">
            {/* Label */}
            <motion.p
              className="font-sans text-[9px] tracking-[0.55em] uppercase text-[#D4AF37] mb-8"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.7, ease: E }}
            >
              The Oracle — Seek by Intention
            </motion.p>

            {/* Input */}
            <motion.div
              className="w-full mb-14 relative"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.9, ease: E }}
            >
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Seek an intention…"
                className="w-full bg-transparent border-0 border-b border-[#1E1E1E] pb-5 font-serif font-light text-[#F5F5F0] placeholder:text-[#1E1E1E] focus:outline-none focus:border-[#D4AF37] transition-colors duration-500"
                style={{ fontSize: 'clamp(2rem, 5vw, 48px)' }}
              />
            </motion.div>

            {/* Intentions grid */}
            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-px bg-[#111111]">
              {filtered.map((intention, i) => (
                <motion.button
                  key={intention.label}
                  className="text-left bg-[#040404] p-6 group hover:bg-[#080808] transition-colors duration-300"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.28 + i * 0.04, duration: 0.6, ease: E }}
                  onClick={() => setChosen(intention.label)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-serif text-xl font-light text-[#888888] group-hover:text-[#D4AF37] transition-colors duration-300">
                      {intention.label}
                    </p>
                    <p className="font-sans text-sm text-[#2A2A2A] group-hover:text-[#555555] transition-colors">{intention.sanskrit}</p>
                  </div>
                  <p className="font-sans text-[10px] text-[#2A2A2A] leading-relaxed group-hover:text-[#444444] transition-colors">
                    {intention.description}
                  </p>
                </motion.button>
              ))}

              {filtered.length === 0 && (
                <motion.p
                  className="col-span-2 text-center font-serif text-2xl font-light text-[#1A1A1A] py-12"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  No tradition holds this intention yet
                </motion.p>
              )}
            </div>
          </div>

          {/* Chosen intention footer */}
          <AnimatePresence>
            {chosen && (
              <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.4, ease: E }}
              >
                <span className="font-sans text-[9px] tracking-[0.4em] uppercase text-[#444444]">Seeking</span>
                <span className="font-serif text-lg text-[#D4AF37] italic">{chosen}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
