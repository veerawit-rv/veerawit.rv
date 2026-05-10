'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import type { JournalArticle } from '@/lib/data'
import { Footer } from '@/components/shared'

const E = [0.16, 1, 0.3, 1] as [number, number, number, number]

export function ArticleContent({ article }: { article: JournalArticle }) {
  return (
    <>
      <article className="min-h-screen">
        {/* Header */}
        <header className="pt-36 pb-20 px-8 md:px-16 border-b border-[#111111]">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: E }}
            >
              {/* Breadcrumb */}
              <div className="flex items-center gap-3 mb-8">
                <Link href="/journal" className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#2A2A2A] hover:text-[#D4AF37] transition-colors">
                  The Journal
                </Link>
                <span className="text-[#1A1A1A]">/</span>
                <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#D4AF37]">{article.category}</span>
              </div>

              {/* Volume */}
              <p className="font-sans text-[9px] tracking-[0.4em] uppercase text-[#333333] mb-6">{article.volume}</p>

              {/* Title */}
              <h1
                className="font-serif font-light text-[#F5F5F0] leading-[0.88] mb-4"
                style={{ fontSize: 'clamp(2.8rem, 6vw, 76px)', letterSpacing: '-0.02em' }}
              >
                {article.title}
              </h1>

              <p className="font-serif text-2xl italic font-light text-[#555555] mb-10">
                {article.subtitle}
              </p>

              {/* Meta */}
              <div className="flex items-center gap-6 border-t border-[#111111] pt-6">
                <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#333333]">{article.author}</span>
                <span className="w-px h-3 bg-[#1A1A1A]" />
                <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#333333]">{article.readingTime}</span>
              </div>
            </motion.div>
          </div>
        </header>

        {/* Lead paragraph */}
        <div className="py-16 px-8 md:px-16 border-b border-[#111111]">
          <div className="max-w-3xl mx-auto">
            <motion.p
              className="font-serif text-xl font-light text-[#A0A0A0] leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, ease: E, delay: 0.2 }}
              style={{ fontSize: 'clamp(1.1rem, 2vw, 20px)' }}
            >
              {article.leadParagraph}
            </motion.p>
          </div>
        </div>

        {/* Body */}
        <div className="py-16 px-8 md:px-16">
          <div className="max-w-3xl mx-auto space-y-16">
            {article.sections.map((section, i) => (
              <motion.div
                key={section.heading}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, ease: E }}
              >
                <h2 className="font-serif text-2xl font-light text-[#F5F5F0] mb-6">{section.heading}</h2>
                <p className="font-sans text-sm text-[#666666] leading-[1.85]">{section.body}</p>

                {/* Pull quote after second section */}
                {i === 1 && (
                  <motion.blockquote
                    className="mt-12 mb-0 pl-8 border-l-2"
                    style={{ borderColor: '#D4AF3750' }}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: E, delay: 0.2 }}
                  >
                    <p className="font-serif text-xl italic font-light text-[#D4AF37] leading-relaxed">
                      {article.pullQuote}
                    </p>
                  </motion.blockquote>
                )}
              </motion.div>
            ))}

            {/* Citations */}
            <motion.div
              className="border-t border-[#111111] pt-12"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: E }}
            >
              <p className="font-sans text-[9px] tracking-[0.4em] uppercase text-[#333333] mb-6">References</p>
              <ol className="space-y-3">
                {article.citations.map((cite, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="font-sans text-[9px] text-[#2A2A2A] flex-shrink-0 mt-0.5">{i + 1}.</span>
                    <p className="font-sans text-xs text-[#444444] italic leading-relaxed">{cite}</p>
                  </li>
                ))}
              </ol>
            </motion.div>
          </div>
        </div>
      </article>

      {/* Related artwork CTA */}
      {article.relatedArtworkId && (
        <section className="py-20 px-8 md:px-16 border-t border-[#111111] text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: E }}
          >
            <p className="font-sans text-[9px] tracking-[0.4em] uppercase text-[#D4AF37] mb-6">Related Work</p>
            <Link
              href={`/collections/${article.relatedArtworkId}`}
              className="inline-block font-sans text-xs tracking-[0.25em] uppercase border border-[#D4AF37] text-[#D4AF37] px-12 py-4 hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-all duration-400"
            >
              View in the Collection
            </Link>
          </motion.div>
        </section>
      )}

      {/* Back to journal */}
      <div className="py-12 px-8 md:px-16 border-t border-[#111111] flex items-center gap-8">
        <Link
          href="/journal"
          className="font-sans text-[9px] tracking-[0.35em] uppercase text-[#333333] hover:text-[#D4AF37] transition-colors"
        >
          ← The Journal
        </Link>
      </div>

      <Footer />
    </>
  )
}
