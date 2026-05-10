'use client'

import { useRef } from 'react'
import { motion } from 'framer-motion'
import type { ProvenanceEntry } from '@/lib/data'

const E = [0.16, 1, 0.3, 1] as [number, number, number, number]

export function ProvenanceTimeline({
  entries,
  accent,
}: {
  entries: ProvenanceEntry[]
  accent: string
}) {
  return (
    <div className="relative">
      {/* Vertical spine */}
      <motion.div
        className="absolute left-[7px] top-2 bottom-2 w-px"
        style={{ backgroundColor: '#1A1A1A' }}
        initial={{ scaleY: 0, originY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: E }}
      />

      <div className="space-y-10">
        {entries.map((entry, i) => (
          <motion.div
            key={i}
            className="relative flex gap-6"
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: E, delay: i * 0.1 }}
          >
            {/* Node */}
            <div className="relative flex-shrink-0 mt-1.5">
              <motion.div
                className="w-3.5 h-3.5 rounded-full border"
                style={{
                  borderColor: i === entries.length - 1 ? accent : '#2A2A2A',
                  backgroundColor: i === entries.length - 1 ? `${accent}20` : 'transparent',
                  boxShadow: i === entries.length - 1 ? `0 0 10px ${accent}40` : 'none',
                }}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, ease: E, delay: i * 0.1 + 0.2 }}
              />
            </div>

            {/* Content */}
            <div className="flex-1 pb-0">
              <div className="flex items-baseline gap-3 mb-1">
                <span
                  className="font-sans text-[9px] tracking-[0.35em] uppercase"
                  style={{ color: i === entries.length - 1 ? accent : '#444444' }}
                >
                  {entry.year}
                </span>
                <span className="font-sans text-[9px] text-[#2A2A2A] tracking-wider">{entry.location}</span>
              </div>
              <p className="font-sans text-xs text-[#555555] leading-relaxed">{entry.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
