import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Icon } from '@/components/Icon'
import { PrintButton } from '@/components/ToolkitGrid'
import { PageHero } from '@/components/ui'
import { TOOLKIT, toolkitResource } from '@/lib/toolkit'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return TOOLKIT.map((r) => ({ slug: r.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = toolkitResource((await params).slug)
  if (!r) return {}
  // Gated resources: reachable from the toolkit email, kept out of search results.
  return { title: r.title, description: r.description, robots: { index: false, follow: true } }
}

export default async function ToolkitResourcePage({ params }: Props) {
  const r = toolkitResource((await params).slug)
  if (!r) notFound()

  return (
    <>
      <PageHero word="Toolkit" eyebrow={r.format} title={r.title} lead={r.description}>
        <div className="kit-actions no-print" data-reveal>
          <PrintButton />
          <Link href="/toolkit#resources" className="btn ghost light-ghost">
            All resources
          </Link>
        </div>
      </PageHero>

      <section className="section on-light kit-doc">
        <div className="container">
          <div className="kit-doc-head print-only">
            <strong>
              hur<span>.</span>
            </strong>
            <span>{r.title} · habiburrehman.tech/toolkit</span>
          </div>

          {r.sections.map((s) => (
            <div className="kit-sec" key={s.title}>
              <h2>{s.title}</h2>
              {s.intro && <p className="kit-intro">{s.intro}</p>}
              {s.items && (
                <ul className="kit-checks">
                  {s.items.map((it) => (
                    <li key={it}>
                      <span className="box" aria-hidden="true" />
                      {it}
                    </li>
                  ))}
                </ul>
              )}
              {s.cards && (
                <div className="kit-cards">
                  {s.cards.map(([label, text]) => (
                    <div key={label} className="kit-qcard">
                      <strong>{label}</strong>
                      <p>{text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div className="kit-help no-print">
            <div>
              <h3>Want this done for you?</h3>
              <p>I build, launch and look after websites, web apps and automations. Tell me what you need.</p>
            </div>
            <Link href="/contact" className="btn">
              Start a Project <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
