'use client'

import { motion } from 'framer-motion'

const E = [0.16, 1, 0.3, 1] as [number, number, number, number]

const SERVICES = [
  {
    title: 'Expert Museum-Grade Crating',
    description: 'Each piece is packed by specialists trained in transporting irreplaceable sacred objects. Custom-built crates with climate-controlled foam suspension.',
  },
  {
    title: 'Climate-Controlled Transport',
    description: 'Temperature and humidity monitored throughout transit. Dedicated art courier services with 24/7 tracking and insurance to full replacement value.',
  },
  {
    title: 'Installation & Display Guidance',
    description: 'Our team advises on lighting, orientation, and display conditions — ensuring the piece is experienced exactly as it was in the gallery.',
  },
  {
    title: 'Scholarly Documentation Package',
    description: 'Full provenance dossier, authentication certificate, high-resolution archival photography, and scholarly references included with every acquisition.',
  },
  {
    title: 'Post-Acquisition Support',
    description: 'Lifetime relationship with our curatorial team for appraisals, insurance documentation, and future acquisition guidance.',
  },
  {
    title: 'Ritual of Consecration — พิธีเบิกเนตร',
    description: 'For devotional collectors, we can arrange a traditional consecration ceremony by a qualified monk or Brahmin priest — conducted at the work\'s new home to spiritually activate its presence.',
    isSpecial: true,
  },
]

export function WhiteGloveSection({ accent }: { accent: string }) {
  return (
    <section className="py-24 border-t border-[#111111]">
      <div className="max-w-7xl mx-auto px-8 md:px-16">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: E }}
        >
          <p className="font-sans text-[9px] tracking-[0.55em] uppercase text-[#D4AF37] mb-4">White-Glove Service</p>
          <h2 className="font-serif font-light text-[#F5F5F0] leading-[0.9]" style={{ fontSize: 'clamp(1.8rem, 3vw, 44px)' }}>
            The Ritual of<br /><span className="italic">Acquisition</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#111111]">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              className="bg-[#0A0A0A] p-7 relative"
              style={{ borderLeft: service.isSpecial ? `1px solid ${accent}30` : 'none' }}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: E, delay: i * 0.07 }}
            >
              {service.isSpecial && (
                <div
                  className="absolute top-0 left-0 right-0 h-px"
                  style={{ backgroundColor: accent, opacity: 0.4 }}
                />
              )}
              <p
                className="font-serif text-base font-light mb-3 leading-snug"
                style={{ color: service.isSpecial ? accent : '#A0A0A0' }}
              >
                {service.title}
              </p>
              <p className="font-sans text-xs text-[#444444] leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
