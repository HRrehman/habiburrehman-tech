import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Habib ur Rehman, Full-Stack Web Developer',
    short_name: 'hur.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0f241a',
    theme_color: '#0f241a',
    icons: [{ src: '/icon.png', sizes: 'any', type: 'image/png' }],
  }
}
