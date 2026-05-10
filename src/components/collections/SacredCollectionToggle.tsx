'use client'

import { motion } from 'framer-motion'
import { useSacredCollection } from '@/hooks'

interface Props {
  artworkId: string
  accent?: string
  size?: 'sm' | 'md'
}

export function SacredCollectionToggle({ artworkId, accent = '#D4AF37', size = 'md' }: Props) {
  const toggle = useSacredCollection((s) => s.toggle)
  const has = useSacredCollection((s) => s.has(artworkId))

  return (
    <motion.button
      onClick={(e) => { e.preventDefault(); toggle(artworkId) }}
      whileTap={{ scale: 0.92 }}
      className="flex items-center gap-2 transition-colors duration-400"
      style={{ color: has ? accent : '#333333' }}
      aria-label={has ? 'Remove from Sacred Collection' : 'Add to Sacred Collection'}
    >
      {/* Diamond mark */}
      <motion.span
        className="block w-2 h-2 rotate-45 border transition-colors duration-400"
        style={{
          borderColor: has ? accent : '#333333',
          backgroundColor: has ? accent : 'transparent',
          boxShadow: has ? `0 0 8px ${accent}60` : 'none',
        }}
        animate={{ rotate: has ? [45, 90, 45] : 45 }}
        transition={{ duration: 0.4 }}
      />
      <span className={`font-sans tracking-[0.3em] uppercase ${size === 'sm' ? 'text-[8px]' : 'text-[9px]'}`}>
        {has ? 'In Your Collection' : 'Add to Collection'}
      </span>
    </motion.button>
  )
}
