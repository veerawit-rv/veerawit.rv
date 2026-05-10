import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ARTWORKS, getArtworkById } from '@/lib/data'
import { SITE } from '@/lib/constants'
import { MasterpieceClient } from './MasterpieceClient'

export async function generateStaticParams() {
  return ARTWORKS.map((a) => ({ id: a.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  let artwork
  try {
    artwork = getArtworkById(id)
  } catch {
    return { title: 'Not Found' }
  }

  return {
    title: artwork.title,
    description: artwork.description,
    openGraph: {
      title: `${artwork.title} — ${SITE.name}`,
      description: `${artwork.century} · ${artwork.material} · ${artwork.origin}. ${artwork.description}`,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: artwork.title,
      description: artwork.description,
    },
  }
}

export default async function MasterpiecePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  let artwork
  try {
    artwork = getArtworkById(id)
  } catch {
    notFound()
  }

  return <MasterpieceClient artwork={artwork} />
}
