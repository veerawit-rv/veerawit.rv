import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { JOURNAL_ARTICLES, getArticleBySlug } from '@/lib/data'
import { SITE } from '@/lib/constants'
import { ArticleContent } from '@/components/journal'

export async function generateStaticParams() {
  return JOURNAL_ARTICLES.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  let article
  try { article = getArticleBySlug(slug) } catch { return { title: 'Not Found' } }

  return {
    title: `${article.title} — ${article.subtitle}`,
    description: article.leadParagraph,
    openGraph: {
      title: `${article.title} — ${SITE.name} Journal`,
      description: article.leadParagraph,
      type: 'article',
    },
  }
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  let article
  try { article = getArticleBySlug(slug) } catch { notFound() }
  return <ArticleContent article={article} />
}
