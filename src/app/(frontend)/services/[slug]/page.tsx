import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { CtaBand, Newsletter, PostCard, ProjectCard, ServiceCard, TestimonialCard } from '@/components/Blocks'
import { Icon } from '@/components/Icon'
import { ButtonLink, Headline, PageHero, Stripes } from '@/components/ui'
import { getPosts, getProjects, getService, getServices, getTestimonials, PROCESS } from '@/lib/data'
import { JsonLd, PERSON_ID, SITE_URL, breadcrumbs, faqPage } from '@/components/JsonLd'
import { Faq } from '@/components/Faq'
import { pageMeta } from '@/lib/seo'

export const revalidate = 3600

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug! }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await getService((await params).slug)
  if (!service) return {}
  return pageMeta({
    title: service.seo?.metaTitle || service.title,
    description: service.seo?.metaDescription || service.description,
    path: `/services/${service.slug}`,
  })
}

/** Blog categories that answer questions about each service, shown as guides on its page. */
const GUIDES: Record<string, string[]> = {
  'custom-wordpress-development': ['WordPress', 'Design'],
  'custom-web-apps': ['Web Apps'],
  'ai-automation': ['AI & Automation'],
  'woocommerce-stores': ['WooCommerce'],
  'speed-core-web-vitals': ['Performance', 'WooCommerce'],
  'care-security-maintenance': ['WordPress', 'Performance'],
}

/** Puts the last word of a title in the highlight colour, e.g. "WooCommerce *Stores.*" */
const highlightLast = (title: string) => {
  const words = title.split(' ')
  const last = words.pop()
  return `${words.join(' ')} *${last}.*`
}

