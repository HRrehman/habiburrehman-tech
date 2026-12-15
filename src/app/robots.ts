import type { MetadataRoute } from 'next'

const SITE_URL = process.env.NEXT_PUBLIC_SERVER_URL || 'https://habiburrehman.tech'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api', '/content-hub', '/hub/'] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
