import { Gutter } from '@payloadcms/ui'
import type { Payload, TypedUser } from 'payload'
import { Icon } from '../Icon'

type Props = { payload: Payload; user?: TypedUser | null }

const A = '/admin'

const ago = (date: string) => {
  const s = Math.max(1, Math.round((Date.now() - new Date(date).getTime()) / 1000))
  if (s < 60) return 'just now'
  const m = Math.round(s / 60)
  if (m < 60) return `${m}m ago`
  const h = Math.round(m / 60)
  if (h < 24) return `${h}h ago`
  const d = Math.round(h / 24)
  if (d < 30) return `${d}d ago`
  return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

const greeting = () => {
  // Pakistan time (UTC+5), the dashboard owner's timezone.
  const hour = (new Date().getUTCHours() + 5) % 24
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

const SHORTCUTS = [
  { href: `${A}/collections/posts/create`, icon: 'design', title: 'Write a post', sub: 'New blog article' },
  { href: `${A}/collections/projects/create`, icon: 'wordpress', title: 'Add a project', sub: 'Portfolio case study' },
  { href: `${A}/globals/home-page`, icon: 'wrench', title: 'Edit Home page', sub: 'Hero, stats, sections' },
  { href: `${A}/collections/media`, icon: 'calendar', title: 'Media library', sub: 'Upload images' },
  { href: `${A}/collections/services`, icon: 'plug', title: 'Services', sub: 'Cards & prices' },
  { href: `${A}/collections/testimonials`, icon: 'heart', title: 'Testimonials', sub: 'Client reviews' },
  { href: `${A}/globals/mentorship-page`, icon: 'graduation', title: 'Mentorship', sub: 'Plans, FAQ' },
  { href: `${A}/globals/site-settings`, icon: 'shield', title: 'Site settings', sub: 'Email, socials, SEO' },
]

export async function Dashboard({ payload, user }: Props) {
  const weekAgo = new Date(Date.now() - 7 * 864e5).toISOString()

  const [posts, drafts, projects, newMessages, subscribers, subsWeek, messages, recentSubs, recentPosts] =
    await Promise.all([
      payload.count({ collection: 'posts', where: { _status: { equals: 'published' } } }),
      payload.count({ collection: 'posts', where: { _status: { equals: 'draft' } } }),
      payload.count({ collection: 'projects' }),
      payload.count({ collection: 'messages', where: { status: { equals: 'new' } } }),
      payload.count({ collection: 'subscribers' }),
      payload.count({ collection: 'subscribers', where: { createdAt: { greater_than: weekAgo } } }),
      payload.find({ collection: 'messages', sort: '-createdAt', limit: 5, depth: 0 }),
      payload.find({ collection: 'subscribers', sort: '-createdAt', limit: 5, depth: 0 }),
      payload.find({ collection: 'posts', sort: '-updatedAt', limit: 4, depth: 0, draft: true }),
    ])

  const name = (user as { name?: string } | null)?.name?.split(' ')[0] || 'Habib'
  const email = (await payload.findGlobal({ slug: 'email-settings', depth: 0, overrideAccess: true })) as {
    enabled?: boolean | null
    password?: string | null
  }
  const emailReady = Boolean(email.enabled !== false && email.password)

  const stats = [
    {
      href: `${A}/collections/messages`,
      icon: 'mail',
      value: newMessages.totalDocs,
      label: 'New messages',
      accent: newMessages.totalDocs > 0,
    },
    {
      href: `${A}/collections/subscribers`,
      icon: 'user',
      value: subscribers.totalDocs,
      label: 'Subscribers',
      badge: subsWeek.totalDocs ? `+${subsWeek.totalDocs} this week` : undefined,
    },
    {
      href: `${A}/collections/posts`,
      icon: 'design',
      value: posts.totalDocs,
      label: 'Published posts',
      badge: drafts.totalDocs ? `${drafts.totalDocs} draft${drafts.totalDocs > 1 ? 's' : ''}` : undefined,
    },
    { href: `${A}/collections/projects`, icon: 'wordpress', value: projects.totalDocs, label: 'Portfolio projects' },
  ]

  return (
    <Gutter className="hur-dash">
      <header className="hur-head">
        <div>
          <span className="hur-eyebrow">Your website HQ</span>
          <h1>
            {greeting()}, <em>{name}</em>
          </h1>
          <p>
            {newMessages.totalDocs} new message{newMessages.totalDocs === 1 ? '' : 's'} · {subscribers.totalDocs}{' '}
            subscriber{subscribers.totalDocs === 1 ? '' : 's'} · {posts.totalDocs} published posts
          </p>
        </div>
        <div className="hur-hero-actions">
          <a className="hur-btn" href={`${A}/collections/posts/create`}>
            <Icon name="design" /> New Post
          </a>
          <a className="hur-btn ghost" href={`${A}/collections/projects/create`}>
            <Icon name="wordpress" /> New Project
          </a>
          <a className="hur-btn ghost" href="/" target="_blank" rel="noopener noreferrer">
            <Icon name="external" /> View Site
          </a>
        </div>
      </header>

      {!emailReady && (
        <div className="hur-banner">
          <div>
            <b>Turn on email notifications</b>
            <p>Add your mailbox password so new enquiries reach habib@habiburrehman.tech and your Gmail.</p>
          </div>
          <a className="hur-btn" href={`${A}/globals/email-settings`}>
            <Icon name="mail" /> Set up email
          </a>
        </div>
      )}

      <div className="hur-stats">
        {stats.map((s) => (
          <a key={s.label} href={s.href} className={`hur-stat${s.accent ? ' accent' : ''}`}>
            <span className="ico">
              <Icon name={s.icon} />
            </span>
            {s.badge && <em>{s.badge}</em>}
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </a>
        ))}
      </div>

      <div className="hur-grid">
        <div className="hur-panel">
          <div className="hur-panel-head">
            <h2>Latest messages</h2>
            <a href={`${A}/collections/messages`}>View all →</a>
          </div>
          {messages.docs.length ? (
            messages.docs.map((m) => (
              <a key={m.id} href={`${A}/collections/messages/${m.id}`} className="hur-row">
                <span className="hur-av">{m.name.charAt(0).toUpperCase()}</span>
                <span className="hur-row-main">
                  <b>
                    {m.name} <span style={{ fontWeight: 500, opacity: 0.6 }}>· {m.type === 'mentorship' ? 'Mentorship' : m.type === 'other' ? 'Other' : 'Project'}</span>
                  </b>
                  <p>{m.message}</p>
                </span>
                <span className={`hur-tag ${m.status ?? 'new'}`}>{m.status ?? 'new'}</span>
                <span className="hur-time">{ago(m.createdAt)}</span>
              </a>
            ))
          ) : (
            <div className="hur-empty">No messages yet. They’ll appear here when someone uses the contact form.</div>
          )}
        </div>

        <div className="hur-panel">
          <div className="hur-panel-head">
            <h2>New subscribers</h2>
            <a href={`${A}/collections/subscribers`}>View all →</a>
          </div>
          {recentSubs.docs.length ? (
            recentSubs.docs.map((s) => (
              <a key={s.id} href={`${A}/collections/subscribers/${s.id}`} className="hur-row">
                <span className="hur-av">{s.email.charAt(0).toUpperCase()}</span>
                <span className="hur-row-main">
                  <b>{s.email}</b>
                  <p>
                    {s.source === 'toolkit' ? 'Builder’s Toolkit' : s.source === 'hero' ? 'Hero form' : 'Dil Ki Baat letter'}
                  </p>
                </span>
                <span className="hur-time">{ago(s.createdAt)}</span>
              </a>
            ))
          ) : (
            <div className="hur-empty">No subscribers yet.</div>
          )}
        </div>
      </div>

      <div className="hur-panel" style={{ marginTop: 16 }}>
        <div className="hur-panel-head">
          <h2>Recent posts</h2>
          <a href={`${A}/collections/posts`}>All posts →</a>
        </div>
        {recentPosts.docs.map((p) => (
          <a key={p.id} href={`${A}/collections/posts/${p.id}`} className="hur-row">
            <span className="hur-av" style={{ borderRadius: 10 }}>
              <Icon name="design" width={18} height={18} />
            </span>
            <span className="hur-row-main">
              <b>{p.title}</b>
              <p>{p.category}</p>
            </span>
            <span className={`hur-tag ${p._status ?? 'draft'}`}>{p._status ?? 'draft'}</span>
            <span className="hur-time">{ago(p.updatedAt)}</span>
          </a>
        ))}
      </div>

      <h2 className="hur-section-title">Quick shortcuts</h2>
      <div className="hur-shortcuts">
        {SHORTCUTS.map((s) => (
          <a key={s.href} href={s.href} className="hur-shortcut">
            <span className="ico">
              <Icon name={s.icon} />
            </span>
            <span>
              <b>{s.title}</b>
              <small>{s.sub}</small>
            </span>
          </a>
        ))}
      </div>

      <div className="hur-tip">
        <Icon name="heart" width={20} height={20} style={{ color: 'var(--hur-orange)', flexShrink: 0 }} />
        <span>
          <b>Tip:</b> in any headline, wrap one word in asterisks (<code>From first call to *launch day.*</code>) to
          show it in orange on the site. Every save updates the live website automatically.
        </span>
      </div>
    </Gutter>
  )
}
