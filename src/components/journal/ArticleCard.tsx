'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import type { JournalArticle } from '@/lib/data'

const E = [0.16, 1, 0.3, 1] as [number, number, number, number]

export function ArticleCard({ article, index }: { article: JournalArticle; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: E, delay: index * 0.1 }}
    >
      <Link href={`/journal/${article.slug}`} className="group block border-t border-[#111111] py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Volume */}
          <div className="md:col-span-2 pt-1">
            <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#2A2A2A]">{article.volume}</span>
          </div>

          {/* Category + Title */}
          <div className="md:col-span-6">
            <p className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#D4AF37] mb-3">{article.category}</p>
            <h2 className="font-serif text-3xl md:text-4xl font-light text-[#C8C8C0] group-hover:text-[#F5F5F0] transition-colors duration-400 leading-[0.95] mb-3">
              {article.title}
            </h2>
            <p className="font-serif text-lg italic font-light text-[#555555] group-hover:text-[#777777] transition-colors duration-400">
              {article.subtitle}
            </p>
          </div>

          {/* Reading time + arrow */}
          <div className="md:col-span-4 flex flex-col justify-between items-end">
            <span className="font-sans text-[9px] tracking-[0.25em] uppercase text-[#2A2A2A]">
              {article.readingTime}
            </span>
            <motion.span
              className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#333333] group-hover:text-[#D4AF37] transition-colors duration-400"
              whileHover={{ x: 4 }}
            >
              Read →
            </motion.span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
