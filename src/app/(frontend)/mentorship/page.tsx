/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next'
import { Newsletter, TestimonialCard } from '@/components/Blocks'
import { Icon } from '@/components/Icon'
import { ButtonLink, Headline, PageHero, Stripes } from '@/components/ui'
import { getMentorship, getSettings, getTestimonials, profilePhoto } from '@/lib/data'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Mentorship',
  description:
    'One-on-one mentorship for freelancers and developers, pricing, clients, WordPress and building a career that lasts.',
}

export default async function MentorshipPage() {
  const [page, settings, testimonials] = await Promise.all([getMentorship(), getSettings(), getTestimonials()])
  const bookingUrl = settings.bookingUrl || '/contact?type=mentorship'

  return (
    <>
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
                <ButtonLink href={bookingUrl} variant={plan.highlighted ? undefined : 'dark'}>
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
            <div className="topic-list">
              {page.topics.map((t, i) => (
                <div key={t.id ?? i} data-reveal style={{ '--d': `${(i % 3) * 0.06}s` } as React.CSSProperties}>
                  <Icon name="check" />
                  {t.text}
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
            <div className="cards-3" style={{ marginBottom: 100 }}>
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
              <div className="faq">
                {page.faq.map((f, i) => (
                  <details key={f.id ?? i} open={i === 0}>
                    <summary>{f.question}</summary>
                    <p>{f.answer}</p>
                  </details>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <Newsletter />
    </>
  )
}
