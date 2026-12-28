import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { Newsletter, ProjectCard } from '@/components/Blocks'
import { Icon } from '@/components/Icon'
import { ButtonLink, PageHero, Stripes } from '@/components/ui'
import { getProject, getProjects } from '@/lib/data'
import { isSampleProject } from '@/lib/sampleProjects'
import { pageMeta } from '@/lib/seo'
import { JsonLd, PERSON_ID, breadcrumbs } from '@/components/JsonLd'

export const revalidate = 3600

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug! }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProject((await params).slug)
  if (!project) return {}
  const meta = pageMeta({
    title: project.seo?.metaTitle || (project.category ? `${project.title}: ${project.category} Project` : project.title),
    description: project.seo?.metaDescription || project.summary,
    path: `/portfolio/${project.slug}`,
  })
  return isSampleProject(project.slug) ? { ...meta, robots: { index: false, follow: true } } : meta
}

export default async function ProjectPage({ params }: Props) {
  const project = await getProject((await params).slug)
  if (!project) notFound()

  const others = (await getProjects()).filter((p) => p.id !== project.id).slice(0, 3)
  const meta = [
    ['Client', project.client],
    ['Industry', project.industry],
    ['Category', project.category],
    ['Year', project.year],
  ].filter(([, v]) => v)

  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            name: project.title,
            description: project.summary,
            creator: { '@id': PERSON_ID },
            genre: project.category ?? undefined,
            dateCreated: project.year ?? undefined,
          },
          breadcrumbs([
            ['Portfolio', '/portfolio'],
            [project.title, `/portfolio/${project.slug}`],
          ]),
        ]}
      />
      <PageHero word={project.category ?? 'Project'} eyebrow="Case Study" title={project.title} lead={project.summary}>
        {project.liveUrl && (
          <div className="hero-actions" data-reveal>
            <ButtonLink href={project.liveUrl}>Visit Live Site</ButtonLink>
          </div>
        )}
      </PageHero>

      <section className="on-light" style={{ paddingBottom: 100 }}>
        <div className="container">
          <div className="case-meta">
            {meta.map(([k, v]) => (
              <div key={k}>
                <small>{k}</small>
                <strong>{v}</strong>
              </div>
            ))}
          </div>

          <div className="case-cover" style={{ marginTop: 50 }} data-reveal>
            <ProjectCard project={project} href={false} />
          </div>

          {!!project.results?.length && (
            <div className="results">
              {project.results.map((r) => (
                <div key={r.id} data-reveal>
                  <strong>{r.value}</strong>
                  <span>{r.label}</span>
                </div>
              ))}
            </div>
          )}

          {project.content && (
            <div className="prose" style={{ marginTop: 70 }}>
              <RichText data={project.content} />
            </div>
          )}

          {!!project.stack?.length && (
            <div className="prose" style={{ marginTop: 40 }}>
              <h3>Built with</h3>
              <div className="chips" style={{ marginTop: 14 }}>
                {project.stack.map((s) => (
                  <span className="chip" key={s.id}>
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <Stripes flip />

      {/* Dark break between the case study and more projects */}
      <section className="section on-dark case-next">
        <div className="container case-next-grid">
          <div data-reveal>
            <span className="eyebrow">Your project next?</span>
            <h2>
              Want results like <span className="hl gold">these?</span>
            </h2>
            <p>
              Tell me what you’re building. Within 24 hours you’ll get my honest take, a rough plan and a fixed quote,
              whether it’s a WordPress site, a store, a custom web app or an automation.
            </p>
            <div className="case-next-cta">
              <Link href="/contact" className="btn">
                Start a Project <Icon name="arrow" />
              </Link>
              <Link href="/services" className="btn ghost">
                See Services
              </Link>
            </div>
          </div>
          <ol className="case-next-steps" data-reveal style={{ '--d': '0.1s' } as React.CSSProperties}>
            {[
              ['Discovery call', 'Your goal, audience and what success looks like.'],
              ['Clear proposal', 'Scope, timeline and a fixed price. No surprises.'],
              ['Build & updates', 'A live preview link and regular progress updates.'],
              ['Launch & support', 'Go-live, training and 30 days of free support.'],
            ].map(([t, d], i) => (
              <li key={t}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <strong>{t}</strong>
                  <p>{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Stripes />

      <section className="section on-light" style={{ paddingTop: 80 }}>
        <div className="container">
          <div className="section-head" style={{ marginBottom: 40 }}>
            <h2>
              More <span className="hl">projects.</span>
            </h2>
          </div>
          <div className="grid-projects swipe">
            {others.map((p) => (
              <article key={p.id} className="project-item">
                <ProjectCard project={p} />
                <h3>{p.title}</h3>
              </article>
            ))}
          </div>
          <p style={{ textAlign: 'center', marginTop: 40 }}>
            <Link href="/portfolio" className="btn dark">
              View All Projects
            </Link>
          </p>
        </div>
      </section>

      <Newsletter />
    </>
  )
}
