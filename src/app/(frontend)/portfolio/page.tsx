import type { Metadata } from 'next'
import { CtaBand, Newsletter } from '@/components/Blocks'
import { PortfolioGrid } from '@/components/PortfolioGrid'
import { ProjectCard } from '@/components/Blocks'
import { PageHero, Stripes } from '@/components/ui'
import { getProjects } from '@/lib/data'
import { pageMeta } from '@/lib/seo'

export const revalidate = 3600

export const metadata: Metadata = pageMeta({
  title: 'Portfolio: Websites, Stores & Web Apps',
  description:
    'Selected WordPress websites, WooCommerce stores, web apps and automation projects by Habib ur Rehman, with the results they delivered.',
  path: '/portfolio',
})

export default async function PortfolioPage() {
  const projects = await getProjects()
  const categories = [...new Set(projects.map((p) => p.category).filter(Boolean))] as string[]

  return (
    <>
      <PageHero
        word="Portfolio"
        eyebrow="2K+ Projects Delivered"
        title="Work that performs with purpose & *precision.*"
        lead="A few favourites from 2,000+ projects: stores, learning platforms, corporate sites and custom builds for clients around the world."
      />

      <Stripes />

      <section className="section on-light">
        <div className="container">
          <PortfolioGrid
            categories={categories}
            items={projects.map((p) => ({
              id: p.id,
              category: p.category ?? '',
              card: <ProjectCard project={p} />,
              title: p.title,
              summary: p.summary,
            }))}
          />
          <div style={{ marginTop: 100 }}>
            <CtaBand title="Want your project here next?" />
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  )
}
