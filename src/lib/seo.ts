import type { Metadata } from 'next'
import { SITE_URL } from '@/components/JsonLd'

const NAME = 'Habib ur Rehman'
const DEFAULT_IMAGE = { url: '/og.png', width: 1200, height: 630, alt: 'Habib ur Rehman, full-stack web developer' }

type Input = {
  title: string
  description?: string | null
  /** Path of the page, e.g. "/services". Used for the canonical and the share URL. */
  path: string
  /** Skip the " | Habib ur Rehman" ending (long titles get cut off in Google). */
  bareTitle?: boolean
  image?: { url: string; width?: number; height?: number; alt?: string }
  article?: { publishedTime?: string; modifiedTime?: string; section?: string }
}

/**
 * Title, description, canonical and share cards for one page. Next.js replaces the whole openGraph object
 * instead of merging it, so a page that sets only a title would otherwise be shared with the home page's text.
 */
export function pageMeta({ title, description, path, bareTitle, image, article }: Input): Metadata {
  const shareTitle = bareTitle || title.includes(NAME) ? title : `${title} | ${NAME}`
  const desc = description || undefined
  const images = [image ?? DEFAULT_IMAGE]
  const shared = { siteName: NAME, locale: 'en_US', url: `${SITE_URL}${path}`, title: shareTitle, description: desc, images }
  return {
    title: { absolute: shareTitle },
    description: desc,
    alternates: { canonical: path },
    openGraph: article ? { ...shared, type: 'article', authors: [NAME], ...article } : { ...shared, type: 'website' },
    twitter: { card: 'summary_large_image', title: shareTitle, description: desc, images: images.map((i) => i.url) },
  }
}
