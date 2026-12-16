'use client'

import React, { useEffect, useMemo, useState } from 'react'

/* ---------- data ---------- */

const END = new Date('2027-01-15T23:59:59+05:00')

const FUNNEL = [
  { n: '600', t: 'Connection requests', s: '20 a day × 30 days' },
  { n: '~150', t: 'Conversations', s: 'about 1 in 4 will reply' },
  { n: '10–15', t: 'Calls', s: 'people who are interested' },
  { n: '3–5', t: 'Projects / interviews', s: 'the goal for this month' },
]

const SEARCHES = [
  {
    id: 1,
    day: 'Mon + Fri',
    name: 'Agency founders',
    who: 'Owners of marketing, digital and web agencies',
    why: 'They get more work than their team can handle. You build white-label under their brand, and the work repeats every month.',
    offer: 'White-label WordPress / web dev',
    q: '("marketing agency" OR "digital agency" OR "web agency") AND (founder OR owner OR CEO)',
    size: '~11K+',
    color: '#ee6018',
  },
  {
    id: 2,
    day: 'Tue',
    name: 'E-commerce store owners',
    who: 'Owners of Shopify / WooCommerce stores',
    why: 'A slow site or broken checkout means lost sales. Show one real problem and they listen.',
    offer: 'Store build, speed fixes, automations',
    q: '(Shopify OR WooCommerce OR ecommerce OR "online store" OR DTC) AND (founder OR owner OR CEO)',
    size: '~23K+',
    color: '#2f8a55',
  },
  {
    id: 3,
    day: 'Wed',
    name: 'Local business owners',
    who: 'Real estate, clinics, dental, restaurants, salons, law, consulting, coaching',
    why: 'Their website should bring leads. A new site + instant replies + a CRM is an easy sell.',
    offer: 'New website + lead automation',
    q: '("real estate" OR clinic OR dental OR restaurant OR salon OR law OR consulting OR coaching) AND (founder OR owner)',
    size: '~280K+',
    color: '#3b6fd8',
  },
  {
    id: 4,
    day: 'Thu',
    name: 'Hiring founders & recruiters',
    who: 'People hiring web, WordPress, full-stack or Next.js developers',
    why: 'Remote jobs and contracts. They are already looking, so you are a solution, not a pitch.',
    offer: 'Remote job / contract',
    q: '(hiring OR "we\'re hiring") AND ("web developer" OR "WordPress developer" OR "full stack" OR "Next.js" OR "software engineer")',
    size: '~2.5K+',
    color: '#8a4fd1',
  },
]

const WEST = ['United States', 'United Kingdom', 'Canada', 'Australia']
const GULF = ['UAE', 'Saudi Arabia', 'Kuwait', 'Qatar', 'Bahrain', 'Oman']
const FILTERS = ['Company size 1–10 and 11–50', 'Seniority: Owner/Partner or CXO', 'Posted on LinkedIn (active people only)', 'Weekly email alert ON']

/* weekday (0 = Sun) → which search */
const ROTATION: Record<number, number | null> = { 0: null, 1: 1, 2: 2, 3: 3, 4: 4, 5: 1, 6: null }

type Step = { key: string; title: string; how: string; target?: number }
const STEPS: Step[] = [
  { key: 'open', title: 'Open today’s saved search', how: 'Sales Navigator → Saved searches (top right of the search page). The card above shows which one.' },
  { key: 'save', title: 'Save 20 active people', how: 'Pick people with a recent post. Click Save on each, so they go into a lead list and you get alerts when they post.', target: 20 },
  { key: 'comment', title: 'Comment on 5 of their posts', how: 'Something useful, 2–3 lines. Never “Great post”. This makes them recognise your name before the request.', target: 5 },
  { key: 'connect', title: 'Send 20 connection requests', how: 'No note, or the short note below. Never pitch in the request. Keep the week under 100.', target: 20 },
  { key: 'reply', title: 'Message everyone who accepted', how: 'Use the matching “after they accept” message. Change the [ ] parts every time.' },
  { key: 'follow', title: 'One follow-up after 4 days', how: 'Only for people who never replied. One follow-up, then stop.' },
  { key: 'inmail', title: '2–3 InMails to hot leads', how: 'InMail credits are limited. Use them only on people who look like a perfect fit. Replies give the credit back.', target: 3 },
]

