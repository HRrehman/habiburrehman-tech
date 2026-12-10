/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next'
import Link from 'next/link'
import { BrandIcon } from '@/components/BrandIcon'
import {
  Newsletter,
  ProjectCard,
  ServiceCard,
  SocialLinks,
  TestimonialCard,
} from '@/components/Blocks'
import { SubscribeForm } from '@/components/Forms'
import { CountUp, Typewriter, VideoReviews } from '@/components/Interactive'
import { ProcessJourney } from '@/components/ProcessJourney'
import { Asterisk, Icon } from '@/components/Icon'
import { Avatars, BgMarquee, ButtonLink, Headline, Paragraphs, Stripes } from '@/components/ui'
import {
  getHome,
  getProjects,
  getServices,
  getSettings,
  getTestimonials,
  getTools,
  mediaUrl,
  profilePhoto,
  proofAvatars,
  videoReviews,
} from '@/lib/data'

export const revalidate = 3600

export const metadata: Metadata = {
  title: { absolute: 'Habib ur Rehman | Full-Stack Web Developer & WordPress Expert' },
  alternates: { canonical: '/' },
}

const Pattern = ({ icon, lit }: { icon: 'user' | 'code'; lit: number[] }) => (
  <div className="pattern" aria-hidden="true">
    {Array.from({ length: 20 }).map((_, i) => (
      <Icon key={i} name={icon} className={lit.includes(i) ? 'lit' : undefined} />
    ))}
  </div>
)

const WpPattern = () => (
  <div className="pattern" aria-hidden="true" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
    {Array.from({ length: 15 }).map((_, i) => (
      <BrandIcon key={i} slug="wordpress" className={i === 7 ? 'lit' : undefined} />
    ))}
  </div>
)

