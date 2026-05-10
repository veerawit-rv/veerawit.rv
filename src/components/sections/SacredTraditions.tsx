'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { COUNTRIES } from '@/lib/constants'
import { useSanctuaryStore } from '@/hooks'

gsap.registerPlugin(ScrollTrigger)

const E = [0.16, 1, 0.3, 1] as [number, number, number, number]

export function SacredTraditions() {
  const sectionRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const setActiveCountry = useSanctuaryStore((s) => s.setActiveCountry)

  useEffect(() => {
    if (!sectionRef.current || !bgRef.current) return

    const panels = sectionRef.current.querySelectorAll<HTMLElement>('[data-country-panel]')
    const bg = bgRef.current

    const ctx = gsap.context(() => {
      panels.forEach((panel, i) => {
        const country = COUNTRIES[i]
        ScrollTrigger.create({
          trigger: panel,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => {
            gsap.to(bg, { backgroundColor: `${country.accent}10`, duration: 0.7, ease: 'power2.out' })
            setActiveCountry(country.code)
          },
          onEnterBack: () => {
            gsap.to(bg, { backgroundColor: `${country.accent}10`, duration: 0.7, ease: 'power2.out' })
            setActiveCountry(country.code)
          },
          onLeaveBack: () => {
            if (i === 0) {
              gsap.to(bg, { backgroundColor: 'transparent', duration: 0.7 })
              setActiveCountry(null)
            }
          },
          onLeave: () => {
            if (i === COUNTRIES.length - 1) {
              gsap.to(bg, { backgroundColor: 'transparent', duration: 0.7 })
              setActiveCountry(null)
            }
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [setActiveCountry])

  return (
    <section ref={sectionRef} className="relative py-32 px-8 md:px-16 border-t border-[#1A1A1A]">
      {/* Animated background */}
      <div ref={bgRef} className="absolute inset-0 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          className="mb-24"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: E }}
        >
          <p className="font-sans text-[9px] tracking-[0.55em] uppercase text-[#D4AF37] mb-5">Origins</p>
          <h2 className="font-serif font-light text-[#F5F5F0] leading-[0.9]" style={{ fontSize: 'clamp(2.5rem, 5vw, 68px)' }}>
            Five Sacred<br /><span className="italic">Traditions</span>
          </h2>
        </motion.div>

        {/* Country panels */}
        <div>
          {COUNTRIES.map((country, i) => (
            <motion.div
              key={country.code}
              data-country-panel
              className="group grid grid-cols-1 md:grid-cols-12 gap-6 border-t border-[#1A1A1A] py-10 cursor-pointer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease: E, delay: i * 0.06 }}
              whileHover={{ x: 6 }}
            >
              {/* Index */}
              <div className="md:col-span-1 pt-1">
                <span className="font-sans text-[10px] tracking-[0.3em] text-[#2A2A2A]">0{i + 1}</span>
              </div>

              {/* Country name */}
              <div className="md:col-span-3">
                <p className="font-sans text-[9px] tracking-[0.35em] uppercase text-[#444444] mb-3">
                  {country.nativeName}
                </p>
                <h3
                  className="font-serif font-light transition-colors duration-500 text-[#F5F5F0]"
                  style={{ fontSize: 'clamp(1.5rem, 2.5vw, 38px)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = country.accent }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = '#F5F5F0' }}
                >
                  {country.name}
                </h3>
              </div>

              {/* Tagline + traditions */}
              <div className="md:col-span-4 flex flex-col justify-center gap-4">
                <p
                  className="font-sans text-[10px] tracking-[0.25em] uppercase"
                  style={{ color: country.accent }}
                >
                  {country.tagline}
                </p>
                <div className="flex flex-wrap gap-2">
                  {country.traditions.map((t) => (
                    <span
                      key={t}
                      className="font-sans text-[9px] tracking-[0.15em] uppercase text-[#333333] border border-[#222222] px-3 py-1 group-hover:border-[#D4AF3730] transition-colors duration-500"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="md:col-span-4 flex items-center">
                <p className="font-sans text-xs text-[#444444] leading-relaxed">
                  {country.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
