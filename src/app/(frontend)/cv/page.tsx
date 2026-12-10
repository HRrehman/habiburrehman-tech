import type { Metadata } from 'next'
import { CvDocument } from '@/components/CvDocument'
import { Icon } from '@/components/Icon'
import { PageHero, Stripes } from '@/components/ui'
import { CV_PDF } from '@/lib/cv'

export const metadata: Metadata = {
  title: 'CV · Full-Stack Web Developer',
  description:
    'CV of Habib ur Rehman: full-stack web developer and WordPress expert with 6+ years of experience, 2,000+ projects, custom web apps and AI automation. View online or download the PDF.',
  alternates: { canonical: '/cv' },
  openGraph: { title: 'Habib ur Rehman · CV', url: '/cv' },
}

export default function CvPage() {
  return (
    <>
      <PageHero
        word="Curriculum Vitae"
        eyebrow="Curriculum Vitae"
        title="Full-Stack Web *Developer.*"
        lead="Experience, skills and education in one place. Read it here, or download the PDF to send or print."
      >
        <div className="cv-actions" data-reveal style={{ '--d': '0.18s' } as React.CSSProperties}>
          <a className="btn" href={CV_PDF} download>
            Download CV (PDF) <Icon name="arrow" />
          </a>
          <a className="btn ghost" href="/contact">
            Get in touch <Icon name="arrow" />
          </a>
        </div>
      </PageHero>
      <Stripes />
      <section className="section on-light cv-section">
        <div className="cv-wrap">
          <CvDocument />
          <div className="cv-after">
            <a className="btn" href={CV_PDF} download>
              Download CV (PDF) <Icon name="arrow" />
            </a>
            <p>Updated December 2026 · 2 pages, A4</p>
          </div>
        </div>
      </section>
    </>
  )
}
