'use client'

import { motion } from 'framer-motion'

export function GoldLoader({ label = 'Loading' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center gap-4">
      {/* Gold thread weave */}
      <div className="relative w-16 h-px bg-[#1A1A1A] overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
          animate={{ x: ['-100%', '200%'] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
        />
      </div>
      {label && (
        <span className="font-sans text-[9px] tracking-[0.4em] uppercase text-[#333333]">{label}</span>
      )}
    </div>
  )
}
