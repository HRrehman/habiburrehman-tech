import type { MetadataRoute } from 'next'
import { getPosts, getProjects, getServices } from '@/lib/data'
import { isSampleProject } from '@/lib/sampleProjects'

const SITE_URL = (process.env.NEXT_PUBLIC_SERVER_URL || 'https://habiburrehman.tech').replace(/\/$/, '')

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, projects, services] = await Promise.all([getPosts(), getProjects(), getServices()])
  const pages: [string, number, MetadataRoute.Sitemap[number]['changeFrequency']][] = [
    ['', 1, 'weekly'],
    ['/services', 0.9, 'monthly'],
    ['/portfolio', 0.8, 'weekly'],
    ['/about', 0.7, 'monthly'],
    ['/blog', 0.8, 'weekly'],
    ['/toolkit', 0.7, 'monthly'],
    ['/mentorship', 0.7, 'monthly'],
    ['/contact', 0.6, 'yearly'],
    ['/cv', 0.6, 'monthly'],
    ['/privacy-terms', 0.2, 'yearly'],
  ]
  return [
    ...pages.map(([p, priority, changeFrequency]) => ({ url: `${SITE_URL}${p}`, priority, changeFrequency })),
    ...services.map((s) => ({ url: `${SITE_URL}/services/${s.slug}`, lastModified: s.updatedAt, priority: 0.9 })),
    ...posts.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.updatedAt, priority: 0.7 })),
    ...projects.filter((p) => !isSampleProject(p.slug)).map((p) => ({ url: `${SITE_URL}/portfolio/${p.slug}`, lastModified: p.updatedAt, priority: 0.6 })),
  ]
}