type Msg = { key: string; label: string; when: string; text: string }
const MSGS: Msg[] = [
  {
    key: 'note',
    label: 'Connection note',
    when: 'Optional, with the connection request. Max 200 characters.',
    text: 'Hi [Name], saw your post on [topic]. I build websites and automations for [agencies / online stores / clinics]. Would be good to connect.',
  },
  {
    key: 'agency',
    label: 'Agencies',
    when: 'After an agency owner accepts (search #1).',
    text: 'Thanks for connecting, [Name]. Quick one: do you ever get more WordPress or web dev work than your team can handle? I work white-label for agencies: your brand, my build, 6+ years and 2,000+ projects. Happy to share a few examples if useful.',
  },
  {
    key: 'store',
    label: 'Store owners',
    when: 'After a store owner accepts (search #2). Open their store first and find one real problem.',
    text: 'Thanks for connecting, [Name]. I had a quick look at [store]. [One real observation, e.g. mobile product page takes ~5s to load]. That usually costs sales. Want me to send a free 3-point speed and checkout audit?',
  },
  {
    key: 'local',
    label: 'Local business',
    when: 'After a clinic / real estate / salon owner accepts (search #3).',
    text: 'Thanks for connecting, [Name]. I help [clinics / agencies / firms] turn their website into a lead machine: fast site, instant reply to new enquiries, everything into a CRM. Would a free 10-minute audit of [website] be useful?',
  },
  {
    key: 'jobs',
    label: 'Jobs',
    when: 'To a founder or recruiter who is hiring (search #4).',
    text: "Hi [Name], saw you're hiring for [role]. I'm a full-stack developer (WordPress, Next.js, Node.js) with 6+ years and 2,000+ shipped projects, working remotely from Pakistan in US hours. Portfolio and CV: habiburrehman.cv. Open to a quick chat?",
  },
  {
    key: 'gulf',
    label: 'Gulf (desi manager)',
    when: 'Gulf lead whose name shows they are Pakistani or Indian. For Arab owners use the normal English messages.',
    text: 'Assalam o Alaikum [Name], thanks for connecting. I build fast websites and automations for businesses in [Dubai / Riyadh / Kuwait], with Arabic and English versions. Would a free 10-minute audit of [website] be useful?',
  },
  {
    key: 'follow',
    label: 'Follow-up (day 4)',
    when: 'Only once, 4 days after your message, if they did not reply.',
    text: 'Hi [Name], just bringing this back up in case it got buried. No pressure at all, happy to help whenever the timing is right.',
  },
]

const STATUSES = ['Saved', 'Requested', 'Connected', 'Messaged', 'Replied', 'Call', 'Won', 'Lost'] as const
type Status = (typeof STATUSES)[number]
type Lead = { id: string; name: string; search: number; date: string; status: Status; note: string }

/* ---------- helpers ---------- */

const todayKey = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function load<T>(k: string, fb: T): T {
  try {
    const v = localStorage.getItem(k)
    return v ? (JSON.parse(v) as T) : fb
  } catch {
    return fb
  }
}
function store(k: string, v: unknown) {
  try {
    localStorage.setItem(k, JSON.stringify(v))
  } catch {}
}

function CopyBtn({ text }: { text: string }) {
  const [ok, setOk] = useState(false)
  const copy = async () => {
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
    setOk(true)
    setTimeout(() => setOk(false), 1600)
  }
  return (
    <button type="button" className={`hb-copy${ok ? ' ok' : ''}`} onClick={copy}>
      {ok ? 'Copied' : 'Copy'}
    </button>
  )
}

/** Shows [placeholders] highlighted so it is obvious what to change. */
function Fill({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\])/g).map((p, i) =>
        p.startsWith('[') ? (
          <mark key={i} className="sp-fill">
            {p}
          </mark>
        ) : (
          <React.Fragment key={i}>{p}</React.Fragment>
        ),
      )}
    </>
  )
}

/* ---------- page ---------- */

