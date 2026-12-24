'use client'
/* eslint-disable @next/next/no-img-element */
import { useEffect, useMemo, useState } from 'react'

type Assets = { dir?: string; images?: string[]; cover?: string; pdf?: string; video?: string }
type Post = {
  n: number
  week: string
  day: string
  date: string
  time: string
  format: string
  title: string
  caption: string
  comment: string
  notes: string[]
  docTitle: string
  poll: string
  board: string
  link: string
  assets: Assets
}
type Script = {
  title: string
  meta?: string
  head?: string[]
  rows?: string[][]
  tips?: string
  ideas?: string[]
}
type Meta = { range: string; handle: string; rhythm: string[][]; tip: string; carousel: string }
type Platform = {
  key: string
  name: string
  meta: Meta
  banner: string
  posts: Post[]
  scripts: Script[]
}
export type HubData = { updated: string; platforms: Platform[] }

const SOON = ['YouTube']
const MONTHS: Record<string, number> = { Dec: 11, Jan: 0, Feb: 1, Mar: 2 }
const dateOf = (p: Post) => {
  const [d, m] = p.date.split(' ')
  const month = MONTHS[m] ?? 0
  return new Date(month === 11 ? 2026 : 2027, month, +d)
}
const fileName = (u: string) => u.split('/').pop() || u

