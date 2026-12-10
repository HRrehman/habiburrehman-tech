import Link from 'next/link'
import { Fragment } from 'react'
import { Icon } from './Icon'

/**
 * Renders a CMS headline: `*word*` becomes the highlight colour, newlines become <br>.
 */
export function Headline({ text, gold = false }: { text?: string | null; gold?: boolean }) {
  if (!text) return null
  return (
    <>
      {text.split('\n').map((line, i) => (
        <Fragment key={i}>
          {i > 0 && (
            <>
              {' '}
              <br />
            </>
          )}
          {line.split(/(\*[^*]+\*)/g).map((part, j) =>
            part.startsWith('*') && part.endsWith('*') ? (
              <span key={j} className={gold ? 'hl gold' : 'hl'}>
                {part.slice(1, -1)}
              </span>
            ) : (
              <Fragment key={j}>{part}</Fragment>
            ),
          )}
        </Fragment>
      ))}
    </>
  )
}

/** Plain-text paragraphs from a textarea (blank line = new paragraph). */
export function Paragraphs({ text, className }: { text?: string | null; className?: string }) {
  if (!text) return null
  return (
    <>
      {text
        .split(/\n\s*\n/)
        .filter(Boolean)
        .map((p, i) => (
          <p key={i} className={className}>
            {p}
          </p>
        ))}
    </>
  )
}

export function ButtonLink({
  href,
  children,
  variant,
  size,
  className = '',
}: {
  href: string
  children: React.ReactNode
  variant?: 'pine' | 'dark' | 'ghost'
  size?: 'sm'
  className?: string
}) {
  const external = /^https?:\/\//.test(href)
  const cls = ['btn', variant, size, className].filter(Boolean).join(' ')
  const content = (
    <>
      {children}
      <Icon name="arrow" />
    </>
  )
  return external ? (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {content}
    </Link>
  )
}

/** Thin line stack used between dark and light sections. */
export function Stripes({ flip = false, cream = false }: { flip?: boolean; cream?: boolean }) {
  const heights = [12, 9, 7, 5, 4, 3, 2, 1.5]
  const list = flip ? [...heights].reverse() : heights
  return (
    <div className={`stripes${cream ? ' cream' : ''}`} aria-hidden="true">
      {list.map((h, i) => (
        <span key={i} style={{ height: h }} />
      ))}
    </div>
  )
}

/** Huge faded word that scrolls endlessly behind hero headings. */
export function BgMarquee({ word }: { word: string }) {
  const half = (
    <span>
      {Array.from({ length: 3 }).map((_, i) => (
        <span key={i}>
          {word}
          <i className="bg-dot">•</i>
        </span>
      ))}
    </span>
  )
  return (
    <div className="bg-word" aria-hidden="true">
      <div className="bg-word-track">
        {half}
        {half}
      </div>
    </div>
  )
}

export const DEFAULT_AVATARS = ['Sarah', 'James', 'Ayesha', 'Lukas'].map((n) => `/images/avatars/${n}.svg`)

/** Overlapping circular photos used beside social-proof lines. */
export function Avatars({ images = DEFAULT_AVATARS }: { images?: string[] }) {
  return (
    <span className="avatars" aria-hidden="true">
      {images.slice(0, 5).map((src) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={src} src={src} alt="" width={36} height={36} loading="lazy" />
      ))}
    </span>
  )
}

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Habib ur Rehman, home">
      <span className="logo-mark">
        hur<span>.</span>
      </span>
      <span className="logo-name">
        Habib ur Rehman<span>.</span>
      </span>
    </Link>
  )
}

export function PageHero({
  word,
  eyebrow,
  title,
  lead,
  children,
}: {
  word: string
  eyebrow?: string
  title?: string | null
  lead?: string | null
  children?: React.ReactNode
}) {
  return (
    <section className="page-hero on-dark">
      <BgMarquee word={word} />
      <div className="container">
        {eyebrow && (
          <div data-reveal>
            <span className="eyebrow">{eyebrow}</span>
          </div>
        )}
        <h1 data-reveal style={{ '--d': '0.05s' } as React.CSSProperties}>
          <Headline text={title} />
        </h1>
        {lead && (
          <p className="lead" data-reveal style={{ '--d': '0.12s' } as React.CSSProperties}>
            {lead}
          </p>
        )}
        {children}
      </div>
    </section>
  )
}
