import type { MetadataRoute } from 'next'
import { getPosts, getProjects } from '@/lib/data'

const SITE_URL = process.env.NEXT_PUBLIC_SERVER_URL || 'https://habiburrehman.tech'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, projects] = await Promise.all([getPosts(), getProjects()])
  const pages = ['', '/about', '/services', '/portfolio', '/blog', '/mentorship', '/toolkit', '/contact', '/privacy-terms']
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: 'weekly' as const })),
    ...posts.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.updatedAt })),
    ...projects.map((p) => ({ url: `${SITE_URL}/portfolio/${p.slug}`, lastModified: p.updatedAt })),
  ]
}