export default async function HomePage() {
  const [home, settings, services, tools, projects, testimonials] = await Promise.all([
    getHome(),
    getSettings(),
    getServices(),
    getTools(),
    getProjects(true),
    getTestimonials(),
  ])

  const marqueeTools = tools.filter((t) => t.showInMarquee)
  const half = Math.ceil(marqueeTools.length / 2)
  const toolRows = [marqueeTools.slice(0, half), marqueeTools.slice(half)]
  const projectRows = [projects.filter((_, i) => i % 2 === 0), projects.filter((_, i) => i % 2 === 1)]
  const videos = videoReviews(testimonials)
  const textReviews = testimonials.filter((t) => t.quote)
  const rotating = (home.heroRotatingWords ?? []).map((w) => w.word).filter(Boolean)
  const roles = home.introRoles?.length ? home.introRoles : [{ label: 'Developer', id: 'd' }]
  const heroVideo =
    home.heroVideo && typeof home.heroVideo === 'object' && home.heroVideo.url && home.heroVideo.mimeType?.startsWith('video')
      ? home.heroVideo
      : null

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="hero on-dark">
        <BgMarquee word="Habib ur Rehman" />
        <div className="container">
          <div className="hero-copy">
            <h1 data-reveal>
              {home.heroHeadline?.includes('{rotate}') ? (
                home.heroHeadline.split(/\n/).map((line, i) => (
                  <span key={i} className="h1-line">
                    {line.includes('{rotate}') ? (
                      <>
                        <Headline text={line.split('{rotate}')[0]} />
                        <Typewriter words={rotating.length ? rotating : ['websites']} />
                        <Headline text={line.split('{rotate}')[1]} />
                      </>
                    ) : (
                      <Headline text={line} />
                    )}
                  </span>
                ))
              ) : (
                <Headline text={home.heroHeadline} />
              )}
            </h1>
            <p className="hero-sub" data-reveal style={{ '--d': '0.08s' } as React.CSSProperties}>
              {home.heroSubheading}
            </p>
            <div data-reveal style={{ '--d': '0.16s' } as React.CSSProperties}>
              <SubscribeForm source="hero" />
              <div className="proof">
                <Avatars images={proofAvatars(home)} />
                <span>{home.heroProof}</span>
              </div>
            </div>
          </div>

          <div className="bento-wrap" data-reveal style={{ '--d': '0.24s' } as React.CSSProperties}>
            <div className="dots a" />
            <div className="bento">
              <div className="bento-col">
                <div className="tile orange float">
                  <Pattern icon="code" lit={[6, 13]} />
                </div>
                <div className="tile auto" aria-label="Example automation: a new lead gets an AI reply and lands in the CRM">
                  <div className="auto-head">
                    <span className="auto-live">
                      <i /> Live
                    </span>
                    <span>Automation</span>
                  </div>
                  <ol className="auto-flow">
                    <li className="auto-node n1">
                      <span className="an-ic">
                        <Icon name="mail" />
                      </span>
                      <span className="an-t">
                        <b>New lead</b>
                        <em>Website form</em>
                      </span>
                    </li>
                    <li className="auto-link l1" aria-hidden="true" />
                    <li className="auto-node n2">
                      <span className="an-ic">
                        <Icon name="ai" />
                      </span>
                      <span className="an-t">
                        <b>AI drafts reply</b>
                        <em>Claude · OpenAI</em>
                      </span>
                    </li>
                    <li className="auto-link l2" aria-hidden="true" />
                    <li className="auto-node n3">
                      <span className="an-ic">
                        <Icon name="check" />
                      </span>
                      <span className="an-t">
                        <b>Sent + saved</b>
                        <em>Email · CRM</em>
                      </span>
                    </li>
                  </ol>
                  <div className="auto-foot">Runs 24/7 · 0 manual work</div>
                </div>
              </div>
              <div className={`tile photo${heroVideo ? ' has-video' : ''}`}>
                {heroVideo ? (
                  <video
                    className="cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster={mediaUrl(home.heroImage, 'large', '/images/hero-work.webp')}
                    aria-label="Habib ur Rehman talking about his work"
                  >
                    <source src={heroVideo.url ?? undefined} type={heroVideo.mimeType || 'video/mp4'} />
                  </video>
                ) : (
                  <img
                    className="cover"
                    src={mediaUrl(home.heroImage, 'large', '/images/hero-work.webp')}
                    alt="Habib ur Rehman working on a client website"
                    fetchPriority="high"
                  />
                )}
              </div>
              <div className="bento-col">
                <div className="tile green float d2">
                  <WpPattern />
                </div>
                <div className="tile portrait">
                  <img
                    className="cover"
                    src={mediaUrl(home.heroPortrait, 'card', '/images/portrait-green.webp')}
                    alt="Portrait of Habib ur Rehman"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ============ TOOLS ============ */}
        <div className="tools">
          <div className="container">
            <h2 data-reveal>
              <Headline text={home.toolsHeadline} />
            </h2>
          </div>
          {toolRows.map((row, r) => (
            <div
              key={r}
              className={`marquee${r ? ' reverse' : ''}`}
              style={{ '--speed': `${row.length * 4}s` } as React.CSSProperties}
            >
              <div className="marquee-track">
                {[...row, ...row].map((tool, i) => (
                  <span key={i} className="tool-logo" aria-hidden={i >= row.length}>
                    <BrandIcon slug={tool.icon} label={tool.name} />
                    {tool.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
          <ButtonLink href="/toolkit" variant="pine">
            {home.toolsButton || 'View All Tools & Plugins'}
          </ButtonLink>
        </div>
      </section>

      <Stripes />

      {/* ============ INTRO ============ */}
      <section className="section on-light intro" style={{ paddingBottom: 0 }}>
        <div className="container">
          <h2 className="intro-title" data-reveal>
            {home.introTitle}
          </h2>
          <div className="pills" data-reveal style={{ '--d': '0.08s' } as React.CSSProperties}>
            {roles.map((r, i) => (
              <span key={r.id ?? i} className={`pill${i === 1 ? ' active' : ''}`}>
                {r.label}
              </span>
            ))}
          </div>
          <div className="intro-grid">
            <div className="intro-text" data-reveal>
              <div className="quote-mark" aria-hidden="true">
                “
              </div>
              <Paragraphs text={home.introQuote} />
              <ButtonLink href="/about">Discover Habib’s Journey</ButtonLink>
            </div>
            <div className="framed" data-reveal style={{ '--d': '0.12s' } as React.CSSProperties}>
              <Asterisk className="star" />
              <img
                src={mediaUrl(home.introImage, 'card', '/images/cafe-coffee.webp')}
                alt="Habib ur Rehman"
                loading="lazy"
              />
            </div>
          </div>
        </div>
        <div className="container" style={{ marginTop: 100 }}>
          <div className="stats">
            {home.stats?.map((s, i) => (
              <div className="stat" key={s.id ?? i} data-reveal style={{ '--d': `${i * 0.08}s` } as React.CSSProperties}>
                <strong>
                  <CountUp value={s.value} />
                </strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section className="section on-light">
        <div className="container">
          <div className="section-head" data-reveal>
            {home.servicesEyebrow && <span className="eyebrow">{home.servicesEyebrow}</span>}
            <h2>
              <Headline text={home.servicesHeadline} />
            </h2>
            {home.servicesBlurb && <p>{home.servicesBlurb}</p>}
          </div>
          <div className="cards-3 swipe">
            {services.map((s, i) => (
              <ServiceCard key={s.id} service={s} delay={(i % 3) * 0.08} />
            ))}
          </div>
          <p className="swipe-hint" aria-hidden="true">
            Swipe for more <Icon name="arrow" />
          </p>
          <div className="center-cta">
            <ButtonLink href="/services" variant="dark">
              Explore All Services
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* ============ PROCESS ============ */}
      {!!home.processSteps?.length && (
        <section className="section on-light process-section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="section-head" data-reveal>
              {home.processEyebrow && <span className="eyebrow">{home.processEyebrow}</span>}
              <h2>
                <Headline text={home.processHeadline} />
              </h2>
            </div>
            <ProcessJourney steps={home.processSteps.map((s) => ({ title: s.title, text: s.text }))} />
          </div>
        </section>
      )}

      <Stripes flip />

      {/* ============ WORK ============ */}
      <section className="section on-dark" style={{ paddingBottom: 120 }}>
        <div className="container work-head">
          <div data-reveal>
            <h2>
              <Headline text={home.workHeadline} gold />
            </h2>
            <div className="proof left">
              <Avatars images={proofAvatars(home)} />
              <span>{home.workProof}</span>
            </div>
          </div>
          <div className="work-copy" data-reveal style={{ '--d': '0.1s' } as React.CSSProperties}>
            <Paragraphs text={home.workBlurb} />
            <ButtonLink href="/portfolio">Explore Projects</ButtonLink>
          </div>
        </div>
        <div className="work-marquee">
          {projectRows.map((row, r) =>
            row.length ? (
              <div
                key={r}
                className={`marquee${r ? ' reverse' : ''}`}
                style={{ '--speed': `${row.length * 11}s` } as React.CSSProperties}
              >
                <div className="marquee-track">
                  {[...row, ...row, ...row, ...row].map((p, i) => (
                    <ProjectCard key={i} project={p} />
                  ))}
                </div>
              </div>
            ) : null,
          )}
        </div>
      </section>

      <Stripes />

      {/* ============ TESTIMONIALS ============ */}
      {videos.length > 0 && (
        <section className="section on-light" style={{ paddingBottom: 0 }}>
          <div className="container">
            <div className="section-head" data-reveal>
              <span className="eyebrow">Video Reviews</span>
              <h2>
                <Headline text={home.videoReviewsHeadline || 'Hear it from my *clients.*'} />
              </h2>
            </div>
            <VideoReviews items={videos} />
          </div>
        </section>
      )}

      {textReviews.length > 0 && (
        <section className="section on-light" style={{ paddingBottom: 40 }}>
          <div className="container">
            <div className="section-head" data-reveal>
              <span className="eyebrow">Client Love</span>
              <h2>
                <Headline text={home.testimonialsHeadline} />
              </h2>
            </div>
            <div className="cards-3 swipe">
              {textReviews.slice(0, 6).map((t, i) => (
                <TestimonialCard key={t.id} t={t} delay={(i % 3) * 0.08} />
              ))}
            </div>
            <p className="swipe-hint" aria-hidden="true">
              Swipe for more <Icon name="arrow" />
            </p>
          </div>
        </section>
      )}

      {/* ============ OFFERS ============ */}
      <section className="section on-light">
        <div className="container offers">
          <div className="offer" data-reveal>
            <span className="eyebrow">{home.toolkit?.eyebrow}</span>
            <h3>{home.toolkit?.title}</h3>
            <p>{home.toolkit?.description}</p>
            <SubscribeForm source="toolkit" button="Get The Toolkit" light left />
            {!!settings.socials?.length && (
              <>
                <div className="social-title">Connect with me on social media</div>
                <SocialLinks socials={settings.socials} />
              </>
            )}
          </div>
          <div className="offer" data-reveal style={{ '--d': '0.1s' } as React.CSSProperties}>
            <span className="eyebrow dark">{home.mentorship?.eyebrow}</span>
            <h3>
              {home.mentorship?.title}
              <img src={profilePhoto(settings, 'thumb')} alt="" />
            </h3>
            <Paragraphs text={home.mentorship?.description} />
            <Link href="/mentorship" className="btn dark">
              Book A Call Now <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  )
}
