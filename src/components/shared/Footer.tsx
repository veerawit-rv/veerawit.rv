'use client'

import Link from 'next/link'
import { SITE, COUNTRIES } from '@/lib/constants'
import { useCurrencyStore } from '@/hooks/useCurrencyStore'

const CURRENCIES = ['USD', 'EUR', 'THB', 'SGD'] as const

function CurrencySwitcher() {
  const { currency, setCurrency } = useCurrencyStore()
  return (
    <div className="flex items-center gap-1">
      {CURRENCIES.map((c) => (
        <button
          key={c}
          onClick={() => setCurrency(c)}
          className="font-sans text-[9px] tracking-[0.2em] uppercase px-2 py-1 transition-colors duration-300"
          style={{
            color: currency === c ? '#D4AF37' : '#2A2A2A',
            borderBottom: currency === c ? '1px solid #D4AF3760' : '1px solid transparent',
          }}
        >
          {c}
        </button>
      ))}
    </div>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-[#1A1A1A] bg-[#050505] py-16 px-8 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">

        {/* Brand */}
        <div className="md:col-span-2">
          <p className="font-serif text-2xl font-light text-[#F5F5F0] mb-2">{SITE.name}</p>
          <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#555555] mb-6">
            {SITE.tagline}
          </p>
          <p className="font-sans text-xs text-[#555555] leading-relaxed max-w-sm">
            {SITE.description}
          </p>
        </div>

        {/* Origins */}
        <div>
          <p className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#D4AF37] mb-6">Origins</p>
          <ul className="space-y-3">
            {COUNTRIES.map((c) => (
              <li key={c.code}>
                <Link
                  href={`/collections?origin=${c.code}`}
                  className="font-sans text-xs text-[#555555] hover:text-[#D4AF37] transition-colors"
                >
                  {c.name} — {c.nativeName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Links */}
        <div>
          <p className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#D4AF37] mb-6">Gallery</p>
          <ul className="space-y-3">
            {['Collections', 'Provenance', 'Acquire', 'About', 'Contact'].map((l) => (
              <li key={l}>
                <Link
                  href={`/${l.toLowerCase()}`}
                  className="font-sans text-xs text-[#555555] hover:text-[#D4AF37] transition-colors"
                >
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-[#1A1A1A] flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-sans text-[10px] text-[#333333]">
          © {new Date().getFullYear()} The Dewaart. All rights reserved.
        </p>
        <CurrencySwitcher />
        <div className="flex gap-6">
          {['Privacy', 'Terms', 'Shipping'].map((l) => (
            <Link
              key={l}
              href={`/${l.toLowerCase()}`}
              className="font-sans text-[10px] text-[#333333] hover:text-[#555555] transition-colors"
            >
              {l}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}
