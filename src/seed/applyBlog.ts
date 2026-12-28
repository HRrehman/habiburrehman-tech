import path from 'path'
import type { Payload, PayloadRequest } from 'payload'
import { BLOG_POSTS } from './blog'
import { toLexical } from './lexical'

/** Creates or updates the posts in BLOG_POSTS (matched by slug), with their branded cover images. Pass slugs to touch only those. */
export async function applyBlog(payload: Payload, req?: PayloadRequest, slugs?: string[]) {
  const ctx = { req, overrideAccess: true, depth: 0 } as const
  for (const p of BLOG_POSTS.filter((x) => !slugs || slugs.includes(x.slug))) {
    const existingMedia = await payload.find({ collection: 'media', where: { alt: { equals: p.cover.alt } }, limit: 1, ...ctx })
    const coverId =
      existingMedia.docs[0]?.id ??
      (
        await payload.create({
          collection: 'media',
          data: { alt: p.cover.alt },
          filePath: path.resolve(process.cwd(), 'public/images/blog', p.cover.file),
          ...ctx,
        })
      ).id

    const data = {
      title: p.title,
      slug: p.slug,
      category: p.category as never,
      excerpt: p.excerpt,
      coverImage: coverId,
      readTime: p.readTime,
      featured: p.featured ?? false,
      publishedAt: new Date(p.publishedAt).toISOString(),
      content: toLexical(p.body) as never,
      seo: { metaTitle: p.metaTitle, metaDescription: p.metaDescription },
      _status: 'published' as const,
    }
    const found = await payload.find({ collection: 'posts', where: { slug: { equals: p.slug } }, limit: 1, draft: true, ...ctx })
    if (found.docs[0]) await payload.update({ collection: 'posts', id: found.docs[0].id, data, ...ctx })
    else await payload.create({ collection: 'posts', data, ...ctx })
  }
}
