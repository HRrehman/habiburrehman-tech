/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { Newsletter, PostCard } from '@/components/Blocks'
import { Icon } from '@/components/Icon'
import { PageHero, Stripes } from '@/components/ui'
import { formatDate, getPost, getPosts, getSettings, mediaUrl, profilePhoto } from '@/lib/data'
import { pageMeta } from '@/lib/seo'
import { JsonLd, PERSON_ID, SITE_URL, breadcrumbs } from '@/components/JsonLd'

export const revalidate = 3600

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug! }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug)
  if (!post) return {}
  const image = mediaUrl(post.coverImage, 'large')
  return pageMeta({
    title: post.seo?.metaTitle || post.title,
    description: post.seo?.metaDescription || post.excerpt,
    path: `/blog/${post.slug}`,
    bareTitle: true,
    image: image ? { url: image, width: 1600, height: 900, alt: post.title } : undefined,
    article: {
      publishedTime: post.publishedAt ?? undefined,
      modifiedTime: post.updatedAt,
      section: post.category ?? undefined,
    },
  })
}

export default async function PostPage({ params }: Props) {
  const post = await getPost((await params).slug)
  if (!post) notFound()

  // Same topic first, then the newest of the rest.
  const more = (await getPosts()).filter((p) => p.id !== post.id)
  const related = [
    ...more.filter((p) => p.category === post.category),
    ...more.filter((p) => p.category !== post.category),
  ].slice(0, 3)
  const cover = mediaUrl(post.coverImage, 'large')

  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.seo?.metaTitle || post.title,
            description: post.seo?.metaDescription || post.excerpt,
            image: cover ? [new URL(cover, SITE_URL).toString()] : undefined,
            datePublished: post.publishedAt ?? post.createdAt,
            dateModified: post.updatedAt,
            author: { '@id': PERSON_ID, '@type': 'Person', name: 'Habib ur Rehman', url: SITE_URL },
            publisher: { '@id': PERSON_ID },
            mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
            articleSection: post.category ?? undefined,
            inLanguage: 'en',
          },
          breadcrumbs([
            ['Blog', '/blog'],
            [post.title, `/blog/${post.slug}`],
          ]),
        ]}
      />
      <PageHero word={post.category ?? 'Blog'} title={post.title}>
        <div className="meta" style={{ justifyContent: 'center', marginTop: 26, position: 'relative' }} data-reveal>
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
      </PageHero>

      <article className="on-light" style={{ paddingBottom: 110 }}>
        <div className="container">
          {cover ? (
            <div className="article-cover">
              <img src={cover} alt={typeof post.coverImage === 'object' ? (post.coverImage?.alt ?? post.title) : post.title} width={1600} height={900} />
            </div>
          ) : (
            <div style={{ height: 70 }} />
          )}
          <div className="prose lead-first" style={{ marginTop: 70 }}>
            <RichText data={post.content} />
          </div>

          <div className="author-box">
            <img src={profilePhoto(await getSettings(), 'thumb')} alt="Habib ur Rehman" />
            <div>
              <strong>Habib ur Rehman</strong>
              <p>
                Full-stack web developer, WordPress expert and mentor. 2,000+ projects delivered for 1,500+
                clients since 2019. Writing about websites, web apps, AI automation and a freelance career that lasts.
              </p>
            </div>
          </div>
          <p style={{ textAlign: 'center', marginTop: 40 }}>
            <Link href="/blog" className="btn ghost">
              <Icon name="arrow" style={{ transform: 'rotate(180deg)' }} /> All Articles
            </Link>
          </p>
        </div>
      </article>

      {related.length > 0 && (
        <>
          <Stripes />
          <section className="section on-light" style={{ paddingTop: 80 }}>
            <div className="container">
              <div className="section-head" style={{ marginBottom: 44 }}>
                <h2>
                  Keep <span className="hl">reading.</span>
                </h2>
              </div>
              <div className="cards-3 swipe">
                {related.map((p) => (
                  <PostCard key={p.id} post={p} />
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      <Newsletter />
    </>
  )
}