export function SalesPlaybook() {
  const [ready, setReady] = useState(false)
  const [day, setDay] = useState<number>(1)
  const [left, setLeft] = useState<number | null>(null)
  const [counts, setCounts] = useState<Record<string, number>>({})
  const [week, setWeek] = useState(0)
  const [msg, setMsg] = useState('note')
  const [leads, setLeads] = useState<Lead[]>([])
  const [form, setForm] = useState({ name: '', search: 1, note: '' })

  const dk = `hur-sp-day-${todayKey()}`

  useEffect(() => {
    const now = new Date()
    setDay(now.getDay())
    setLeft(Math.max(0, Math.ceil((END.getTime() - now.getTime()) / 86400000)))
    setCounts(load(dk, {}))
    setLeads(load('hur-sp-leads', []))
    let w = 0
    for (let i = 0; i < 7; i++) {
      const d = new Date(now)
      d.setDate(d.getDate() - i)
      const k = `hur-sp-day-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
      w += load<Record<string, number>>(k, {}).connect || 0
    }
    setWeek(w)
    setReady(true)
  }, [dk])

  const setCount = (key: string, v: number) => {
    setCounts((c) => {
      const prev = c[key] || 0
      const n = { ...c, [key]: Math.max(0, v) }
      if (key === 'connect') setWeek((w) => Math.max(0, w + (n[key] - prev)))
      store(dk, n)
      return n
    })
  }

  const saveLeads = (n: Lead[]) => {
    setLeads(n)
    store('hur-sp-leads', n)
  }
  const addLead = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim()) return
    saveLeads([
      { id: String(Date.now()), name: form.name.trim(), search: form.search, date: todayKey(), status: 'Saved', note: form.note.trim() },
      ...leads,
    ])
    setForm({ name: '', search: form.search, note: '' })
  }
  const exportCsv = () => {
    const esc = (s: string) => `"${s.replace(/"/g, '""')}"`
    const rows = [['Name', 'Search', 'Date', 'Status', 'Note'], ...leads.map((l) => [l.name, `#${l.search}`, l.date, l.status, l.note])]
    const blob = new Blob([rows.map((r) => r.map(esc).join(',')).join('\n')], { type: 'text/csv' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `sales-nav-leads-${todayKey()}.csv`
    a.click()
  }

  const todaySearch = ROTATION[day]
  const isFriday = day === 5
  const doneSteps = STEPS.filter((s) => (s.target ? (counts[s.key] || 0) >= s.target : counts[s.key] === 1)).length
  const pipe = useMemo(() => {
    const c: Record<string, number> = {}
    leads.forEach((l) => (c[l.status] = (c[l.status] || 0) + 1))
    return c
  }, [leads])
  const active = MSGS.find((m) => m.key === msg) || MSGS[0]

  return (
    <div className="hb sp">
      <header className="hb-top">
        <div className="hb-wrap hb-topin">
          <div className="hb-brand">
            <span className="hb-mark">
              hur<i>.</i>
            </span>
            Sales Navigator Playbook
          </div>
          <nav className="hb-tabs" aria-label="Sections">
            <a href="#today">Today</a>
            <a href="#searches">Searches</a>
            <a href="#messages">Messages</a>
            <a href="#tracker">Tracker</a>
            <a href="#claude">With Claude</a>
            <a href="/content-hub" className="sp-out">
              Content Hub →
            </a>
          </nav>
        </div>
      </header>

      {/* hero + funnel */}
      <section className="hb-hero">
        <div className="hb-wrap">
          <p className="hb-k">1-month plan · LinkedIn Sales Navigator</p>
          <h1>From 600 requests to <span style={{ whiteSpace: 'nowrap' }}>3–5 paid</span> projects</h1>
          <p className="hb-lead">
            Sales Navigator is a LinkedIn search tool that finds the exact people who can hire you: agency owners, store owners, local businesses and
            founders who are hiring. Every day you pick 20 of them, get noticed, connect, and start a real conversation.
          </p>
          <div className="sp-funnel">
            {FUNNEL.map((f, i) => (
              <div key={f.t} style={{ width: `${100 - i * 17}%` }}>
                <b>{f.n}</b>
                <span>
                  {f.t}
                  <em>{f.s}</em>
                </span>
              </div>
            ))}
          </div>
          <div className="hb-stats">
            <div>
              <b>{left === null ? '…' : left}</b>
              <span>days left (ends ~15 Jan 2027)</span>
            </div>
            <div>
              <b>30–40 min</b>
              <span>a day is enough</span>
            </div>
            <div>
              <b>10</b>
              <span>countries targeted</span>
            </div>
          </div>
        </div>
      </section>

      <main className="hb-wrap">
        {/* how it works */}
        <section className="sp-sec">
          <h2>How it works, in 5 steps</h2>
          <ol className="sp-flow">
            {[
              ['Find', 'A saved search shows you the right people'],
              ['Warm up', 'Save them and comment on their posts'],
              ['Connect', 'Send a request, no sales pitch'],
              ['Talk', 'After they accept, send the matching message'],
              ['Close', 'They reply → send it to Claude → proposal and price'],
            ].map(([t, d], i) => (
              <li key={t}>
                <i>{i + 1}</i>
                <b>{t}</b>
                <span>{d}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* today */}
        <section className="sp-sec" id="today">
          <div className="sp-head">
            <h2>Today’s work</h2>
            <span className="sp-pill">
              {doneSteps}/{STEPS.length} done
            </span>
          </div>

          <div className="sp-today">
            <div className="sp-todaycard" style={{ ['--c' as string]: todaySearch ? SEARCHES[todaySearch - 1].color : '#56655c' }}>
              <p className="hb-k">{ready ? new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' }) : 'Today'}</p>
              {todaySearch ? (
                <>
                  <strong>
                    Search #{todaySearch}: {SEARCHES[todaySearch - 1].name}
                  </strong>
                  <span>{SEARCHES[todaySearch - 1].who}</span>
                </>
              ) : (
                <>
                  <strong>Weekend: no new requests</strong>
                  <span>Only reply to messages, do follow-ups and update the tracker.</span>
                </>
              )}
              {isFriday && <em className="sp-warn">Friday is the weekend in the Gulf. Message US / UK / Canada / Australia people only.</em>}
            </div>
            <div className="sp-times">
              <div>
                <b>11 AM – 3 PM</b>
                <span>Gulf leads (their morning)</span>
              </div>
              <div>
                <b>6 – 7 PM</b>
                <span>US / UK / Canada (their morning)</span>
              </div>
              <p>Pakistan time</p>
            </div>
          </div>

          <div className={`sp-week${week > 100 ? ' over' : ''}`}>
            <div>
              <b>{week}</b> / 100 connection requests in the last 7 days
            </div>
            <div className="hb-bar">
              <i style={{ width: `${Math.min(100, week)}%` }} />
            </div>
            <span>{week > 100 ? 'Over the safe limit. Stop sending requests until next week, or LinkedIn may restrict the account.' : 'Stay under 100 a week so LinkedIn never restricts the account.'}</span>
          </div>

          <ol className="sp-steps">
            {STEPS.map((s, i) => {
              const v = counts[s.key] || 0
              const done = s.target ? v >= s.target : v === 1
              return (
                <li key={s.key} className={done ? 'done' : ''}>
                  <i>{done ? '✓' : i + 1}</i>
                  <div>
                    <b>{s.title}</b>
                    <span>{s.how}</span>
                  </div>
                  {s.target ? (
                    <div className="sp-count">
                      <button type="button" aria-label={`Minus one ${s.title}`} onClick={() => setCount(s.key, v - 1)}>
                        −
                      </button>
                      <output>
                        {v}/{s.target}
                      </output>
                      <button type="button" aria-label={`Plus one ${s.title}`} onClick={() => setCount(s.key, v + 1)}>
                        +
                      </button>
                    </div>
                  ) : (
                    <label className="hb-check">
                      <input type="checkbox" checked={v === 1} onChange={(e) => setCount(s.key, e.target.checked ? 1 : 0)} />
                      Done
                    </label>
                  )}
                </li>
              )
            })}
          </ol>
          <p className="sp-small">Counts are saved on this device and reset every day.</p>
        </section>

        {/* searches */}
        <section className="sp-sec" id="searches">
          <h2>Your 4 saved searches</h2>
          <p className="sp-sub">Already set up. Open them from Sales Navigator → Saved searches. Every week LinkedIn emails you the new people who match.</p>
          <div className="sp-grid sp-g4">
            {SEARCHES.map((s) => (
              <article key={s.id} className={`sp-search${todaySearch === s.id ? ' today' : ''}`} style={{ ['--c' as string]: s.color }}>
                <div className="sp-stop">
                  <span className="sp-num">#{s.id}</span>
                  <span className="sp-day">{todaySearch === s.id ? 'Today' : s.day}</span>
                </div>
                <h3>{s.name}</h3>
                <p className="sp-who">{s.who}</p>
                <dl>
                  <div>
                    <dt>Why they buy</dt>
                    <dd>{s.why}</dd>
                  </div>
                  <div>
                    <dt>What you offer</dt>
                    <dd>{s.offer}</dd>
                  </div>
                  <div>
                    <dt>People found</dt>
                    <dd>{s.size}</dd>
                  </div>
                </dl>
                <details>
                  <summary>Keywords used</summary>
                  <code>{s.q}</code>
                </details>
              </article>
            ))}
          </div>

          <div className="sp-filters">
            <div>
              <h3>Countries</h3>
              <p className="sp-lbl">West</p>
              <div className="sp-chips">
                {WEST.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
              <p className="sp-lbl">Gulf (strong currency)</p>
              <div className="sp-chips gulf">
                {GULF.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
            </div>
            <div>
              <h3>Filters on all 4</h3>
              <ul className="sp-ticks">
                {FILTERS.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* messages */}
        <section className="sp-sec" id="messages">
          <h2>Messages to copy</h2>
          <p className="sp-sub">
            Copy, then change the <mark className="sp-fill">[orange parts]</mark> for every person. A message that looks copy-pasted gets no reply.
          </p>
          <div className="hb-filter sp-msgtabs" role="tablist">
            {MSGS.map((m) => (
              <button key={m.key} type="button" role="tab" aria-selected={m.key === msg} className={m.key === msg ? 'on' : ''} onClick={() => setMsg(m.key)}>
                {m.label}
              </button>
            ))}
          </div>
          <div className="sp-msg">
            <p className="hb-note">
              <b>When:</b> {active.when}
            </p>
            <div className="hb-block sm">
              <div className="hb-bh">
                <b>
                  {active.label} · {active.text.length} characters
                </b>
                <CopyBtn text={active.text} />
              </div>
              <pre>
                <Fill text={active.text} />
              </pre>
            </div>
          </div>
        </section>

        {/* gulf + rules */}
        <section className="sp-sec sp-two">
          <div className="sp-box gulf">
            <h2>Gulf leads</h2>
            <ul>
              <li>
                <b>Time:</b> 11 AM – 3 PM Pakistan time. Their weekend is Friday + Saturday, so no Friday messages.
              </li>
              <li>
                <b>Desi manager:</b> start with “Assalam o Alaikum”. Trust builds fast.
              </li>
              <li>
                <b>Arab owner:</b> formal English only.
              </li>
              <li>
                <b>Extra money:</b> offer an Arabic (right-to-left) version as a paid add-on.
              </li>
              <li>
                <b>After they reply:</b> move to WhatsApp, that is how they work.
              </li>
              <li>
                <b>Price:</b> in USD or AED / SAR / KWD. Never in PKR.
              </li>
            </ul>
          </div>
          <div className="sp-box">
            <h2>Rules</h2>
            <ul className="sp-dos">
              <li className="no">Never pitch in the connection request. Give value first.</li>
              <li className="no">No “Great post” comments. Say something real.</li>
              <li className="no">No more than 100 requests a week.</li>
              <li className="yes">One follow-up after 4 days, then stop.</li>
              <li className="yes">Log every conversation in the tracker below.</li>
              <li className="yes">Someone interested? Send their message to Claude for the proposal and price.</li>
            </ul>
          </div>
        </section>

        {/* tracker */}
        <section className="sp-sec" id="tracker">
          <div className="sp-head">
            <h2>Lead tracker</h2>
            {leads.length > 0 && (
              <button type="button" className="hb-copy" onClick={exportCsv}>
                Download CSV
              </button>
            )}
          </div>
          <p className="sp-sub">Add the people you talk to and move them along. Saved only in this browser. Download the CSV every week as a backup.</p>
          <div className="sp-pipe">
            {STATUSES.map((s) => (
              <div key={s} className={s === 'Won' ? 'won' : s === 'Lost' ? 'lost' : ''}>
                <b>{pipe[s] || 0}</b>
                <span>{s}</span>
              </div>
            ))}
          </div>
          <form className="sp-form" onSubmit={addLead}>
            <input placeholder="Name and company" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} aria-label="Name and company" />
            <select value={form.search} onChange={(e) => setForm({ ...form, search: Number(e.target.value) })} aria-label="Which search">
              {SEARCHES.map((s) => (
                <option key={s.id} value={s.id}>
                  #{s.id} {s.name}
                </option>
              ))}
            </select>
            <input placeholder="Note (optional)" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} aria-label="Note" />
            <button type="submit" className="sp-add">
              Add lead
            </button>
          </form>
          {leads.length === 0 ? (
            <p className="sp-empty">No leads yet. Add the first person you save today.</p>
          ) : (
            <div className="sp-leads">
              {leads.map((l) => (
                <div key={l.id} className="sp-lead">
                  <div>
                    <b>{l.name}</b>
                    <span>
                      #{l.search} {SEARCHES[l.search - 1]?.name} · {l.date}
                      {l.note ? ` · ${l.note}` : ''}
                    </span>
                  </div>
                  <select
                    value={l.status}
                    aria-label={`Status of ${l.name}`}
                    onChange={(e) => saveLeads(leads.map((x) => (x.id === l.id ? { ...x, status: e.target.value as Status } : x)))}
                  >
                    {STATUSES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                  <button
                    type="button"
                    className="sp-del"
                    aria-label={`Remove ${l.name}`}
                    onClick={() => confirm(`Remove ${l.name}?`) && saveLeads(leads.filter((x) => x.id !== l.id))}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* with claude */}
        <section className="sp-sec" id="claude">
          <h2>If you want Claude to do it</h2>
          <p className="sp-sub">Just say one of these in the chat. Claude works in your Chrome, but asks you before anything is sent.</p>
          <div className="sp-grid sp-ask">
            {[
              ['“Aaj ka Sales Nav routine karo”', 'Claude opens today’s search, picks 20 active people, saves them, and writes the comments and notes. You check the list, then it sends.'],
              ['“Is ka reply aya hai” + paste', 'Claude reads the reply and writes your answer, or a full proposal with scope, price and timeline.'],
              ['“Gulf leads dhoondo”', 'Claude filters a search to the Gulf only and lists the best 10 people with a reason for each.'],
              ['“Tracker dekho” + CSV', 'Claude tells you which search brings the most replies, so you spend more time on it.'],
            ].map(([q, a]) => (
              <div key={q} className="sp-askcard">
                <b>{q}</b>
                <span>{a}</span>
              </div>
            ))}
          </div>
          <p className="hb-note">LinkedIn does not allow bots. Even with Claude, the pace stays slow and human: 20 a day, under 100 a week.</p>
        </section>

        {/* extras */}
        <section className="sp-sec">
          <h2>Also use</h2>
          <div className="sp-grid">
            <div className="sp-askcard">
              <b>Who viewed your profile</b>
              <span>Premium shows the full 90-day list. Message relevant viewers within 24 hours, they already know you.</span>
            </div>
            <div className="sp-askcard">
              <b>Lead alerts</b>
              <span>On the Sales Navigator home page. When a saved lead posts or changes job, comment or congratulate them.</span>
            </div>
            <div className="sp-askcard">
              <b>Account search</b>
              <span>Filter companies by “Hiring on LinkedIn” and headcount growth. Fast-growing companies need web work.</span>
            </div>
          </div>
        </section>

        <p className="hb-end">Private page · habiburrehman.tech · not indexed</p>
      </main>
    </div>
  )
}
