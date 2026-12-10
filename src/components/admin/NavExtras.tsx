'use client'

import { useAuth, useListQuery, useNav } from '@payloadcms/ui'
import { usePathname, useRouter } from 'next/navigation'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

/* ------------------------------------------------------------------ icons */
const P = {
  overview: (
    <>
      <rect x="3" y="3" width="7" height="9" rx="2" />
      <rect x="14" y="3" width="7" height="5" rx="2" />
      <rect x="14" y="12" width="7" height="9" rx="2" />
      <rect x="3" y="16" width="7" height="5" rx="2" />
    </>
  ),
  site: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </>
  ),
  ext: <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  collapse: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M9 4v16M15.5 10l-2 2 2 2" />
    </>
  ),
  logout: <path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l4-4-4-4M14 12H4" />,
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </>
  ),
  list: <path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01" />,
  file: (
    <>
      <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z" />
      <path d="M14 3v6h6" />
    </>
  ),
}
const Svg = ({ k, size = 18 }: { k: keyof typeof P; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {P[k]}
  </svg>
)

/* ------------------------------------------------------- sidebar: top */
export function NavBrand() {
  const path = usePathname()
  const { setNavOpen, hydrated } = useNav()
  const onOverview = path === '/admin' || path === '/admin/'

  // Like hur. HQ: the sidebar stays open on laptops and desktops. Payload closes it below 1440px
  // once it has measured the window ("hydrated"), so re-open it right after that.
  useEffect(() => {
    if (hydrated && window.innerWidth >= 1024) {
      const t = setTimeout(() => setNavOpen(true), 30)
      return () => clearTimeout(t)
    }
  }, [hydrated, setNavOpen])

  return (
    <div className="hur-navbrand">
      <div className="hur-brandrow">
        <a href="/admin" className="hur-navbrand-logo">
          hur<span>.</span>
          <small>Dashboard</small>
        </a>
        <button type="button" className="hur-collapse" onClick={() => setNavOpen(false)} title="Hide sidebar" aria-label="Hide sidebar">
          <Svg k="collapse" size={18} />
        </button>
      </div>
      <span className="hur-navbrand-sub">Habib ur Rehman · Website</span>

      <div className="hur-navtop">
        <a href="/admin" className={`hur-navlink${onOverview ? ' active' : ''}`}>
          <Svg k="overview" />
          Overview
        </a>
        <a href="/" target="_blank" rel="noopener noreferrer" className="hur-navlink">
          <Svg k="site" />
          View website
          <span className="hur-navlink-ext">
            <Svg k="ext" size={14} />
          </span>
        </a>
      </div>
    </div>
  )
}

/* ---------------------------------------------------- sidebar: account */
export function NavAccount() {
  const { user } = useAuth()
  const u = user as { name?: string; email?: string } | null
  const name = u?.name || 'Habib ur Rehman'
  return (
    <div className="hur-account">
      <span className="hur-account-av">{name.charAt(0).toUpperCase()}</span>
      <span className="hur-account-who">
        <b>{name}</b>
        <small>{u?.email}</small>
      </span>
      <a href="/admin/logout" className="hur-account-out" title="Sign out" aria-label="Sign out">
        <Svg k="logout" size={18} />
      </a>
    </div>
  )
}

/* -------------------------------------------------------- global search */
type Hit = { label: string; sub?: string; href: string; group: string }
const SOURCES: { slug: string; group: string; field: string; sub?: string; global?: false }[] = [
  { slug: 'posts', group: 'Blog posts', field: 'title', sub: 'category' },
  { slug: 'projects', group: 'Portfolio', field: 'title', sub: 'category' },
  { slug: 'services', group: 'Services', field: 'title', sub: 'startingPrice' },
  { slug: 'messages', group: 'Messages', field: 'name', sub: 'email' },
  { slug: 'subscribers', group: 'Subscribers', field: 'email', sub: 'source' },
  { slug: 'testimonials', group: 'Testimonials', field: 'name', sub: 'role' },
  { slug: 'tools', group: 'Tools', field: 'name', sub: 'category' },
  { slug: 'media', group: 'Media', field: 'alt', sub: 'filename' },
]
const PAGES: Hit[] = [
  ['Home Page', '/admin/globals/home-page'],
  ['About Page', '/admin/globals/about-page'],
  ['Mentorship Page', '/admin/globals/mentorship-page'],
  ['Site Settings', '/admin/globals/site-settings'],
  ['Email settings', '/admin/globals/email-settings'],
].map(([label, href]) => ({ label, href, group: 'Pages & settings' }))

function SearchModal({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('')
  const [hits, setHits] = useState<Hit[]>([])
  const [busy, setBusy] = useState(false)
  const [active, setActive] = useState(0)
  const router = useRouter()
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => input.current?.focus(), [])

  useEffect(() => {
    const term = q.trim()
    if (term.length < 2) {
      setHits([])
      return
    }
    setBusy(true)
    const ctrl = new AbortController()
    const t = setTimeout(async () => {
      const results = await Promise.all(
        SOURCES.map(async (s) => {
          try {
            const url = `/api/${s.slug}?limit=5&depth=0&draft=true&where[${s.field}][like]=${encodeURIComponent(term)}`
            const res = await fetch(url, { credentials: 'include', signal: ctrl.signal })
            const data = await res.json()
            return (data.docs ?? []).map((d: Record<string, unknown>) => ({
              label: String(d[s.field] ?? 'Untitled'),
              sub: s.sub ? String(d[s.sub] ?? '') : undefined,
              href: `/admin/collections/${s.slug}/${d.id}`,
              group: s.group,
            }))
          } catch {
            return []
          }
        }),
      )
      const pages = PAGES.filter((p) => p.label.toLowerCase().includes(term.toLowerCase()))
      setHits([...pages, ...results.flat()])
      setActive(0)
      setBusy(false)
    }, 220)
    return () => {
      clearTimeout(t)
      ctrl.abort()
    }
  }, [q])

  const go = useCallback(
    (h?: Hit) => {
      if (!h) return
      onClose()
      router.push(h.href)
    },
    [onClose, router],
  )

  const groups = useMemo(() => {
    const m = new Map<string, Hit[]>()
    hits.forEach((h) => m.set(h.group, [...(m.get(h.group) ?? []), h]))
    return [...m.entries()]
  }, [hits])

  return (
    <div className="hur-search-overlay" onMouseDown={onClose}>
      <div className="hur-search" onMouseDown={(e) => e.stopPropagation()} role="dialog" aria-label="Search">
        <div className="hur-search-input">
          <Svg k="search" size={18} />
          <input
            ref={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search posts, projects, messages, media…"
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose()
              if (e.key === 'ArrowDown') {
                e.preventDefault()
                setActive((a) => Math.min(a + 1, hits.length - 1))
              }
              if (e.key === 'ArrowUp') {
                e.preventDefault()
                setActive((a) => Math.max(a - 1, 0))
              }
              if (e.key === 'Enter') go(hits[active])
            }}
          />
          <kbd>Esc</kbd>
        </div>
        <div className="hur-search-body">
          {q.trim().length < 2 ? (
            <p className="hur-search-hint">Type at least 2 letters. Use ↑ ↓ and Enter to open.</p>
          ) : busy && !hits.length ? (
            <p className="hur-search-hint">Searching…</p>
          ) : !hits.length ? (
            <p className="hur-search-hint">Nothing found for “{q}”.</p>
          ) : (
            groups.map(([group, items]) => (
              <div key={group} className="hur-search-group">
                <span>{group}</span>
                {items.map((h) => {
                  const idx = hits.indexOf(h)
                  return (
                    <a
                      key={h.href}
                      href={h.href}
                      className={idx === active ? 'on' : ''}
                      onMouseEnter={() => setActive(idx)}
                      onClick={(e) => {
                        e.preventDefault()
                        go(h)
                      }}
                    >
                      <Svg k="file" size={16} />
                      <b>{h.label}</b>
                      {h.sub && <small>{h.sub}</small>}
                    </a>
                  )
                })}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------- app header */
const ADD = [
  ['Blog post', '/admin/collections/posts/create'],
  ['Portfolio project', '/admin/collections/projects/create'],
  ['Testimonial / video review', '/admin/collections/testimonials/create'],
  ['Service', '/admin/collections/services/create'],
  ['Tool', '/admin/collections/tools/create'],
  ['Upload media', '/admin/collections/media/create'],
] as const

export function HeaderActions() {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState(false)
  const [date, setDate] = useState('')
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setDate(new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }))
    const click = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false)
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearch(true)
      }
    }
    document.addEventListener('mousedown', click)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('mousedown', click)
      document.removeEventListener('keydown', key)
    }
  }, [])

  return (
    <div className="hur-actions" ref={ref}>
      <span className="hur-date">{date}</span>
      <button type="button" className="hur-searchbtn" onClick={() => setSearch(true)}>
        <Svg k="search" size={16} />
        <span>Search…</span>
        <kbd>Ctrl K</kbd>
      </button>
      <button type="button" className="hur-addnew" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        <Svg k="plus" size={16} /> <span>Add new</span>
      </button>
      {open && (
        <div className="hur-addmenu" role="menu">
          {ADD.map(([label, href]) => (
            <a key={href} href={href} role="menuitem">
              {label}
            </a>
          ))}
        </div>
      )}
      {search && <SearchModal onClose={() => setSearch(false)} />}
    </div>
  )
}

