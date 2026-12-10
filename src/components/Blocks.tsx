import Link from 'next/link'
import type { Post, Project, Service, SiteSetting, Testimonial } from '@/payload-types'
import { formatDate, getHome, getSettings, mediaUrl, proofAvatars } from '@/lib/data'
import { BrandIcon } from './BrandIcon'
import { SubscribeForm } from './Forms'
import { Icon, Star } from './Icon'
import { Avatars, Logo } from './ui'

/* ---------- Project card (screenshot or generated art) ---------- */
export function ProjectCard({ project, href = true }: { project: Project; href?: boolean }) {
  const shot = mediaUrl(project.coverImage, 'card')
  const inner = shot ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="shot" src={shot} alt={project.title} loading="lazy" />
  ) : (
    <div className={`pc-art tone-${project.tone ?? 'forest'}`}>
      <div className="pc-top">
        <span className="pc-logo">
          hur<span>.</span>
        </span>
        <span className="pc-tag">{project.category}</span>
      </div>
      <div>
        <div className="pc-title">{project.title}</div>
        <div className="pc-meta">
          {[project.industry, project.client].filter(Boolean).join(' · ')}
        </div>
      </div>
      <div className="pc-browser" aria-hidden="true">
        <i />
        <i className="hero-block" />
        <i className="w80" />
        <i className="w60" />
        <i />
      </div>
    </div>
  )
  if (!href) return <div className="project-card">{inner}</div>
  return (
    <Link href={`/portfolio/${project.slug}`} className="project-card" aria-label={project.title}>
      {inner}
    </Link>
  )
}

/* ---------- Service card ---------- */
export function ServiceCard({ service, delay = 0 }: { service: Service; delay?: number }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="service-card"
      data-reveal
      style={{ '--d': `${delay}s` } as React.CSSProperties}
    >
      <span className="icon-tile">
        <Icon name={service.icon ?? 'wordpress'} />
      </span>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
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
      <div className="card-foot">
        <span>
          {service.startingPrice}
          {service.timeline && <small>{service.timeline}</small>}
        </span>
        <span className="arrow-circle">
          <Icon name="arrow" />
        </span>
      </div>
    </Link>
  )
}

/* ---------- Testimonial ---------- */
export function TestimonialCard({ t, delay = 0 }: { t: Testimonial; delay?: number }) {
  const avatar = mediaUrl(t.avatar, 'thumb')
  return (
    <figure className="testi" data-reveal style={{ '--d': `${delay}s`, margin: 0 } as React.CSSProperties}>
      <div className="stars" aria-label={`${t.rating ?? 5} out of 5 stars`}>
        {Array.from({ length: t.rating ?? 5 }).map((_, i) => (
          <Star key={i} />
        ))}
      </div>
      <blockquote>“{t.quote}”</blockquote>
      <footer>
        <span className="av">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {avatar ? <img src={avatar} alt="" /> : t.name.charAt(0)}
        </span>
        <span>
          <strong>{t.name}</strong>
          <small>{t.role}</small>
        </span>
      </footer>
    </figure>
  )
}

/* ---------- Blog card ---------- */
export function PostCard({ post, delay = 0 }: { post: Post; delay?: number }) {
  const cover = mediaUrl(post.coverImage, 'card', '/images/site-optimized.webp')
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="post-card"
      data-reveal
      style={{ '--d': `${delay}s`, display: 'block' } as React.CSSProperties}
    >
      <span className="thumb">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={cover} alt="" loading="lazy" />
      </span>
      <div className="meta">
        <span className="cat">{post.category}</span>
        <i />
        <span>{formatDate(post.publishedAt)}</span>
        {post.readTime && (
          <>
            <i />
            <span>{post.readTime} min read</span>
          </>
        )}
      </div>
      <h3>{post.title}</h3>
      <p>{post.excerpt}</p>
    </Link>
  )
}

/* ---------- Social links ---------- */
export function SocialLinks({ socials }: { socials?: SiteSetting['socials'] }) {
  if (!socials?.length) return null
  return (
    <div className="socials">
      {socials.map((s) => (
        <a key={s.id ?? s.url} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.platform}>
          <BrandIcon slug={s.platform} />
        </a>
      ))}
    </div>
  )
}

/* ---------- Newsletter ---------- */
export async function Newsletter() {
  const home = await getHome()
  return (
    <section className="newsletter on-dark" id="newsletter">
      <div className="dots top" aria-hidden="true" />
      <div className="container">
        <div data-reveal>
          <Icon name="heart" className="heart" />
          <h2>{home.newsletterTitle || 'Dil Ki Baat Letter'}</h2>
          <p className="lead">{home.newsletterDescription}</p>
          <SubscribeForm source="newsletter" />
          <div className="proof">
            <Avatars images={proofAvatars(home)} />
            <span>{home.heroProof}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Footer ---------- */
export async function Footer() {
  const settings = await getSettings()
  const year = new Date().getFullYear()
  return (
    <footer className="footer on-dark">
      <div className="container">
        <div className="footer-top">
          <Logo />
          <nav className="footer-nav" aria-label="Footer">
            <Link href="/about">About</Link>
            <Link href="/services">Services</Link>
            <Link href="/portfolio">Portfolio</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/mentorship">Mentorship</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/cv">CV</Link>
            <Link href="/privacy-terms">Privacy &amp; Terms</Link>
          </nav>
        </div>
        <div className="footer-bottom">
          <p>
©{year} – Habib ur Rehman. All Rights Reserved.</p>
          <SocialLinks socials={settings.socials} />
        </div>
      </div>
    </footer>
  )
}

/* ---------- CTA band ---------- */
export function CtaBand({
  title = 'Ready to build something that performs?',
  text = 'Tell me about your project. I reply to every message within 24 hours.',
}: {
  title?: string
  text?: string
}) {
  return (
    <div className="cta-band" data-reveal>
      <div style={{ position: 'relative', zIndex: 1 }}>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      <Link href="/contact" className="btn dark">
        Start a Project <Icon name="arrow" />
      </Link>
    </div>
  )
}
