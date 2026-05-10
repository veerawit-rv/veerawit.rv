'use client'

import { motion } from 'framer-motion'
import { COUNTRIES } from '@/lib/constants'
import type { CountryCode } from '@/lib/constants'
import type { MaterialCategory, EnergyType } from '@/lib/data'

const E = [0.16, 1, 0.3, 1] as [number, number, number, number]

export interface ActiveFilters {
  origin: CountryCode | null
  material: MaterialCategory | null
  energy: EnergyType | null
}

const MATERIALS: MaterialCategory[] = ['Bronze', 'Stone', 'Wood', 'Textile', 'Gilt']
const ENERGIES: EnergyType[] = ['Peace', 'Power', 'Protection', 'Devotion', 'Wisdom', 'Abundance', 'Transformation', 'Liberation']

interface FilterBarProps {
  filters: ActiveFilters
  onChange: (filters: ActiveFilters) => void
  total: number
}

function Pill({
  label,
  active,
  accent,
  onClick,
}: {
  label: string
  active: boolean
  accent?: string
  onClick: () => void
}) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.96 }}
      className="relative font-sans text-[9px] tracking-[0.2em] uppercase px-3 py-1.5 border transition-colors duration-300"
      style={{
        borderColor: active ? (accent ?? '#D4AF37') : '#1E1E1E',
        color: active ? (accent ?? '#D4AF37') : '#444444',
        backgroundColor: active ? `${accent ?? '#D4AF37'}08` : 'transparent',
      }}
    >
      {label}
    </motion.button>
  )
}

export function FilterBar({ filters, onChange, total }: FilterBarProps) {
  const set = (partial: Partial<ActiveFilters>) => onChange({ ...filters, ...partial })
  const clear = () => onChange({ origin: null, material: null, energy: null })
  const hasAny = filters.origin || filters.material || filters.energy

  return (
    <motion.div
      className="sticky top-16 z-30 bg-[#0A0A0A] border-b border-[#111111] py-4 px-8 md:px-16"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: E }}
    >
      {/* Row 1: Origin */}
      <div className="flex items-center gap-3 mb-3 flex-wrap">
        <span className="font-sans text-[9px] tracking-[0.35em] uppercase text-[#2A2A2A] w-16 flex-shrink-0">Origin</span>
        <Pill label="All" active={!filters.origin} onClick={() => set({ origin: null })} />
        {COUNTRIES.map((c) => (
          <Pill
            key={c.code}
            label={c.name}
            active={filters.origin === c.code}
            accent={c.accent}
            onClick={() => set({ origin: filters.origin === c.code ? null : c.code })}
          />
        ))}
      </div>

      {/* Row 2: Material + Energy */}
      <div className="flex items-center gap-3 flex-wrap">
        <span className="font-sans text-[9px] tracking-[0.35em] uppercase text-[#2A2A2A] w-16 flex-shrink-0">Material</span>
        {MATERIALS.map((m) => (
          <Pill
            key={m}
            label={m}
            active={filters.material === m}
            onClick={() => set({ material: filters.material === m ? null : m })}
          />
        ))}
        <div className="w-px h-4 bg-[#1E1E1E] mx-1" />
        <span className="font-sans text-[9px] tracking-[0.35em] uppercase text-[#2A2A2A]">Energy</span>
        {ENERGIES.map((e) => (
          <Pill
            key={e}
            label={e}
            active={filters.energy === e}
            onClick={() => set({ energy: filters.energy === e ? null : e })}
          />
        ))}
      </div>

      {/* Results + clear */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#0F0F0F]">
        <span className="font-sans text-[9px] tracking-[0.2em] uppercase text-[#2A2A2A]">
          {total} {total === 1 ? 'work' : 'works'}
        </span>
        {hasAny && (
          <motion.button
            onClick={clear}
            className="font-sans text-[9px] tracking-[0.2em] uppercase text-[#333333] hover:text-[#D4AF37] transition-colors"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            Clear filters
          </motion.button>
        )}
      </div>
    </motion.div>
  )
}
