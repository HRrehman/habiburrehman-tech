import type { Metadata } from 'next'
import { BrandIcon } from '@/components/BrandIcon'
import { Newsletter } from '@/components/Blocks'
import { SubscribeForm } from '@/components/Forms'
import { Icon } from '@/components/Icon'
import { PageHero, Stripes } from '@/components/ui'
import { TOOL_CATEGORIES } from '@/collections/Tools'
import { getHome, getTools } from '@/lib/data'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Tools & Toolkit',
  description:
    'The tools, plugins and platforms I use to build fast WordPress websites, plus the free Ultimate WordPress Power Toolkit.',
}

const INCLUDED = [
  'My go-to plugin stack for speed, security & SEO',
  'Pre-launch checklist for WordPress & WooCommerce',
  'The 5-minute speed diagnosis worksheet',
  'Client onboarding & proposal templates',
]

export default async function ToolkitPage() {
  const [tools, home] = await Promise.all([getTools(), getHome()])
  const groups = TOOL_CATEGORIES.map((c) => ({ name: c, items: tools.filter((t) => t.category === c) })).filter(
    (g) => g.items.length,
  )

  return (
    <>
      <PageHero
        word="Toolkit"
        eyebrow="Tools & Plugins"
        title="Crafted experiences with tools that power the *web.*"
        lead="The exact stack behind 2,000+ projects, and a free toolkit so you can use it too."
      />

      <Stripes />

      <section className="section on-light">
        <div className="container">
          <div className="toolkit-box" data-reveal>
            <div>
              <span className="eyebrow">Free Download</span>
              <h2>{home.toolkit?.title || 'Ultimate WordPress Power Toolkit'}</h2>
              <p>{home.toolkit?.description}</p>
              <SubscribeForm source="toolkit" button="Send Me The Toolkit" left />
            </div>
            <ul className="checks" style={{ fontSize: 16.5, gap: 14 }}>
              {INCLUDED.map((t) => (
                <li key={t}>
                  <Icon name="check" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div style={{ marginTop: 100 }}>
            {groups.map((g) => (
              <div className="tool-group" key={g.name}>
                <h2 data-reveal>
                  {g.name} <span>{g.items.length}</span>
                </h2>
                <div className="tool-grid">
                  {g.items.map((t, i) => {
                    const Tag = t.url ? 'a' : 'div'
                    return (
                      <Tag
                        key={t.id}
                        className="tool-card"
                        data-reveal
                        style={{ '--d': `${(i % 4) * 0.05}s` } as React.CSSProperties}
                        {...(t.url ? { href: t.url, target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        <span className="ic">
                          <BrandIcon slug={t.icon} label={t.name} />
                        </span>
                        <span>
                          <strong>{t.name}</strong>
                          {t.description && <p>{t.description}</p>}
                        </span>
                      </Tag>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  )
}
