'use client'

import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSanctuaryStore } from '@/hooks'
import { useMousePosition } from '@/hooks'

export function SanctuaryModeOverlay() {
  const isImmersive = useSanctuaryStore((s) => s.isImmersive)
  const { x, y } = useMousePosition()
  const candleRef = useRef<HTMLDivElement>(null)

  /* Stamp data-sanctuary on <body> so CSS can reveal hidden gold details */
  useEffect(() => {
    if (isImmersive) {
      document.body.setAttribute('data-sanctuary', 'true')
    } else {
      document.body.removeAttribute('data-sanctuary')
    }
  }, [isImmersive])

  /* Move candlelight without React re-renders for performance */
  useEffect(() => {
    if (!candleRef.current || !isImmersive) return
    candleRef.current.style.background = `radial-gradient(
      circle 360px at ${x}px ${y}px,
      rgba(212,175,55,0.13) 0%,
      rgba(212,175,55,0.05) 35%,
      transparent 65%
    )`
  }, [x, y, isImmersive])

  return (
    <AnimatePresence>
      {isImmersive && (
        <>
          {/* Dimming veil */}
          <motion.div
            className="fixed inset-0 z-[80] pointer-events-none"
            style={{ backgroundColor: 'rgba(4,4,4,0.72)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
          />
          {/* Candlelight radial following cursor */}
          <div ref={candleRef} className="fixed inset-0 z-[81] pointer-events-none" />
        </>
      )}
    </AnimatePresence>
  )
}
