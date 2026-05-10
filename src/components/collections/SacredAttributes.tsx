'use client'

import { motion } from 'framer-motion'
import type { ArtworkAttribute, IconType } from '@/lib/data'

const E = [0.16, 1, 0.3, 1] as [number, number, number, number]

function SacredIcon({ type, accent }: { type: IconType; accent: string }) {
  const strokeProps = {
    stroke: accent,
    strokeWidth: 1.2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  }

  const icons: Record<IconType, React.ReactNode> = {
    lotus: (
      <svg viewBox="0 0 24 24" width="20" height="20" {...strokeProps}>
        <path d="M12 20 C8 16, 4 14, 4 10 C4 7, 7 5, 10 7 C10 5, 11 3, 12 3 C13 3, 14 5, 14 7 C17 5, 20 7, 20 10 C20 14, 16 16, 12 20Z" />
        <line x1="12" y1="20" x2="12" y2="14" />
      </svg>
    ),
    flame: (
      <svg viewBox="0 0 24 24" width="20" height="20" {...strokeProps}>
        <path d="M12 21 C7 21, 5 17, 5 14 C5 11, 8 9, 8 6 C9 8, 10 9, 12 9 C12 7, 13 5, 14 3 C16 7, 19 10, 19 14 C19 17, 17 21, 12 21Z" />
      </svg>
    ),
    hand: (
      <svg viewBox="0 0 24 24" width="20" height="20" {...strokeProps}>
        <path d="M8 12 L8 7 C8 6, 9 5, 10 5 C11 5, 12 6, 12 7 L12 5 C12 4, 13 3, 14 3 C15 3, 16 4, 16 5 L16 7 C16 6, 17 5, 18 5 C19 5, 20 6, 20 7 L20 14 C20 18, 17 21, 14 21 L10 21 C8 21, 7 19, 7 17 L7 15 C7 13, 8 12, 8 12Z" />
      </svg>
    ),
    eye: (
      <svg viewBox="0 0 24 24" width="20" height="20" {...strokeProps}>
        <path d="M3 12 C5 7, 9 4, 12 4 C15 4, 19 7, 21 12 C19 17, 15 20, 12 20 C9 20, 5 17, 3 12Z" />
        <circle cx="12" cy="12" r="3" />
        <circle cx="12" cy="12" r="1" fill={accent} stroke="none" />
      </svg>
    ),
    mountain: (
      <svg viewBox="0 0 24 24" width="20" height="20" {...strokeProps}>
        <path d="M2 20 L8 8 L12 14 L16 6 L22 20Z" />
        <line x1="2" y1="20" x2="22" y2="20" />
      </svg>
    ),
    moon: (
      <svg viewBox="0 0 24 24" width="20" height="20" {...strokeProps}>
        <path d="M21 12.79 A9 9 0 1 1 11.21 3 A7 7 0 0 0 21 12.79Z" />
      </svg>
    ),
  }

  return <>{icons[type]}</>
}

export function SacredAttributes({
  attributes,
  accent,
}: {
  attributes: ArtworkAttribute[]
  accent: string
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#111111]">
      {attributes.map((attr, i) => (
        <motion.div
          key={attr.label}
          className="bg-[#0A0A0A] p-5 flex items-start gap-4"
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: E, delay: i * 0.07 }}
        >
          {/* Animated icon */}
          <motion.div
            className="flex-shrink-0 mt-0.5"
            initial={{ opacity: 0, rotate: -15 }}
            whileInView={{ opacity: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: E, delay: i * 0.07 + 0.1 }}
          >
            <SacredIcon type={attr.icon} accent={accent} />
          </motion.div>

          <div>
            <p className="font-sans text-[8px] tracking-[0.35em] uppercase text-[#333333] mb-1">{attr.label}</p>
            <p className="font-serif text-base font-light text-[#A0A0A0] leading-snug">{attr.value}</p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