export default async function ServicePage({ params }: Props) {
  const service = await getService((await params).slug)
  if (!service) notFound()

  const [allServices, projects, testimonials, posts] = await Promise.all([
    getServices(),
    getProjects(),
    getTestimonials(),
    getPosts(),
  ])
  const onTopic = (p: (typeof posts)[number]) => !!GUIDES[service.slug ?? '']?.includes(p.category ?? '')
  // Matching guides first, topped up with the newest posts so the row is always full.
  const guides = [...posts.filter(onTopic), ...posts.filter((p) => !onTopic(p))].slice(0, 3)
  const related = projects.filter((p) => p.category === service.relatedCategory).slice(0, 3)
  const shownProjects = related.length ? related : projects.slice(0, 3)
  const others = allServices.filter((s) => s.id !== service.id).slice(0, 3)
  const contactHref = `/contact?service=${encodeURIComponent(service.title)}`

  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: service.title,
            description: service.seo?.metaDescription || service.description,
            url: `${SITE_URL}/services/${service.slug}`,
            provider: { '@id': PERSON_ID },
            areaServed: 'Worldwide',
            ...(service.startingPrice?.match(/\$([\d,]+)/)
              ? {
                  offers: {
                    '@type': 'Offer',
                    priceCurrency: 'USD',
                    price: service.startingPrice.match(/\$([\d,]+)/)![1].replace(/,/g, ''),
                    description: service.startingPrice,
                  },
                }
              : {}),
          },
          breadcrumbs([
            ['Services', '/services'],
            [service.title, `/services/${service.slug}`],
          ]),
          ...(service.faqs?.length ? [faqPage(service.faqs)] : []),
        ]}
      />
      <PageHero word={service.title} eyebrow="Service" title={highlightLast(service.title)} lead={service.description}>
        <div className="hero-actions" data-reveal style={{ '--d': '0.2s' } as React.CSSProperties}>
          <ButtonLink href={contactHref}>Start This Project</ButtonLink>
          <ButtonLink href="#details" variant="ghost">
            See What’s Included
          </ButtonLink>
        </div>
      </PageHero>

      <Stripes />

      {/* ============ OVERVIEW + PRICE CARD ============ */}
      <section className="section on-light" id="details">
        <div className="container service-layout">
          <div>
            {service.content ? (
              <div className="prose lead-first" data-reveal style={{ margin: 0 }}>
                <RichText data={service.content} />
              </div>
            ) : (
              <p className="prose">{service.description}</p>
            )}

            {!!service.deliverables?.length && (
              <div style={{ marginTop: 60 }}>
                <h2 className="service-sub" data-reveal>
                  What you <span className="hl">get.</span>
                </h2>
                <div className="deliverables">
                  {service.deliverables.map((d, i) => (
                    <div key={d.id ?? i} data-reveal style={{ '--d': `${(i % 2) * 0.06}s` } as React.CSSProperties}>
                      <span className="num">{String(i + 1).padStart(2, '0')}</span>
                      <strong>{d.title}</strong>
                      {d.text && <p>{d.text}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="price-card" data-reveal>
            <span className="icon-tile">
              <Icon name={service.icon ?? 'wordpress'} />
            </span>
            <small>Starting at</small>
            <div className="price">{service.startingPrice || 'Custom quote'}</div>
            {service.timeline && (
              <div className="timeline-chip">
                <Icon name="calendar" /> {service.timeline}
              </div>
            )}
            {!!service.features?.length && (
              <ul className="checks">
                {service.features.map((f) => (
                  <li key={f.id}>
                    <Icon name="check" />
                    {f.text}
                  </li>
                ))}
              </ul>
            )}
            <ButtonLink href={contactHref}>Get a Free Quote</ButtonLink>
            <Link href="/mentorship" className="price-card-link">
              Not sure yet? Book a quick call
            </Link>
          </aside>
        </div>
      </section>

      <Stripes flip />

      {/* ============ PROCESS ============ */}
      <section className="section on-dark">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">How It Works</span>
            <h2>
              <Headline text="From first call to *launch.*" gold />
            </h2>
          </div>
          <div className="process">
            {PROCESS.map(([title, text], i) => (
              <div className="step" key={title} data-reveal style={{ '--d': `${i * 0.08}s` } as React.CSSProperties}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Stripes />

      {/* ============ WORK + REVIEWS ============ */}
      <section className="section on-light">
        <div className="container">
          {shownProjects.length > 0 && (
            <>
              <div className="section-head" data-reveal>
                <span className="eyebrow">Related Work</span>
                <h2>
                  Projects like <span className="hl">this.</span>
                </h2>
              </div>
              <div className="grid-projects swipe">
                {shownProjects.map((p) => (
                  <article key={p.id} className="project-item" data-reveal>
                    <ProjectCard project={p} />
                    <h3>{p.title}</h3>
                    <p>{p.summary}</p>
                  </article>
                ))}
              </div>
            </>
          )}

          {testimonials.length > 0 && (
            <div className="cards-3 swipe" style={{ marginTop: 90 }}>
              {testimonials.slice(0, 3).map((t, i) => (
                <TestimonialCard key={t.id} t={t} delay={i * 0.08} />
              ))}
            </div>
          )}

          {!!service.faqs?.length && (
            <div style={{ marginTop: 100 }}>
              <div className="section-head" data-reveal>
                <span className="eyebrow">FAQ</span>
                <h2>
                  Questions, <span className="hl">answered.</span>
                </h2>
              </div>
              <Faq items={service.faqs.map((x) => ({ question: x.question, answer: x.answer }))} />
            </div>
          )}

          {guides.length > 0 && (
            <div style={{ marginTop: 100 }}>
              <div className="section-head" data-reveal>
                <span className="eyebrow">From the Blog</span>
                <h2>
                  Helpful <span className="hl">guides.</span>
                </h2>
              </div>
              <div className="cards-3 swipe">
                {guides.map((p, i) => (
                  <PostCard key={p.id} post={p} delay={i * 0.08} />
                ))}
              </div>
            </div>
          )}

          {others.length > 0 && (
            <div style={{ marginTop: 100 }}>
              <div className="section-head" data-reveal>
                <h2>
                  Other <span className="hl">services.</span>
                </h2>
              </div>
              <div className="cards-3 swipe">
                {others.map((s, i) => (
                  <ServiceCard key={s.id} service={s} delay={i * 0.08} />
                ))}
              </div>
            </div>
          )}

          <div style={{ marginTop: 100 }}>
            <CtaBand title={`Ready to start your ${service.title.toLowerCase()} project?`} />
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  )
}
