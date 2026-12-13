import type { Metadata } from 'next'
import { CvDocument } from '@/components/CvDocument'
import { Icon } from '@/components/Icon'
import { CV_PDF } from '@/lib/cv'

export const metadata: Metadata = {
  title: 'Habib ur Rehman · CV · Full-Stack Web Developer',
  description:
    'CV of Habib ur Rehman: full-stack web developer and WordPress expert. 6+ years, 2,000+ projects, custom web apps, AI automation and LeadsFyndr.',
  alternates: { canonical: '/cv' },
  openGraph: { title: 'Habib ur Rehman · CV', images: [{ url: '/og.png', width: 1200, height: 630 }] },
}

export default function CvSite() {
  return (
    <main className="cv-site-main">
      <CvDocument />
      <a className="cv-site-dl" href={CV_PDF} download>
        <Icon name="arrow" /> Download PDF
      </a>
    </main>
  )
}
