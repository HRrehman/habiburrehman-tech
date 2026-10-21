import 'server-only'
import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'
import type { Media } from '@/payload-types'

export const payload = cache(() => getPayload({ config }))

export const getSettings = cache(async () =>
  (await payload()).findGlobal({ slug: 'site-settings', depth: 1 }),
)
export const getHome = cache(async () => (await payload()).findGlobal({ slug: 'home-page', depth: 1 }))
export const getAbout = cache(async () => (await payload()).findGlobal({ slug: 'about-page', depth: 1 }))
export const getMentorship = cache(async () =>
  (await payload()).findGlobal({ slug: 'mentorship-page', depth: 1 }),
)

export const getServices = cache(async () =>
  (await payload()).find({ collection: 'services', sort: 'order', limit: 50, depth: 0 }).then((r) => r.docs),
)

export const getService = cache(async (slug: string) =>
  (await payload())
    .find({ collection: 'services', where: { slug: { equals: slug } }, limit: 1, depth: 1 })
    .then((r) => r.docs[0] ?? null),
)

/** The four-step working process shown on service pages. */
export const PROCESS = [
  ['Discover', 'A short call to understand your business, goals and audience, then a clear proposal with a fixed price.'],
  ['Design', 'Wireframes and a visual direction in your brand, approved by you before a single line of code.'],
  ['Develop', 'A fast, clean build with daily progress updates and a private staging link you can review anytime.'],
  ['Deliver', 'Launch, speed checks, training for your team and support after go-live. No disappearing acts.'],
] as const

export const getTools = cache(async () =>
  (await payload()).find({ collection: 'tools', sort: 'order', limit: 200, depth: 0 }).then((r) => r.docs),
)

export const getTestimonials = cache(async () =>
  (await payload()).find({ collection: 'testimonials', sort: 'order', limit: 30, depth: 1 }).then((r) => r.docs),
)

export const getProjects = cache(async (featuredOnly = false) =>
  (await payload())
    .find({
      collection: 'projects',
      sort: 'order',
      limit: 200,
      depth: 1,
      where: featuredOnly ? { featured: { equals: true } } : undefined,
    })
    .then((r) => r.docs),
)

export const getProject = cache(async (slug: string) =>
  (await payload())
    .find({ collection: 'projects', where: { slug: { equals: slug } }, limit: 1, depth: 1 })
    .then((r) => r.docs[0] ?? null),
)

export const getPosts = cache(async (limit = 100) =>
  (await payload())
    .find({
      collection: 'posts',
      sort: '-publishedAt',
      limit,
      depth: 1,
      where: { _status: { equals: 'published' } },
    })
    .then((r) => r.docs),
)

export const getPost = cache(async (slug: string) =>
  (await payload())
    .find({
      collection: 'posts',
      where: { slug: { equals: slug }, _status: { equals: 'published' } },
      limit: 1,
      depth: 1,
    })
    .then((r) => r.docs[0] ?? null),
)

/** Resolve an upload field to a URL (or the fallback when empty / not populated). */
export function mediaUrl(
  value: number | Media | null | undefined,
  size?: 'thumb' | 'card' | 'large',
  fallback?: string,
) {
  if (!value || typeof value !== 'object') return fallback
  return (size && value.sizes?.[size]?.url) || value.url || fallback
}

/** Social-proof avatar URLs from the Home global, or undefined to use the defaults. */
export function proofAvatars(home: { proofAvatars?: (number | Media)[] | null }) {
  const urls = (home.proofAvatars ?? []).map((m) => mediaUrl(m, 'thumb')).filter(Boolean) as string[]
  return urls.length ? urls : undefined
}

/** Habib's main photo from Site Settings, or the bundled default. */
export const profilePhoto = (settings: { profilePhoto?: number | Media | null }, size: 'thumb' | 'card' = 'card') =>
  mediaUrl(settings.profilePhoto, size, '/images/portrait-green.webp')!

export const formatDate = (date?: string | null) =>
  date
    ? new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : ''
