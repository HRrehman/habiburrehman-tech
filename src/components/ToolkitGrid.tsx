'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Icon } from './Icon'

type Card = { slug: string; title: string; short: string; icon: string; format: string; tone: string }

/** Resource cards: locked until the visitor signs up (or arrives from the toolkit email). */
export function ToolkitGrid({ items }: { items: Card[] }) {
  const [unlocked, setUnlocked] = useState(false)

  useEffect(() => {
    const check = () => {
      try {
        if (new URLSearchParams(location.search).get('unlocked') === '1') localStorage.setItem('hur_toolkit', '1')
        setUnlocked(localStorage.getItem('hur_toolkit') === '1')
      } catch {
        setUnlocked(false)
      }
    }
    check()
    window.addEventListener('hur:toolkit-unlocked', check)
    return () => window.removeEventListener('hur:toolkit-unlocked', check)
  }, [])

  return (
    <div className={`kit-grid${unlocked ? ' is-unlocked' : ''}`}>
      {items.map((r, i) => {
        const inner = (
          <>
            <div className="kit-top">
              <span className={`kit-ic ${r.tone}`}>
                <Icon name={r.icon} />
              </span>
              <span className="kit-format">{r.format}</span>
            </div>
            <h3>{r.title}</h3>
            <p>{r.short}</p>
            <span className="kit-cta">
              {unlocked ? (
                <>
                  Open resource <Icon name="arrow" />
                </>
              ) : (
                <>
                  <Icon name="shield" /> Unlock free with your email
                </>
              )}
            </span>
          </>
        )
        return unlocked ? (
          <Link key={r.slug} href={`/toolkit/${r.slug}`} className="kit-card" data-reveal style={{ '--d': `${i * 0.06}s` } as React.CSSProperties}>
            {inner}
          </Link>
        ) : (
          <a key={r.slug} href="#unlock" className="kit-card locked" data-reveal style={{ '--d': `${i * 0.06}s` } as React.CSSProperties}>
            {inner}
          </a>
        )
      })}
    </div>
  )
}

export function PrintButton() {
  return (
    <button type="button" className="btn" onClick={() => window.print()}>
      Save as PDF <Icon name="arrow" />
    </button>
  )
}
