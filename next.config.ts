import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const nextConfig: NextConfig = {
  images: {
    localPatterns: [
      {
        pathname: '/api/media/file/**',
      },
    ],
  },
  // Old service pages Google still knows about
  redirects: async () =>
    ['custom-plugins-api-integrations', 'lms-membership-platforms'].map((slug) => ({
      source: `/services/${slug}`,
      destination: '/services/custom-wordpress-development',
      permanent: true,
    })),
  headers: async () => [{ source: '/hub/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] }],
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
