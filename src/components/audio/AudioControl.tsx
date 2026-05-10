'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSanctuaryStore } from '@/hooks/useSanctuaryStore'
import { useAudioEngine } from '@/hooks/useAudioEngine'
import type { CountryCode } from '@/lib/constants'

/* Ableton-style bars — 4 columns with independent timing */
function AudioBars({ active }: { active: boolean }) {
  const timings = [0.7, 1.1, 0.9, 1.3]
  const delays  = [0, 0.15, 0.05, 0.22]

  return (
    <div className="flex items-end gap-[2px] h-3.5">
      {timings.map((dur, i) => (
        <motion.div
          key={i}
          className="w-[2px] rounded-full bg-[#D4AF37]"
          animate={active
            ? { height: ['30%', '100%', '55%', '85%', '30%'] }
            : { height: '18%', opacity: 0.3 }
          }
          transition={{
            repeat: active ? Infinity : 0,
            duration: dur,
            delay: delays[i],
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

export function AudioControl() {
  const activeCountry = useSanctuaryStore((s) => s.activeCountry)
  const { start, stop, getPresetName } = useAudioEngine()
  const [isPlaying, setIsPlaying] = useState(false)
  const [label, setLabel] = useState('')

  /* Auto-transition soundscape when activeCountry changes */
  useEffect(() => {
    if (!isPlaying) return
    const code = activeCountry ?? 'IN'
    start(code as CountryCode)
    setLabel(getPresetName(code))
  }, [activeCountry, isPlaying, start, getPresetName])

  const toggle = () => {
    if (isPlaying) {
      stop()
      setIsPlaying(false)
    } else {
      const code = activeCountry ?? 'IN'
      start(code as CountryCode)
      setLabel(getPresetName(code))
      setIsPlaying(true)
    }
  }

  return (
    <button
      onClick={toggle}
      className="flex items-center gap-2.5 group"
      aria-label={isPlaying ? 'Mute ambient audio' : 'Play ambient audio'}
    >
      <AudioBars active={isPlaying} />

      <AnimatePresence mode="wait">
        {isPlaying && label ? (
          <motion.span
            key={label}
            className="font-sans text-[8px] tracking-[0.3em] uppercase text-[#D4AF37] hidden lg:block"
            initial={{ opacity: 0, x: -4 }}
            animate={{ opacity: 0.7, x: 0 }}
            exit={{ opacity: 0, x: 4 }}
            transition={{ duration: 0.4 }}
          >
            {label}
          </motion.span>
        ) : (
          <motion.span
            key="muted"
            className="font-sans text-[8px] tracking-[0.3em] uppercase text-[#2A2A2A] hidden lg:block group-hover:text-[#444444] transition-colors"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            Audio
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  )
}
