/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next'
import { Newsletter, TestimonialCard } from '@/components/Blocks'
import { Icon } from '@/components/Icon'
import { ButtonLink, Headline, PageHero, Stripes } from '@/components/ui'
import { getMentorship, getSettings, getTestimonials, profilePhoto } from '@/lib/data'
import { JsonLd, faqPage } from '@/components/JsonLd'
import { Faq } from '@/components/Faq'
import { pageMeta } from '@/lib/seo'

export const revalidate = 3600

export const metadata: Metadata = pageMeta({
  title: 'Web Developer Mentorship: 1-on-1 Calls',
  description:
    'One-on-one mentorship for freelancers and developers: landing clients, pricing, WordPress, full-stack and AI tools. Practical plans from a developer with 2,000+ projects.',
  path: '/mentorship',
})

export default async function MentorshipPage() {
  const [page, settings, testimonials] = await Promise.all([getMentorship(), getSettings(), getTestimonials()])
  const bookingUrl = settings.bookingUrl || '/contact?type=mentorship'
  // With a Cal.com / Calendly profile link, each plan books its own event; otherwise everything goes to the form.
  const isScheduler = /cal\.com|calendly\.com/.test(bookingUrl)
  const eventUrl = (slug: string) => (isScheduler ? `${bookingUrl.replace(/\/$/, '')}/${slug}` : bookingUrl)
  const planUrl = (name: string) => {
    const n = name.toLowerCase()
    if (n.includes('quick')) return eventUrl('quick-fix')
    if (n.includes('deep')) return eventUrl('deep-dive')
    if (n.includes('monthly')) return eventUrl('monthly-mentorship')
    return bookingUrl
  }

  return (
    <>
      {!!page.faq?.length && <JsonLd data={faqPage(page.faq)} />}
      <PageHero word="Mentorship" eyebrow="Consultations & Mentorships" title={page.headline} lead={page.intro}>
        <div className="avatar-ring" style={{ marginTop: 34, marginBottom: 0 }} data-reveal>
          <img src={profilePhoto(settings, 'thumb')} alt="Habib ur Rehman" />
        </div>
      </PageHero>

      <Stripes />

      <section className="section on-light">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Schedule a Call With Me</span>
            <h2>
              Pick the session that <span className="hl">fits.</span>
            </h2>
          </div>
          <div className="plans">
            {page.plans?.map((plan, i) => (
              <div
                key={plan.id ?? i}
                className={`plan${plan.highlighted ? ' hot' : ''}`}
                data-reveal
                style={{ '--d': `${i * 0.08}s` } as React.CSSProperties}
              >
                {plan.highlighted && <span className="ribbon">Most popular</span>}
                <small>{plan.duration}</small>
                <h3>{plan.name}</h3>
                <div className="price">{plan.price}</div>
                <p>{plan.description}</p>
                {!!plan.features?.length && (
                  <ul className="checks">
                    {plan.features.map((f) => (
                      <li key={f.id}>
                        <Icon name="check" />
                        {f.text}
                      </li>
                    ))}
                  </ul>
                )}
                <ButtonLink href={planUrl(plan.name)} variant={plan.highlighted ? undefined : 'dark'}>
                  {plan.cta || 'Book Now'}
                </ButtonLink>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Stripes flip />

      {!!page.topics?.length && (
        <section className="section on-dark">
          <div className="container">
            <div className="section-head" data-reveal>
              <h2>
                <Headline text="What we can *cover.*" gold />
              </h2>
              <p>Bring any challenge. These are the ones I help with most.</p>
            </div>
            <div className="cover-bento">
              <div className="cover-feature" data-reveal>
                <span className="cover-feature-ic">
                  <Icon name="graduation" />
                </span>
                <h3>Not sure where to start?</h3>
                <p>
                  Bring your website, your code, your Fiverr profile or just a question. We’ll find what’s blocking you
                  and leave the call with a plan you can act on today.
                </p>
                <ButtonLink href={eventUrl('intro')} variant="dark">
                  Book a Free Intro Call
                </ButtonLink>
              </div>
              {page.topics.map((t, i) => (
                <div
                  key={t.id ?? i}
                  className="cover-card"
                  data-reveal
                  style={{ '--d': `${(i % 2) * 0.06 + Math.floor(i / 2) * 0.05}s` } as React.CSSProperties}
                >
                  <div className="cover-card-top">
                    <span className="cover-ic">
                      <Icon name={t.icon || 'check'} />
                    </span>
                    <span className="cover-n">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3>{t.text}</h3>
                  {t.description && <p>{t.description}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <Stripes />

      <section className="section on-light">
        <div className="container">
          {testimonials.length > 0 && (
            <div className="cards-3 swipe" style={{ marginBottom: 100 }}>
              {testimonials.slice(3, 6).map((t, i) => (
                <TestimonialCard key={t.id} t={t} delay={i * 0.08} />
              ))}
            </div>
          )}
          {!!page.faq?.length && (
            <>
              <div className="section-head" data-reveal>
                <span className="eyebrow">FAQ</span>
                <h2>
                  Questions, <span className="hl">answered.</span>
                </h2>
              </div>
              <Faq items={page.faq.map((x) => ({ question: x.question, answer: x.answer }))} />
            </>
          )}
        </div>
      </section>

      <Newsletter />
    </>
  )
}
