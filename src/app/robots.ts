import type { MetadataRoute } from 'next'

const SITE_URL = process.env.NEXT_PUBLIC_SERVER_URL || 'https://habiburrehman.tech'

export default function robots(): MetadataRoute.Robots {
  // /hub/ (post images) must stay fetchable: Instagram and Facebook obey robots.txt when they pull media.
  // It is kept out of search with an X-Robots-Tag header in next.config.ts instead.
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api', '/content-hub', '/sales-playbook'] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
