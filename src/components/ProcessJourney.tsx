'use client'

import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icon'

type Step = { title: string; text: string }

/** Extra detail per step (by position). CMS controls titles and descriptions. */
const EXTRA = [
  {
    when: 'Day 1',
    icon: 'user',
    gets: ['30-minute discovery call', 'Clear goals & success metrics', 'Fixed quote and timeline'],
  },
  {
    when: 'Days 2–5',
    icon: 'design',
    gets: ['Sitemap & user journey', 'Wireframes and UI screens', 'Your feedback, before any code'],
  },
  {
    when: 'Week 1–3',
    icon: 'code',
    gets: ['Clean, fast development', 'Live preview link', 'Progress updates every few days'],
  },
  {
    when: 'Launch day',
    icon: 'speed',
    gets: ['Tested on every device', 'SEO & speed checks', 'Smooth go-live, zero downtime'],
  },
  {
    when: 'After launch',
    icon: 'heart',
    gets: [
      'Training video for your team',
      '30 days of free support',
      'Care plans, automations & upgrades',
    ],
  },
]
const DURATION = 5200

export function ProcessJourney({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  // Only auto-play while the section is on screen.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (paused || !visible || steps.length < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => setActive((a) => (a + 1) % steps.length), DURATION)
    return () => clearTimeout(t)
  }, [active, paused, visible, steps.length])

  const cur = steps[active]
  const extra = EXTRA[active] ?? EXTRA[EXTRA.length - 1]

  return (
    <div data-reveal>
      <div
        ref={ref}
        className={`journey${paused || !visible ? ' is-paused' : ''}`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <ol className="journey-steps" role="tablist" aria-label="How I work, step by step">
          {steps.map((s, i) => (
            <li key={i}>
              <button
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-controls="journey-panel"
                className={`journey-step${i === active ? ' on' : ''}${i < active ? ' done' : ''}`}
                onClick={() => setActive(i)}
                onFocus={() => setPaused(true)}
              >
                <span className="journey-n">{String(i + 1).padStart(2, '0')}</span>
                <span className="journey-t">
                  <b>{s.title}</b>
                  <small>{(EXTRA[i] ?? EXTRA[EXTRA.length - 1]).when}</small>
                </span>
                <span className="journey-bar" aria-hidden="true">
                  <i key={`${i}-${active}`} style={{ animationDuration: `${DURATION}ms` }} />
                </span>
              </button>
            </li>
          ))}
        </ol>

        <div className="journey-panel" id="journey-panel" role="tabpanel" key={active}>
          <span className="journey-big" aria-hidden="true">
            {String(active + 1).padStart(2, '0')}
          </span>
          <div className="journey-head">
            <span className="journey-ic">
              <Icon name={extra.icon} />
            </span>
            <span className="journey-when">{extra.when}</span>
          </div>
          <h3>
            {cur?.title}
            <span className="hl">.</span>
          </h3>
          <p>{cur?.text}</p>
          <span className="journey-gets-label">What you get</span>
          <ul className="journey-gets">
            {extra.gets.map((g) => (
              <li key={g}>
                <Icon name="check" />
                {g}
              </li>
            ))}
          </ul>
          <div className="journey-dots" aria-hidden="true">
            {steps.map((_, i) => (
              <i key={i} className={i === active ? 'on' : ''} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
