import type { Metadata } from 'next'
import React from 'react'
import { Analytics } from '@vercel/analytics/next'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Blocks'
import { Reveal } from '@/components/Reveal'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { BUSINESS_ID, JsonLd, PERSON_ID } from '@/components/JsonLd'
import { getSettings, profilePhoto } from '@/lib/data'
import './styles.css'

import { SITE_URL } from '@/components/JsonLd'

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings()
  const title = `${s.siteTitle || 'Habib ur Rehman'} | Full-Stack Web Developer & WordPress Expert`
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s | ${s.siteTitle || 'Habib ur Rehman'}` },
    description: s.metaDescription || undefined,
    applicationName: 'Habib ur Rehman',
    authors: [{ name: 'Habib ur Rehman', url: SITE_URL }],
    creator: 'Habib ur Rehman',
    keywords: [
      'full-stack web developer',
      'WordPress developer',
      'WordPress expert',
      'web app development',
      'Next.js developer',
      'AI automation',
      'WooCommerce developer',
      'Pakistan web developer',
    ],
    icons: { icon: '/icon.png', apple: '/icon.png' },
    openGraph: {
      type: 'website',
      siteName: 'Habib ur Rehman',
      locale: 'en_US',
      title,
      description: s.metaDescription || undefined,
      images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Habib ur Rehman, full-stack web developer' }],
    },
    twitter: { card: 'summary_large_image', title, description: s.metaDescription || undefined, images: ['/og.png'] },
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    // Pinterest: proves the domain belongs to @hrrehmen
    other: { 'p:domain_verify': '4ff5d0f7fd2eb0e9b0bf7690a18b4b41' },
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings()
  const sameAs = (s.socials ?? []).map((x) => x.url).filter(Boolean)
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      '@id': PERSON_ID,
      name: 'Habib ur Rehman',
      url: SITE_URL,
      image: new URL(profilePhoto(s), SITE_URL).toString(),
      jobTitle: 'Full-Stack Web Developer',
      description: s.metaDescription || undefined,
      email: s.email ? `mailto:${s.email}` : undefined,
      knowsAbout: ['WordPress', 'WooCommerce', 'Shopify', 'React', 'Next.js', 'Node.js', 'AI automation', 'Web performance', 'SEO'],
      worksFor: { '@id': BUSINESS_ID },
      address: { '@type': 'PostalAddress', addressLocality: 'Lahore', addressCountry: 'PK' },
      sameAs,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      '@id': BUSINESS_ID,
      name: 'hur. by Habib ur Rehman',
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      image: `${SITE_URL}/og.png`,
      email: s.email || undefined,
      founder: { '@id': PERSON_ID },
      foundingDate: '2020',
      areaServed: 'Worldwide',
      address: { '@type': 'PostalAddress', addressLocality: 'Lahore', addressCountry: 'PK' },
      priceRange: '$',
      sameAs,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'Habib ur Rehman',
      url: SITE_URL,
      publisher: { '@id': PERSON_ID },
      inLanguage: 'en',
    },
  ]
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
        <JsonLd data={schema} />
        <Header />
        <main>{children}</main>
        <Footer />
        <Reveal />
        <WhatsAppButton number={s.whatsapp} photo={profilePhoto(s, 'thumb')} />
        {/* Visitor counts without cookies. The privacy page describes this: keep both in step. */}
        <Analytics />
      </body>
    </html>
  )
}
