import type { Metadata } from 'next'
import React from 'react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Blocks'
import { Reveal } from '@/components/Reveal'
import { getSettings } from '@/lib/data'
import './styles.css'

const SITE_URL = process.env.NEXT_PUBLIC_SERVER_URL || 'https://habiburrehman.tech'

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings()
  const title = `${s.siteTitle || 'Habib ur Rehman'} – ${s.tagline || 'Design Smart. Develop Fast. Deliver Value.'}`
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s | ${s.siteTitle || 'Habib ur Rehman'}` },
    description: s.metaDescription || undefined,
    icons: { icon: '/icon.png' },
    openGraph: {
      type: 'website',
      siteName: 'Habib ur Rehman',
      title,
      description: s.metaDescription || undefined,
      images: ['/images/portrait-green.webp'],
    },
    twitter: { card: 'summary_large_image' },
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings()
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/Chillax-Semibold.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      {/* Browser extensions (Grammarly etc.) add attributes to <body>; don't flag that as a mismatch. */}
      <body suppressHydrationWarning>
        {s.announcementEnabled && s.announcementText && (
          <div className="announce">
            {s.announcementLink ? <a href={s.announcementLink}>{s.announcementText}</a> : s.announcementText}
          </div>
        )}
        <Header />
        <main>{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  )
}
