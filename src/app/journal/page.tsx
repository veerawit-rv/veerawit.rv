import type { Metadata } from 'next'
import { JOURNAL_ARTICLES } from '@/lib/data'
import { SITE } from '@/lib/constants'
import { ArticleCard } from '@/components/journal'
import { Footer } from '@/components/shared'

export const metadata: Metadata = {
  title: 'The Journal',
  description: `Scholarly essays on Himalayan sacred art — ${SITE.name}`,
  openGraph: {
    title: `The Dewaart Journal`,
    description: 'Deep-dive essays on the sacred arts of India, Nepal, Myanmar, Thailand, and Bhutan.',
  },
}

export default function JournalPage() {
  return (
    <div className="min-h-screen">
      {/* Masthead */}
      <header className="pt-36 pb-20 px-8 md:px-16 border-b border-[#111111]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-8">
            <p className="font-sans text-[9px] tracking-[0.55em] uppercase text-[#D4AF37] mb-5">
              The Dewaart Journal · Volume I
            </p>
            <h1
              className="font-serif font-light text-[#F5F5F0] leading-[0.88]"
              style={{ fontSize: 'clamp(3rem, 7vw, 92px)', letterSpacing: '-0.025em' }}
            >
              Scholarly<br /><span className="italic">Archive</span>
            </h1>
          </div>
          <div className="md:col-span-4 md:text-right">
            <p className="font-sans text-xs text-[#444444] leading-relaxed max-w-xs ml-auto">
              Deep-dive scholarship on the sacred arts of five Himalayan traditions — published by the curatorial department of The Dewaart.
            </p>
          </div>
        </div>
      </header>

      {/* Issue header */}
      <div className="px-8 md:px-16 py-8 border-b border-[#0D0D0D]">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <p className="font-sans text-[9px] tracking-[0.4em] uppercase text-[#2A2A2A]">
            {JOURNAL_ARTICLES.length} Essays · Ongoing Publication
          </p>
          <p className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#2A2A2A]">
            2025 — 2026
          </p>
        </div>
      </div>

      {/* Article list */}
      <div className="px-8 md:px-16 pb-24">
        <div className="max-w-7xl mx-auto">
          {JOURNAL_ARTICLES.map((article, i) => (
            <ArticleCard key={article.slug} article={article} index={i} />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}
