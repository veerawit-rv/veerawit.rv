'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const E = [0.16, 1, 0.3, 1] as [number, number, number, number]

type Step = 1 | 2 | 3 | 4
type Intent = 'investment' | 'display' | 'ceremonial' | 'gift' | ''

interface InquiryData {
  name: string
  email: string
  country: string
  phone: string
  intent: Intent
  notes: string
  consecration: boolean
}

const INITIAL: InquiryData = {
  name: '', email: '', country: '', phone: '',
  intent: '', notes: '', consecration: false,
}

const INTENTS: { value: Intent; label: string; description: string }[] = [
  { value: 'investment',  label: 'Private Collection', description: 'As a significant addition to a fine art portfolio' },
  { value: 'display',     label: 'Museum / Institution', description: 'For public exhibition and educational purpose' },
  { value: 'ceremonial',  label: 'Active Worship',       description: 'For devotional use in a personal or temple setting' },
  { value: 'gift',        label: 'Sacred Gift',          description: 'As a consecrated gift for a person of significance' },
]

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="block font-sans text-[9px] tracking-[0.35em] uppercase text-[#444444] mb-2">
      {children}
    </label>
  )
}

function TextInput({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full bg-transparent border-b border-[#1A1A1A] pb-2 font-serif text-xl font-light text-[#F5F5F0] placeholder:text-[#1E1E1E] focus:outline-none focus:border-[#D4AF37] transition-colors duration-400"
    />
  )
}

export function InquiryModal({
  isOpen,
  onClose,
  artworkTitle,
  accent,
}: {
  isOpen: boolean
  onClose: () => void
  artworkTitle: string
  accent: string
}) {
  const [step, setStep] = useState<Step>(1)
  const [dir, setDir] = useState(1)
  const [data, setData] = useState<InquiryData>(INITIAL)

  const set = (partial: Partial<InquiryData>) => setData((d) => ({ ...d, ...partial }))

  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => { setStep(1); setData(INITIAL) }, 600)
    }
  }, [isOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    if (isOpen) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  const go = (next: Step) => { setDir(next > step ? 1 : -1); setStep(next) }

  const variants = {
    enter:  (d: number) => ({ x: d > 0 ? 40 : -40, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit:   (d: number) => ({ x: d > 0 ? -40 : 40, opacity: 0 }),
  }

  const StepContent = () => {
    if (step === 1) return (
      <div className="space-y-8">
        <div>
          <FieldLabel>Full Name</FieldLabel>
          <TextInput value={data.name} onChange={(v) => set({ name: v })} placeholder="Your name" />
        </div>
        <div>
          <FieldLabel>Email Address</FieldLabel>
          <TextInput value={data.email} onChange={(v) => set({ email: v })} placeholder="your@email.com" />
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <FieldLabel>Country</FieldLabel>
            <TextInput value={data.country} onChange={(v) => set({ country: v })} placeholder="Country of residence" />
          </div>
          <div>
            <FieldLabel>Phone (Optional)</FieldLabel>
            <TextInput value={data.phone} onChange={(v) => set({ phone: v })} placeholder="+1 000 000 0000" />
          </div>
        </div>
      </div>
    )

    if (step === 2) return (
      <div className="space-y-3">
        <p className="font-sans text-[9px] tracking-[0.35em] uppercase text-[#444444] mb-6">Acquisition Intent</p>
        {INTENTS.map((intent) => (
          <motion.button
            key={intent.value}
            className="w-full text-left p-4 border transition-colors duration-300"
            style={{
              borderColor: data.intent === intent.value ? accent : '#1A1A1A',
              backgroundColor: data.intent === intent.value ? `${accent}08` : 'transparent',
            }}
            onClick={() => set({ intent: intent.value })}
            whileHover={{ x: 4 }}
          >
            <p className="font-serif text-lg font-light mb-1" style={{ color: data.intent === intent.value ? accent : '#888888' }}>
              {intent.label}
            </p>
            <p className="font-sans text-[10px] text-[#333333]">{intent.description}</p>
          </motion.button>
        ))}
      </div>
    )

    if (step === 3) return (
      <div className="space-y-8">
        <div>
          <FieldLabel>Additional Notes or Questions</FieldLabel>
          <textarea
            value={data.notes}
            onChange={(e) => set({ notes: e.target.value })}
            placeholder="Share any specific requirements, questions about provenance, or special handling needs…"
            rows={5}
            className="w-full bg-transparent border border-[#1A1A1A] p-4 font-sans text-sm text-[#888888] placeholder:text-[#1E1E1E] focus:outline-none focus:border-[#D4AF37] transition-colors duration-400 resize-none leading-relaxed"
          />
        </div>

        {/* Ritual of Consecration */}
        <div
          className="border p-5 cursor-pointer transition-colors duration-300"
          style={{ borderColor: data.consecration ? accent : '#1A1A1A' }}
          onClick={() => set({ consecration: !data.consecration })}
        >
          <div className="flex items-start gap-4">
            <div
              className="w-4 h-4 border flex-shrink-0 mt-0.5 flex items-center justify-center transition-colors duration-300"
              style={{ borderColor: data.consecration ? accent : '#2A2A2A', backgroundColor: data.consecration ? `${accent}20` : 'transparent' }}
            >
              {data.consecration && <div className="w-2 h-2" style={{ backgroundColor: accent }} />}
            </div>
            <div>
              <p className="font-serif text-base font-light mb-1" style={{ color: data.consecration ? accent : '#666666' }}>
                Ritual of Consecration — พิธีเบิกเนตร
              </p>
              <p className="font-sans text-[10px] text-[#333333] leading-relaxed">
                Request a traditional consecration ceremony conducted by a qualified monk or priest, performed at the work's final home. This sacred rite activates the spiritual presence of the deity and is standard practice for devotional collectors.
              </p>
            </div>
          </div>
        </div>
      </div>
    )

    // Step 4 — Confirmation
    return (
      <div className="text-center py-8">
        <motion.div
          className="w-12 h-12 border mx-auto mb-8 rotate-45"
          style={{ borderColor: accent }}
          animate={{ rotate: [45, 90, 45] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <p className="font-serif text-2xl font-light text-[#F5F5F0] mb-4">Inquiry Received</p>
        <p className="font-sans text-xs text-[#555555] leading-relaxed max-w-xs mx-auto mb-8">
          Our curatorial team will review your inquiry with absolute discretion and respond within 48 hours.
        </p>
        <div className="border-t border-[#1A1A1A] pt-6 space-y-2">
          {[
            ['Artwork', artworkTitle.split('—')[0].trim()],
            ['Contact', data.email],
            ['Intent', INTENTS.find((i) => i.value === data.intent)?.label ?? '—'],
            ['Consecration', data.consecration ? 'Requested' : 'Not requested'],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between">
              <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#333333]">{k}</span>
              <span className="font-sans text-[10px] text-[#666666]">{v}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  const canAdvance = (
    (step === 1 && data.name && data.email) ||
    (step === 2 && data.intent) ||
    (step === 3)
  )

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-[#030303] cursor-pointer"
            style={{ opacity: 0.88 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="relative bg-[#0A0A0A] border border-[#1A1A1A] w-full max-w-lg max-h-[90vh] overflow-y-auto"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.5, ease: E }}
          >
            {/* Header */}
            <div className="px-8 pt-8 pb-6 border-b border-[#111111]">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-sans text-[9px] tracking-[0.4em] uppercase mb-2" style={{ color: accent }}>
                    Private Inquiry — Step {step} of 4
                  </p>
                  <p className="font-serif text-lg font-light text-[#F5F5F0] leading-snug" style={{ maxWidth: '320px' }}>
                    {artworkTitle.split('—')[0].trim()}
                  </p>
                </div>
                <button onClick={onClose} className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#2A2A2A] hover:text-[#D4AF37] transition-colors">
                  Close
                </button>
              </div>
              {/* Progress */}
              <div className="flex gap-1 mt-5">
                {([1, 2, 3, 4] as Step[]).map((s) => (
                  <div key={s} className="h-px flex-1 transition-colors duration-400"
                    style={{ backgroundColor: s <= step ? accent : '#1A1A1A' }}
                  />
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="px-8 py-8 min-h-[320px]">
              <AnimatePresence mode="wait" custom={dir}>
                <motion.div
                  key={step}
                  custom={dir}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.35, ease: E }}
                >
                  <StepContent />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer */}
            {step < 4 && (
              <div className="px-8 pb-8 flex items-center justify-between">
                {step > 1 ? (
                  <button
                    onClick={() => go((step - 1) as Step)}
                    className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#333333] hover:text-[#D4AF37] transition-colors"
                  >
                    Back
                  </button>
                ) : <div />}
                <motion.button
                  onClick={() => go(step === 3 ? 4 : (step + 1) as Step)}
                  disabled={!canAdvance}
                  whileHover={canAdvance ? { scale: 1.02 } : {}}
                  whileTap={canAdvance ? { scale: 0.98 } : {}}
                  className="font-sans text-xs tracking-[0.25em] uppercase px-10 py-3 border transition-all duration-400 disabled:opacity-20"
                  style={{ borderColor: accent, color: accent }}
                >
                  {step === 3 ? 'Submit Inquiry' : 'Continue'}
                </motion.button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
