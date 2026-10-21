import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { CtaBand, Newsletter, ProjectCard } from '@/components/Blocks'
import { ButtonLink, PageHero, Stripes } from '@/components/ui'
import { getProject, getProjects } from '@/lib/data'

export const revalidate = 3600

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug! }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProject((await params).slug)
  if (!project) return {}
  return {
    title: project.seo?.metaTitle || project.title,
    description: project.seo?.metaDescription || project.summary,
  }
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

      <Stripes />

      <section className="section on-light" style={{ paddingTop: 80 }}>
        <div className="container">
          <div className="section-head" style={{ marginBottom: 40 }}>
            <h2>
              More <span className="hl">projects.</span>
            </h2>
          </div>
          <div className="grid-projects">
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
          <div style={{ marginTop: 90 }}>
            <CtaBand />
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  )
}
