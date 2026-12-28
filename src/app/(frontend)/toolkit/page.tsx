import type { Metadata } from 'next'
import { BrandIcon } from '@/components/BrandIcon'
import { Newsletter } from '@/components/Blocks'
import { SubscribeForm } from '@/components/Forms'
import { Icon } from '@/components/Icon'
import { ToolkitGrid } from '@/components/ToolkitGrid'
import { PageHero, Stripes } from '@/components/ui'
import { TOOL_CATEGORIES } from '@/collections/Tools'
import { getHome, getTools } from '@/lib/data'
import { TOOLKIT } from '@/lib/toolkit'
import { pageMeta } from '@/lib/seo'

export const revalidate = 3600

export const metadata: Metadata = pageMeta({
  title: 'Free Developer Toolkit: Checklists, Templates & AI Prompts',
  description:
    'Free website launch checklist, WordPress speed worksheet, client onboarding kit and 20 AI prompts for developers, plus the tools I use to build websites, web apps and automations.',
  path: '/toolkit',
})

export default async function ToolkitPage() {
  const [tools, home] = await Promise.all([getTools(), getHome()])
  const groups = TOOL_CATEGORIES.map((c) => ({ name: c, items: tools.filter((t) => t.category === c) })).filter(
    (g) => g.items.length,
  )

  return (
    <>
      <PageHero
        word="Toolkit"
        eyebrow="Free Resources"
        title="The builder’s toolkit, *free.*"
        lead="The checklists, templates, AI prompts and tools behind 2,000+ projects. Pop in your email and everything unlocks instantly."
      />

      <Stripes />

      <section className="section on-light" id="resources">
        <div className="container">
          <div className="kit-unlock" id="unlock" data-reveal>
            <div>
              <span className="eyebrow">Unlock everything</span>
              <h2>{home.toolkit?.title || 'The Builder’s Toolkit'}</h2>
              <p>{home.toolkit?.description}</p>
            </div>
            <div>
              <SubscribeForm source="toolkit" button="Unlock The Toolkit" left />
              <ul className="kit-perks">
                <li>
                  <Icon name="check" /> 4 resources, free forever
                </li>
                <li>
                  <Icon name="check" /> Save any of them as a PDF
                </li>
                <li>
                  <Icon name="check" /> No spam, unsubscribe anytime
                </li>
              </ul>
            </div>
          </div>

          <ToolkitGrid items={TOOLKIT.map(({ slug, title, short, icon, format, tone }) => ({ slug, title, short, icon, format, tone }))} />

          <div style={{ marginTop: 110 }}>
            <div className="section-head" data-reveal>
              <span className="eyebrow">My Stack</span>
              <h2>
                Tools I use <span className="hl">every day.</span>
              </h2>
              <p>The platforms, frameworks and AI tools behind my WordPress sites, web apps and automations.</p>
            </div>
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
