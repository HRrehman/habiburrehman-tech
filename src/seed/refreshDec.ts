import type { Payload, PayloadRequest } from 'payload'
import { applyBlog } from './applyBlog'

export const MENTOR_TOPICS = [
  { icon: 'user', text: 'Landing your first international clients', description: 'Where to find them, what to send and how to turn a first project into a long-term client.' },
  { icon: 'wrench', text: 'Pricing, proposals and packages', description: 'Price by value, write proposals that win and stop undercharging for your work.' },
  { icon: 'design', text: 'Profiles & personal brand', description: 'Fiverr, Upwork and LinkedIn profile reviews, plus building a brand as a developer.' },
  { icon: 'wordpress', text: 'WordPress & WooCommerce problems', description: 'Stuck on a build, a bug or a slow site? We debug and fix it together on the call.' },
  { icon: 'app', text: 'Moving into full-stack', description: 'A practical roadmap from WordPress to React, Next.js and Node.js web apps.' },
  { icon: 'ai', text: 'Using AI in your dev work', description: 'Ship faster with AI for code, content and client work, without losing quality.' },
]

/** December 2026 content refresh: two-line hero, mentorship topics, SEO blog rewrite with covers. */
export async function applyDecRefresh(payload: Payload, req?: PayloadRequest) {
  const ctx = { req, overrideAccess: true, depth: 0 } as const
  await payload.updateGlobal({
    slug: 'home-page',
    data: { heroHeadline: 'I build {rotate}\nthat grow businesses.' },
    ...ctx,
  })
  await payload.updateGlobal({
    slug: 'mentorship-page',
    data: { topics: MENTOR_TOPICS.map((t) => ({ ...t, icon: t.icon as never })) },
    ...ctx,
  })
  await applyBlog(payload, req)
}
