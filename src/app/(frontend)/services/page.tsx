import type { Metadata } from 'next'
import { CtaBand, Newsletter, ServiceCard, TestimonialCard } from '@/components/Blocks'
import { ButtonLink, Headline, PageHero, Stripes } from '@/components/ui'
import { getHome, getServices, getTestimonials, PROCESS } from '@/lib/data'
import { pageMeta } from '@/lib/seo'

export const revalidate = 3600

export const metadata: Metadata = pageMeta({
  title: 'Web Development Services: WordPress, Web Apps & AI',
  description:
    'WordPress websites, WooCommerce and Shopify stores, custom web apps and dashboards, AI automation, speed optimisation and website care. Fixed quotes, fast delivery.',
  path: '/services',
})

export default async function ServicesPage() {
  const [services, testimonials, home] = await Promise.all([getServices(), getTestimonials(), getHome()])

  return (
    <>
      <PageHero
        word="Services"
        eyebrow="What I Build"
        title={home.servicesHeadline || 'Everything your website needs to *grow.*'}
        lead="From a single landing page to a full WooCommerce store, one developer, end to end, with a fixed price and a clear timeline."
      >
        <div className="hero-actions" data-reveal style={{ '--d': '0.2s' } as React.CSSProperties}>
          <ButtonLink href="/contact">Start a Project</ButtonLink>
          <ButtonLink href="/portfolio" variant="ghost">
            See My Work
          </ButtonLink>
        </div>
      </PageHero>

      <Stripes />

      <section className="section on-light">
        <div className="container">
          <div className="cards-3">
            {services.map((s, i) => (
              <ServiceCard key={s.id} service={s} delay={(i % 3) * 0.08} />
            ))}
          </div>
        </div>
      </section>

      <Stripes flip />

      <section className="section on-dark">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">How I Work</span>
            <h2>
              <Headline text="A simple process that *delivers.*" gold />
            </h2>
            <p>Four steps, zero surprises. You always know what’s happening and what comes next.</p>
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

      <section className="section on-light">
        <div className="container">
          {testimonials.length > 0 && (
            <>
              <div className="section-head" data-reveal>
                <span className="eyebrow">Client Love</span>
                <h2>
                  <Headline text={home.testimonialsHeadline} />
                </h2>
              </div>
              <div className="cards-3 swipe" style={{ marginBottom: 90 }}>
                {testimonials.slice(0, 3).map((t, i) => (
                  <TestimonialCard key={t.id} t={t} delay={i * 0.08} />
                ))}
              </div>
            </>
          )}
          <CtaBand />
        </div>
      </section>

      <Newsletter />
    </>
  )
}