/* ----------------------------------------------------- media grid view */
type MediaDoc = { id: string | number; alt?: string; filename?: string; url?: string; mimeType?: string; sizes?: { thumb?: { url?: string } }; filesize?: number }

export function MediaGrid() {
  const { data } = useListQuery()
  const [mode, setMode] = useState<'grid' | 'list'>('grid')

  useEffect(() => {
    try {
      const saved = localStorage.getItem('hur-media-view')
      if (saved === 'list' || saved === 'grid') setMode(saved)
    } catch {}
  }, [])
  useEffect(() => {
    document.body.classList.toggle('hur-media-grid', mode === 'grid')
    try {
      localStorage.setItem('hur-media-view', mode)
    } catch {}
    return () => document.body.classList.remove('hur-media-grid')
  }, [mode])

  const docs = (data?.docs ?? []) as MediaDoc[]
  const kb = (n?: number) => (n ? (n > 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.round(n / 1024)} KB`) : '')

  return (
    <div className="hur-media">
      <div className="hur-viewtoggle" role="tablist" aria-label="Media view">
        <button type="button" className={mode === 'grid' ? 'on' : ''} onClick={() => setMode('grid')} aria-pressed={mode === 'grid'}>
          <Svg k="grid" size={16} /> Grid
        </button>
        <button type="button" className={mode === 'list' ? 'on' : ''} onClick={() => setMode('list')} aria-pressed={mode === 'list'}>
          <Svg k="list" size={16} /> List
        </button>
      </div>
      {mode === 'grid' && (
        <div className="hur-media-cards">
          {docs.map((d) => {
            const isVideo = d.mimeType?.startsWith('video')
            const src = d.sizes?.thumb?.url || d.url
            return (
              <a key={d.id} href={`/admin/collections/media/${d.id}`} className="hur-media-card">
                <span className="hur-media-thumb">
                  {isVideo ? (
                    <video src={d.url} muted preload="metadata" />
                  ) : src ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={src} alt={d.alt || ''} loading="lazy" />
                  ) : null}
                  {isVideo && <em>Video</em>}
                </span>
                <b>{d.alt || d.filename}</b>
                <small>
                  {d.filename} {kb(d.filesize) && `· ${kb(d.filesize)}`}
                </small>
              </a>
            )
          })}
          {!docs.length && <p className="hur-media-empty">No media yet. Use “Create New” to upload.</p>}
        </div>
      )}
    </div>
  )
}
