import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-sqlite'
import { applyBlog } from '../seed/applyBlog'

const NEW_POSTS = [
  'how-much-does-a-website-cost',
  'why-your-website-is-not-getting-customers',
  'woocommerce-vs-shopify',
  'redesign-website-without-losing-seo',
]

/** Search titles for the two services that had none. */
const SERVICE_SEO: Record<string, { metaTitle: string; metaDescription: string }> = {
  'speed-core-web-vitals': {
    metaTitle: 'WordPress Speed Optimization Service',
    metaDescription:
      'Slow WordPress or WooCommerce site? I find the real cause and fix hosting, caching, plugins, images and database bloat to improve load time and Core Web Vitals.',
  },
  'care-security-maintenance': {
    metaTitle: 'WordPress Maintenance & Security Plans',
    metaDescription:
      'WordPress maintenance done for you: updates, backups, uptime monitoring and security for websites and web apps, so you can focus on running the business.',
  },
}

// Content-only: four weekly posts (three of them dated in January, they go live by themselves) and service SEO.
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  await applyBlog(payload, req, NEW_POSTS)

  const ctx = { req, overrideAccess: true, depth: 0 } as const
  for (const [slug, seo] of Object.entries(SERVICE_SEO)) {
    const { docs } = await payload.find({ collection: 'services', where: { slug: { equals: slug } }, limit: 1, ...ctx })
    // Never replace something typed in the dashboard.
    if (docs[0] && !docs[0].seo?.metaTitle)
      await payload.update({ collection: 'services', id: docs[0].id, data: { seo }, ...ctx })
  }
}

export async function down(_: MigrateDownArgs): Promise<void> {}