function Copy({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [done, setDone] = useState(false)
  return (
    <button
      type="button"
      className={`hb-copy${done ? ' ok' : ''}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text)
        } catch {
          const t = document.createElement('textarea')
          t.value = text
          document.body.appendChild(t)
          t.select()
          document.execCommand('copy')
          t.remove()
        }
        setDone(true)
        setTimeout(() => setDone(false), 1600)
      }}
    >
      {done ? '✓ Copied' : label}
    </button>
  )
}

function Media({ p }: { p: Post }) {
  const a = p.assets
  const [i, setI] = useState(0)
  if (a.video)
    return (
      <div className="hb-media vid">
        <video src={a.video} poster={a.cover} controls playsInline preload="none" />
      </div>
    )
  if (a.images && a.images.length > 1)
    return (
      <div className="hb-media car">
        <img src={a.images[i]} alt={`${p.title}, slide ${i + 1}`} loading="lazy" />
        <div className="hb-nav">
          <button
            type="button"
            onClick={() => setI((i - 1 + a.images!.length) % a.images!.length)}
            aria-label="Previous slide"
          >
            ←
          </button>
          <span>
            {i + 1} / {a.images.length}
          </span>
          <button
            type="button"
            onClick={() => setI((i + 1) % a.images!.length)}
            aria-label="Next slide"
          >
            →
          </button>
        </div>
        <div className="hb-thumbs">
          {a.images.map((src, k) => (
            <button
              type="button"
              key={src}
              className={k === i ? 'on' : ''}
              onClick={() => setI(k)}
              aria-label={`Slide ${k + 1}`}
            >
              <img src={src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </div>
    )
  if (a.images?.length)
    return (
      <div className="hb-media">
        <img src={a.images[0]} alt={p.title} loading="lazy" />
      </div>
    )
  if (a.cover)
    return (
      <div className="hb-media vid todo">
        <img src={a.cover} alt={`${p.title} cover`} loading="lazy" />
        <span className="hb-flag">Video to record · see Video scripts</span>
      </div>
    )
  if (!p.poll)
    return (
      <div className="hb-media poll">
        <b>{p.format}</b>
        <span>{p.title}</span>
      </div>
    )
  return (
    <div className="hb-media poll">
      <b>Poll</b>
      {p.poll
        .split(' · ')
        .filter((o) => !o.startsWith('Duration'))
        .map((o) => (
          <span key={o}>{o}</span>
        ))}
    </div>
  )
}

function Card({
  p,
  done,
  toggle,
  next,
}: {
  p: Post
  done: boolean
  toggle: () => void
  next: boolean
}) {
  const a = p.assets
  const downloads = [
    ...(a.pdf ? [[a.pdf, 'PDF carousel']] : []),
    ...(a.video ? [[a.video, 'Video (MP4)']] : []),
    ...(a.cover ? [[a.cover, 'Thumbnail']] : []),
    ...(a.images?.length === 1 ? [[a.images[0], 'Image (PNG)']] : []),
  ]
  return (
    <article id={`post-${p.n}`} className={`hb-card${done ? ' done' : ''}${next ? ' next' : ''}`}>
      <Media p={p} />
      <div className="hb-body">
        <div className="hb-meta">
          <span className="hb-n">#{p.n}</span>
          <span>
            {p.day} {p.date}
          </span>
          <span>{p.time} PKT</span>
          <span className="hb-fmt">{p.format}</span>
          {next && <span className="hb-next">Next up</span>}
        </div>
        <h3>{p.title}</h3>

        {p.link &&
          [
            ['Title', p.title],
            ['Link', p.link],
            ['Board', p.board],
          ].map(([label, text]) => (
            <div className="hb-block sm" key={label}>
              <div className="hb-bh">
                <b>{label}</b>
                <Copy text={text} />
              </div>
              <pre>{text}</pre>
            </div>
          ))}
        {p.caption && (
          <div className="hb-block">
            <div className="hb-bh">
              <b>{p.link ? 'Description' : 'Caption'}</b>
              <Copy text={p.caption} />
            </div>
            <pre>{p.caption}</pre>
          </div>
        )}
        {p.comment && (
          <div className="hb-block sm">
            <div className="hb-bh">
              <b>First comment (post within 1 min)</b>
              <Copy text={p.comment} />
            </div>
            <pre>{p.comment}</pre>
          </div>
        )}
        {p.docTitle && (
          <div className="hb-block sm">
            <div className="hb-bh">
              <b>Document title</b>
              <Copy text={p.docTitle} />
            </div>
            <pre>{p.docTitle}</pre>
          </div>
        )}
        {p.notes.map((n) => (
          <p className="hb-note" key={n}>
            {n}
          </p>
        ))}

        <div className="hb-foot">
          <div className="hb-dl">
            {downloads.map(([href, label]) => (
              <a key={href} href={href} download={fileName(href)}>
                ↓ {label}
              </a>
            ))}
            {a.images && a.images.length > 1 && (
              <details>
                <summary>↓ Slides (PNG)</summary>
                <div>
                  {a.images.map((src, k) => (
                    <a key={src} href={src} download={fileName(src)}>
                      {k + 1}
                    </a>
                  ))}
                </div>
              </details>
            )}
          </div>
          <label className="hb-check">
            <input type="checkbox" checked={done} onChange={toggle} /> Posted
          </label>
        </div>
      </div>
    </article>
  )
}

export function HubClient({ data }: { data: HubData }) {
  const [tab, setTab] = useState(data.platforms[0]?.key)
  const [week, setWeek] = useState('All')
  const [done, setDone] = useState<Record<string, boolean>>({})

  useEffect(() => {
    try {
      setDone(JSON.parse(localStorage.getItem('hur-hub-done') || '{}'))
    } catch {}
  }, [])
  const toggle = (id: string) =>
    setDone((d) => {
      const n = { ...d, [id]: !d[id] }
      try {
        localStorage.setItem('hur-hub-done', JSON.stringify(n))
      } catch {}
      return n
    })

  const pf = data.platforms.find((p) => p.key === tab) || data.platforms[0]
  const weeks = useMemo(() => ['All', ...Array.from(new Set(pf.posts.map((p) => p.week)))], [pf])
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const nextPost =
    pf.posts.find((p) => !done[`${pf.key}-${p.n}`] && dateOf(p) >= today) ||
    pf.posts.find((p) => !done[`${pf.key}-${p.n}`])
  const posted = pf.posts.filter((p) => done[`${pf.key}-${p.n}`]).length
  const shown = pf.posts.filter((p) => week === 'All' || p.week === week)
  const counts = pf.posts.reduce<Record<string, number>>(
    (m, p) => ((m[p.format.split(' ')[0]] = (m[p.format.split(' ')[0]] || 0) + 1), m),
    {},
  )

  return (
    <div className="hb">
      <header className="hb-top">
        <div className="hb-wrap hb-topin">
          <div className="hb-brand">
            <span className="hb-mark">
              hur<i>.</i>
            </span>
            <span>Content Hub</span>
          </div>
          <nav className="hb-tabs" aria-label="Platforms">
            {data.platforms.map((p) => (
              <button
                key={p.key}
                type="button"
                className={p.key === pf.key ? 'on' : ''}
                onClick={() => {
                  setTab(p.key)
                  setWeek('All')
                }}
              >
                {p.name}
              </button>
            ))}
            {SOON.map((s) => (
              <span key={s} className="soon" title="Coming next">
                {s}
              </span>
            ))}
            <a href="/sales-playbook" className="hb-sales">
              Sales playbook →
            </a>
          </nav>
        </div>
      </header>

      <section className="hb-hero">
        <div className="hb-wrap hb-herogrid">
          <div>
            <p className="hb-k">
              {pf.name} · {pf.meta.handle} · {pf.meta.range}
            </p>
            <h1>{pf.posts.length} posts, ready to copy, download and publish.</h1>
            <p className="hb-lead">
              Every caption, first comment and asset in one place. Tick a post when it’s live and
              the next one moves to the top.
            </p>
            <div className="hb-stats">
              <div>
                <b>
                  {posted}/{pf.posts.length}
                </b>
                <span>posted</span>
              </div>
              {Object.entries(counts).map(([k, v]) => (
                <div key={k}>
                  <b>{v}</b>
                  <span>
                    {k.toLowerCase()}
                    {v === 1 ? '' : 's'}
                  </span>
                </div>
              ))}
            </div>
            <div className="hb-bar">
              <i style={{ width: `${(posted / pf.posts.length) * 100}%` }} />
            </div>
          </div>
          {nextPost && (
            <a className="hb-up" href={`#post-${nextPost.n}`} onClick={() => setWeek('All')}>
              <span className="hb-k">Next up</span>
              <b>
                {nextPost.day} {nextPost.date} · {nextPost.time}
              </b>
              <strong>{nextPost.title}</strong>
              <em>{nextPost.format} · jump to post →</em>
            </a>
          )}
        </div>
      </section>

      <div className="hb-wrap">
        <section className="hb-rhythm">
          {pf.meta.rhythm.map(([d, t, f]) => (
            <div key={d}>
              <b>{d}</b>
              <span>
                {t} · {f}
              </span>
            </div>
          ))}
          <p>{pf.meta.tip}</p>
        </section>

        {pf.banner && (
          <section className="hb-banner">
            <img src={pf.banner} alt={`${pf.name} cover`} />
            <a href={pf.banner} download>
              ↓ Profile cover
            </a>
          </section>
        )}

        <div className="hb-filter" role="tablist" aria-label="Weeks">
          {weeks.map((w) => (
            <button
              key={w}
              type="button"
              className={w === week ? 'on' : ''}
              onClick={() => setWeek(w)}
            >
              {w}
            </button>
          ))}
        </div>

        {weeks
          .filter((w) => w !== 'All' && (week === 'All' || week === w))
          .map((w) => (
            <section key={w} className="hb-week">
              <h2>{w}</h2>
              {shown
                .filter((p) => p.week === w)
                .map((p) => (
                  <Card
                    key={p.n}
                    p={p}
                    done={!!done[`${pf.key}-${p.n}`]}
                    toggle={() => toggle(`${pf.key}-${p.n}`)}
                    next={nextPost?.n === p.n}
                  />
                ))}
            </section>
          ))}

        {pf.scripts.length > 0 && (
          <section className="hb-scripts">
            <h2>Video scripts</h2>
            {pf.scripts.map((s) =>
              s.ideas ? (
                <div className="hb-script" key={s.title}>
                  <h3>{s.title}</h3>
                  <ol>
                    {s.ideas.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ol>
                </div>
              ) : (
                <div className="hb-script" key={s.title}>
                  <div className="hb-bh">
                    <h3>{s.title}</h3>
                    <Copy
                      text={[s.title, s.meta, ...(s.rows || []).map((r) => r.join(' — '))]
                        .filter(Boolean)
                        .join('\n')}
                      label="Copy script"
                    />
                  </div>
                  {s.meta && <p className="hb-note">{s.meta}</p>}
                  <div className="hb-table">
                    {(s.rows || []).map((r) => (
                      <div key={r.join()} className="hb-row">
                        {r.map((c, k) => (
                          <span key={k} data-l={s.head?.[k]}>
                            {c.replace(/“|”/g, '"')}
                          </span>
                        ))}
                      </div>
                    ))}
                  </div>
                  {s.tips && <p className="hb-note">{s.tips}</p>}
                </div>
              ),
            )}
          </section>
        )}

        <footer className="hb-end">
          Updated {data.updated} · Private page, not indexed ·{' '}
          <a href="https://habiburrehman.tech">habiburrehman.tech</a>
        </footer>
      </div>
    </div>
  )
}
