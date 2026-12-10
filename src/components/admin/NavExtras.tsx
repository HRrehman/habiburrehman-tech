'use client'

import { useNav } from '@payloadcms/ui'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

const I = {
  overview: (
    <>
      <rect x="3" y="3" width="7" height="9" rx="2" />
      <rect x="14" y="3" width="7" height="5" rx="2" />
      <rect x="14" y="12" width="7" height="9" rx="2" />
      <rect x="3" y="16" width="7" height="5" rx="2" />
    </>
  ),
  dash: <path d="M4 13h6V4H4Zm10 7h6v-9h-6ZM4 20h6v-4H4Zm10-11h6V4h-6Z" />,
  site: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
}
const Svg = ({ k, size = 18 }: { k: keyof typeof I; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {I[k]}
  </svg>
)

/** Top of the sidebar: logo, space switch and the Overview link (tracker style). */
export function NavBrand() {
  const path = usePathname()
  const { setNavOpen } = useNav()
  // Like hur. HQ: the sidebar stays open on laptops and desktops (Payload closes it below 1440px).
  useEffect(() => {
    if (window.innerWidth >= 1024) {
      const t = setTimeout(() => setNavOpen(true), 50)
      return () => clearTimeout(t)
    }
  }, [setNavOpen])
  const onOverview = path === '/admin' || path === '/admin/'
  return (
    <div className="hur-navbrand">
      <a href="/admin" className="hur-navbrand-logo">
        hur<span>.</span>
        <small>HQ</small>
      </a>
      <span className="hur-navbrand-sub">Habib ur Rehman · Website</span>
      <div className="hur-switch">
        <a href="/admin" className="on">
          <Svg k="dash" size={14} /> Dashboard
        </a>
        <a href="/" target="_blank" rel="noopener noreferrer">
          <Svg k="site" size={14} /> Website
        </a>
      </div>
      <a href="/admin" className={`hur-navlink${onOverview ? ' active' : ''}`}>
        <Svg k="overview" />
        Overview
      </a>
    </div>
  )
}

const ADD = [
  ['Blog post', '/admin/collections/posts/create'],
  ['Portfolio project', '/admin/collections/projects/create'],
  ['Testimonial / video review', '/admin/collections/testimonials/create'],
  ['Service', '/admin/collections/services/create'],
  ['Tool', '/admin/collections/tools/create'],
  ['Upload media', '/admin/collections/media/create'],
] as const

/** App header (right): date, view site, "Add new" menu. */
export function HeaderActions() {
  const [open, setOpen] = useState(false)
  const [date, setDate] = useState('')
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    setDate(new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }))
    const h = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false)
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])
  return (
    <div className="hur-actions" ref={ref}>
      <span className="hur-date">{date}</span>
      <a className="hur-iconbtn" href="/" target="_blank" rel="noopener noreferrer" title="View website">
        <Svg k="site" size={17} />
      </a>
      <button type="button" className="hur-addnew" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        <Svg k="plus" size={16} /> Add new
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
    </div>
  )
}
