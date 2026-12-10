'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

const WA =
  'M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.91-7.01Zm-7.01 15.24h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.22-8.23 8.22Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48a.92.92 0 0 0-.67.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.02 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z'

const MESSAGES = [
  'Hi there 👋 Have a project in mind? Let’s talk on WhatsApp.',
  'Need a quick quote? I usually reply within minutes.',
  'Website slow or broken? Send me the link, I’ll take a look.',
  'Thinking about a web app or an automation? Ask me anything.',
]
const FIRST_DELAY = 6000
const REPEAT_EVERY = 45000
const SHOW_FOR = 12000
const MAX_SHOWS = 4

/**
 * Floating WhatsApp button that keeps gently reminding: pulsing rings, a wiggle, an unread badge,
 * and a chat-style bubble with rotating messages (first after 6s, then every 45s and at half-page
 * scroll, at most 4 times per visit). Closing the bubble stops the reminders for the visit.
 */
export function WhatsAppButton({ number, photo }: { number?: string | null; photo?: string }) {
  const digits = (number || '').replace(/\D/g, '')
  const [open, setOpen] = useState(false)
  const [msg, setMsg] = useState(0)
  const [badge, setBadge] = useState(false)
  const shows = useRef(0)
  const stopped = useRef(false)
  const hideTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

  const show = useCallback(() => {
    if (stopped.current || shows.current >= MAX_SHOWS) return
    setMsg(shows.current % MESSAGES.length)
    shows.current += 1
    setOpen(true)
    setBadge(true)
    clearTimeout(hideTimer.current)
    hideTimer.current = setTimeout(() => setOpen(false), SHOW_FOR)
  }, [])

  useEffect(() => {
    if (!digits) return
    try {
      if (sessionStorage.getItem('hur-wa') === 'off') stopped.current = true
    } catch {}
    const first = setTimeout(show, FIRST_DELAY)
    const loop = setInterval(show, REPEAT_EVERY)
    let scrolled = false
    const onScroll = () => {
      if (scrolled) return
      const p = window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      if (p > 0.5) {
        scrolled = true
        show()
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      clearTimeout(first)
      clearInterval(loop)
      clearTimeout(hideTimer.current)
      window.removeEventListener('scroll', onScroll)
    }
  }, [digits, show])

  if (!digits) return null

  const stop = () => {
    stopped.current = true
    setOpen(false)
    setBadge(false)
    try {
      sessionStorage.setItem('hur-wa', 'off')
    } catch {}
  }
  const href = `https://wa.me/${digits}?text=${encodeURIComponent(
    'Hi Habib! I found you on habiburrehman.tech and I’d like to talk about a project.',
  )}`

  return (
    <div className="wa-float">
      {open && (
        <div className="wa-bubble" role="status" key={msg}>
          <button type="button" className="wa-bubble-x" onClick={stop} aria-label="Close and stop reminders">
            ×
          </button>
          <div className="wa-bubble-head">
            <span className="wa-av">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {photo ? <img src={photo} alt="" /> : 'H'}
              <i aria-hidden="true" />
            </span>
            <span>
              <strong>Habib ur Rehman</strong>
              <small>Online · replies fast</small>
            </span>
          </div>
          <p className="wa-msg">
            <span className="wa-typing" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="wa-text">{MESSAGES[msg]}</span>
          </p>
          <a className="wa-cta" href={href} target="_blank" rel="noopener noreferrer" onClick={stop}>
            Start chat
          </a>
        </div>
      )}
      <a
        className={`wa-btn${open ? ' is-open' : ''}`}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Habib on WhatsApp"
        onClick={stop}
      >
        <span className="wa-ring" aria-hidden="true" />
        <span className="wa-ring two" aria-hidden="true" />
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={WA} fill="currentColor" />
        </svg>
        <span className="wa-label">Chat on WhatsApp</span>
        {badge && !open && <span className="wa-badge">1</span>}
      </a>
    </div>
  )
}
