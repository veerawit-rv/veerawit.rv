'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

interface ArtworkCardProps {
  title: string
  origin: string
  period: string
  medium: string
  accent: string
  imageSrc?: string
  index: number
}

const E = [0.16, 1, 0.3, 1] as [number, number, number, number]

function SacredGeometryPlaceholder({ accent }: { accent: string }) {
  return (
    <div className="w-full h-full flex items-center justify-center bg-[#0D0D0D]">
      <div className="relative w-28 h-28">
        <div className="absolute inset-0 border border-[#D4AF3718] rotate-45 transition-transform duration-700 group-hover:rotate-[50deg]" />
        <div className="absolute inset-3 border border-[#D4AF3712] rotate-[22.5deg] transition-transform duration-700 group-hover:rotate-[27deg]" />
        <div className="absolute inset-6 border border-[#D4AF370E] transition-transform duration-700 group-hover:rotate-[-5deg]" />
        <div
          className="absolute w-3 h-3 rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 group-hover:scale-150"
          style={{ backgroundColor: accent, opacity: 0.5, boxShadow: `0 0 20px ${accent}40` }}
        />
      </div>
    </div>
  )
}

export function ArtworkCard({ title, origin, period, medium, accent, imageSrc, index }: ArtworkCardProps) {
  return (
    <motion.article
      className="group relative cursor-pointer"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, ease: E, delay: index * 0.1 }}
    >
      {/* Image / placeholder */}
      <div
        className="relative aspect-[3/4] overflow-hidden border border-[#1A1A1A] transition-colors duration-500 group-hover:border-[#D4AF3740]"
        style={{ '--card-accent': accent } as React.CSSProperties}
      >
        {imageSrc ? (
          <motion.div
            className="w-full h-full"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.9, ease: E }}
          >
            <Image src={imageSrc} alt={title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
          </motion.div>
        ) : (
          <motion.div
            className="w-full h-full"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.9, ease: E }}
          >
            <SacredGeometryPlaceholder accent={accent} />
          </motion.div>
        )}

        {/* Hover gold glow */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          style={{ boxShadow: `inset 0 0 80px ${accent}18, inset 0 0 0 1px ${accent}50` }}
        />

        {/* Origin badge */}
        <div className="absolute top-4 left-4 z-10">
          <span
            className="font-sans text-[9px] tracking-[0.2em] uppercase px-2 py-1"
            style={{
              color: accent,
              backgroundColor: `${accent}12`,
              border: `1px solid ${accent}35`,
            }}
          >
            {origin}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="pt-5">
        <p className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#444444] mb-2">
          {period} · {medium}
        </p>
        <h3 className="font-serif text-lg font-light text-[#D0D0C8] group-hover:text-[#D4AF37] transition-colors duration-400 leading-snug">
          {title}
        </h3>
        <motion.div
          className="h-px mt-4"
          style={{ backgroundColor: accent }}
          initial={{ scaleX: 0, originX: 0, opacity: 0.3 }}
          whileInView={{ scaleX: 1, opacity: 0.3 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: E, delay: index * 0.1 + 0.25 }}
        />
      </div>
    </motion.article>
  )
}
