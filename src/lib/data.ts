import 'server-only'
import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'
import type { Media, Testimonial } from '@/payload-types'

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

/** Published and due: a post with a future date goes live by itself on that day (pages refresh hourly). */
const livePosts = () => ({
  _status: { equals: 'published' as const },
  publishedAt: { less_than_equal: new Date().toISOString() },
})

export const getPosts = cache(async (limit = 100) =>
  (await payload())
    .find({
      collection: 'posts',
      sort: '-publishedAt',
      limit,
      depth: 1,
      where: livePosts(),
    })
    .then((r) => r.docs),
)

export const getPost = cache(async (slug: string) =>
  (await payload())
    .find({
      collection: 'posts',
      where: { slug: { equals: slug }, ...livePosts() },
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

/** YouTube / Vimeo page URL → embeddable player URL (+ YouTube thumbnail). */
export function videoEmbed(url?: string | null): { embed: string; thumb?: string } | null {
  if (!url) return null
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/)
  if (yt) return { embed: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0`, thumb: `https://i.ytimg.com/vi/${yt[1]}/hqdefault.jpg` }
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/)
  if (vimeo) return { embed: `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1` }
  return null
}

/** Testimonials that have a video (file or link), shaped for <VideoReviews>. */
export function videoReviews(testimonials: Testimonial[]) {
  return testimonials
    .map((t) => {
      const src = typeof t.videoFile === 'object' && t.videoFile ? t.videoFile.url : null
      const ext = src ? null : videoEmbed(t.videoUrl)
      if (!src && !ext) return null
      return {
        id: t.id,
        name: t.name,
        role: t.role,
        quote: t.quote,
        src,
        embed: ext?.embed ?? null,
        poster: mediaUrl(t.poster, 'card') ?? ext?.thumb ?? null,
      }
    })
    .filter((v): v is NonNullable<typeof v> => v !== null)
}
