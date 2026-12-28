/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next'
import Link from 'next/link'
import { Newsletter, PostCard } from '@/components/Blocks'
import { Icon } from '@/components/Icon'
import { PageHero, Stripes } from '@/components/ui'
import { formatDate, getPosts, mediaUrl } from '@/lib/data'
import { pageMeta } from '@/lib/seo'

export const revalidate = 3600

export const metadata: Metadata = pageMeta({
  title: 'Blog: WordPress, Web Apps, AI & Freelancing',
  description:
    'Practical guides on WordPress speed, WooCommerce, custom web apps, AI automation and freelancing, from a developer with 2,000+ projects.',
  path: '/blog',
})

export default async function BlogPage() {
  const posts = await getPosts()
  const featured = posts.find((p) => p.featured) ?? posts[0]
  const rest = posts.filter((p) => p.id !== featured?.id)

  return (
    <>
      <PageHero
        word="Insights Hub"
        eyebrow="The Blog"
        title="Real tutorials, real numbers, real *lessons.*"
        lead="WordPress, web apps, AI automation and the freelancer life: everything I’ve learned from 2,000+ projects, shared without the sugar-coating."
      />

      <Stripes />

      <section className="section on-light">
        <div className="container">
          {featured && (
            <Link href={`/blog/${featured.slug}`} className="post-feature" data-reveal>
              <span className="thumb">
                <img src={mediaUrl(featured.coverImage, 'large', '/images/site-optimized.webp')} alt="" />
              </span>
              <div>
                <div className="meta">
                  <span className="cat">{featured.category}</span>
                  <i />
                  <span>{formatDate(featured.publishedAt)}</span>
                  {featured.readTime && (
                    <>
                      <i />
                      <span>{featured.readTime} min read</span>
                    </>
                  )}
                </div>
                <h2>{featured.title}</h2>
                <p>{featured.excerpt}</p>
                <span className="btn">
                  Read Article <Icon name="arrow" />
                </span>
              </div>
            </Link>
          )}

          {rest.length > 0 ? (
            <div className="cards-3" style={{ rowGap: 54 }}>
              {rest.map((post, i) => (
                <PostCard key={post.id} post={post} delay={(i % 3) * 0.08} />
              ))}
            </div>
          ) : (
            !featured && <p style={{ textAlign: 'center' }}>New articles are on the way.</p>
          )}
        </div>
      </section>

      <Newsletter />
    </>
  )
}
