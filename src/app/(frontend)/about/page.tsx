/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { CtaBand, Newsletter } from '@/components/Blocks'
import { Icon } from '@/components/Icon'
import { Headline, PageHero, Stripes } from '@/components/ui'
import { CV } from '@/lib/cv'
import { getAbout, getHome, getSettings, mediaUrl, profilePhoto } from '@/lib/data'
import { pageMeta } from '@/lib/seo'

export const revalidate = 3600

export const metadata: Metadata = pageMeta({
  title: 'About Habib ur Rehman, Full-Stack Web Developer',
  description:
    'Since 2019: 2,000+ projects, 1,500+ clients and a journey from WordPress to full-stack web apps and AI automation. The story of Habib ur Rehman, developer and mentor.',
  path: '/about',
})

const DEFAULT_GALLERY = [
  ['/images/desk-code.webp', 'Habib coding at his desk'],
  ['/images/cafe-sitting.webp', 'Habib at a café'],
  ['/images/smile-tee.webp', 'Habib smiling'],
  ['/images/talk-solutions.webp', 'Habib on a client call'],
]

export default async function AboutPage() {
  const [about, home, settings] = await Promise.all([getAbout(), getHome(), getSettings()])
  const uploaded = (about.gallery ?? [])
    .filter((m) => typeof m === 'object')
    .map((m) => [mediaUrl(m, 'card')!, (m as { alt?: string }).alt ?? ''])
  const gallery = uploaded.length ? uploaded : DEFAULT_GALLERY

  return (
    <>
      <PageHero word="Habib ur Rehman" title={about.headline}>
        <div className="pills" data-reveal style={{ '--d': '0.15s' } as React.CSSProperties}>
          {home.introRoles?.map((r, i) => (
            <span key={r.id ?? i} className={`pill${i === 1 ? ' active' : ''}`}>
              {r.label}
            </span>
          ))}
        </div>
      </PageHero>

      <Stripes />

      <section className="section on-light" style={{ paddingBottom: 0 }}>
        <div className="container">
          <div className="avatar-ring" data-reveal>
            <img src={mediaUrl(about.photo, 'thumb', profilePhoto(settings, 'thumb'))} alt="Habib ur Rehman" />
          </div>
          {about.story && (
            <div className="prose lead-first" data-reveal>
              <RichText data={about.story} />
            </div>
          )}
        </div>
        <div className="container" style={{ marginTop: 90 }}>
          <div className="stats">
            {home.stats?.map((s, i) => (
              <div className="stat" key={s.id ?? i} data-reveal>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ height: 100 }} />
      </section>

      <Stripes flip />

      <section className="section on-dark">
        <div className="container">
          <div className="two-col">
            <div data-reveal>
              <h2>
                <Headline text={about.builderHeadline} gold />
              </h2>
              <p className="big">{about.builderLeft}</p>
            </div>
            <p className="big strong" data-reveal style={{ marginTop: 10 }}>
              {about.builderRight}
            </p>
          </div>

          <div className="collage" data-reveal>
            {gallery.map(([src, alt]) => (
              <figure key={src}>
                <img src={src} alt={alt} loading="lazy" />
              </figure>
            ))}
          </div>

          <div className="focus-grid">
            {about.focus?.map((f, i) => (
              <div className="focus-item" key={f.id ?? i} data-reveal style={{ '--d': `${(i % 3) * 0.08}s` } as React.CSSProperties}>
                <Icon name={f.icon ?? 'code'} />
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Stripes />

      {/* ============ PRODUCT: LeadsFyndr ============ */}
      <section className="section on-light">
        <div className="container">
          <div className="lf-card" data-reveal>
            <div className="lf-copy">
              <span className="eyebrow">My product</span>
              <h2>
                I also built <span className="hl">LeadsFyndr.</span>
              </h2>
              <p className="lf-lead">{CV.product.tagline}</p>
              <ul className="lf-list">
                {CV.product.features.map((f) => (
                  <li key={f}>
                    <Icon name="check" /> {f}
                  </li>
                ))}
              </ul>
              <div className="lf-actions">
                <a className="btn" href={`https://${CV.product.link}`} target="_blank" rel="noopener">
                  Visit {CV.product.link} <Icon name="arrowUpRight" />
                </a>
                <span>Founder &amp; developer · 2026</span>
              </div>
            </div>
            <div className="lf-mock" aria-hidden="true">
              <div className="lf-win">
                <div className="lf-bar">
                  <i />
                  <i />
                  <i />
                  <em>leadsfyndr.com/find-leads</em>
                </div>
                <div className="lf-search">
                  <span>Dentists</span>
                  <span>Lahore, PK</span>
                  <b>Generate AI Leads</b>
                </div>
                {[
                  ['Elite Dental Care', 'HOT', 'hot'],
                  ['Bright Smile Studio', 'Medium', 'med'],
                  ['City Dental Point', 'Low', 'low'],
                ].map(([n, p, c]) => (
                  <div className="lf-row" key={n}>
                    <span className="lf-av">{n.charAt(0)}</span>
                    <span className="lf-name">{n}</span>
                    <span className={`lf-badge ${c}`}>{p}</span>
                  </div>
                ))}
              </div>
              <div className="lf-audit">
                <div className="lf-ring">
                  <strong>83</strong>
                </div>
                <div>
                  <b>AI website audit</b>
                  <span>Perf 57 · SEO 100 · A11y 93</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {!!about.timeline?.length && (
        <section className="section on-light">
          <div className="container">
            <div className="section-head" data-reveal>
              <span className="eyebrow">The Journey</span>
              <h2>
                From $30 to <span className="hl">2K+.</span>
              </h2>
            </div>
            <div className="timeline">
              {about.timeline.map((t, i) => (
                <div className="t-row" key={t.id ?? i} data-reveal>
                  <div className="t-year">{t.year}</div>
                  <div>
                    <h3>{t.title}</h3>
                    {t.text && <p>{t.text}</p>}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 90 }}>
              <CtaBand />
            </div>
          </div>
        </section>
      )}

      <Newsletter />
    </>
  )
}
