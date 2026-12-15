import type { Metadata } from 'next'
import React from 'react'
import './hub.css'

export const metadata: Metadata = {
  title: 'Content Hub · hur.',
  robots: { index: false, follow: false },
  icons: { icon: '/icon.png' },
}

/** Private, unlisted workspace: every post, caption and asset for each social platform. */
export default function HubLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="hub" suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
