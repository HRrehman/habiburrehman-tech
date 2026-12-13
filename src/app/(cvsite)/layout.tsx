import type { Metadata } from 'next'
import React from 'react'
import { SITE_URL } from '@/components/JsonLd'
import '../(frontend)/styles.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: '/icon.png', apple: '/icon.png' },
}

/** Bare layout for habiburrehman.cv: no site header, footer or widgets, just the CV. */
export default function CvSiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/Chillax-Semibold.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body className="cv-site" suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
