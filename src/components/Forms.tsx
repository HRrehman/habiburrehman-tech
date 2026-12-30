'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useActionState, useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { confirmSubscription, formToken, sendMessage, subscribe, type FormState } from '@/app/(frontend)/actions'
import { Icon } from './Icon'

const Honeypot = () => (
  <input type="text" name="company" tabIndex={-1} autoComplete="off" className="sr-only" aria-hidden="true" />
)

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

/**
 * Every submission carries a token the server gave this page a moment earlier (see lib/formGuard).
 * It is fetched when the visitor first touches the form. The server refuses tokens younger than
 * 2 seconds, so a very quick autofill + click waits here instead of seeing an error.
 */
function useGuarded(action: (prev: FormState, data: FormData) => Promise<FormState>) {
  const token = useRef<{ value: Promise<string>; at: number } | null>(null)
  const prepare = useCallback(() => {
    if (token.current && Date.now() - token.current.at < 60 * 60_000) return token.current
    const next = { value: formToken(), at: Date.now() }
    next.value.catch(() => {
      if (token.current === next) token.current = null
    })
    token.current = next
    return next
  }, [])
  const guarded = useCallback(
    async (prev: FormState, data: FormData): Promise<FormState> => {
      try {
        const t = prepare()
        data.set('ft', await t.value)
        await wait(Math.max(0, t.at + 3_000 - Date.now()))
        return await action(prev, data)
      } catch {
        return { ok: false, message: 'That didn’t go through. Please reload the page and try again.' }
      }
    },
    [action, prepare],
  )
  return { guarded, prepare }
}

export function SubscribeForm({
  source,
  button = 'Grow With Me',
  light = false,
  left = false,
}: {
  source: 'hero' | 'newsletter' | 'toolkit'
  button?: string
  light?: boolean
  left?: boolean
}) {
  const { guarded, prepare } = useGuarded(subscribe)
  const [state, action, pending] = useActionState<FormState, FormData>(guarded, null)

  // Toolkit sign-ups unlock the resources on this device straight away.
  useEffect(() => {
    if (source === 'toolkit' && state?.ok) {
      try {
        localStorage.setItem('hur_toolkit', '1')
      } catch {}
      window.dispatchEvent(new Event('hur:toolkit-unlocked'))
    }
  }, [source, state])

  // Every successful sign-up opens a confirmation popup (the action returns a fresh object each time).
  const [shown, setShown] = useState<FormState>(null)
  const close = useCallback(() => setShown(null), [])
  useEffect(() => {
    if (state?.ok) setShown(state)
  }, [state])

  return (
    <div>
      {shown && <SuccessModal source={source} email={shown.email} onClose={close} />}
      <form action={action} onFocus={prepare} className={`subscribe${light ? ' light' : ''}${left ? ' left' : ''}`}>
        <label htmlFor={`email-${source}`} className="sr-only">
          Email address
        </label>
        <input
          id={`email-${source}`}
          type="email"
          name="email"
          required
          placeholder="Enter your email address"
          autoComplete="email"
        />
        <input type="hidden" name="source" value={source} />
        <Honeypot />
        <button className="btn" disabled={pending}>
          {pending ? 'Sending…' : button}
        </button>
      </form>
      <p className={`form-note${left ? ' left' : ''} ${state ? (state.ok ? 'ok' : 'err') : ''}`} role="status">
        {state?.ok ? (
          <>
            <Icon name="check" width={15} height={15} /> {source === 'toolkit' ? 'Unlocked. Check your inbox to confirm.' : 'Check your inbox to confirm.'}
          </>
        ) : (
          state?.message
        )}
      </p>
    </div>
  )
}

function SuccessModal({ source, email, onClose }: { source: string; email?: string; onClose: () => void }) {
  const pathname = usePathname()
  const primary = useRef<HTMLAnchorElement>(null)
  const [mounted, setMounted] = useState(false)
  const onToolkitPage = pathname?.startsWith('/toolkit')
  const toolkit = source === 'toolkit'

  useEffect(() => {
    setMounted(true)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => primary.current?.focus(), 50)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
      clearTimeout(t)
    }
  }, [onClose])

  if (!mounted) return null

  const goResources = (e: React.MouseEvent) => {
    if (!onToolkitPage) return
    e.preventDefault()
    onClose()
    document.querySelector('.kit-grid')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  // Portal to <body>: reveal ancestors use transforms, which would break position: fixed.
  return createPortal(
    <div className="ok-modal" role="dialog" aria-modal="true" aria-labelledby="ok-title" onClick={onClose}>
      <div className="ok-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="ok-x" aria-label="Close" onClick={onClose}>
          ×
        </button>
        <div className="ok-badge" aria-hidden="true">
          <span className="ok-ring" />
          <svg viewBox="0 0 52 52">
            <circle cx="26" cy="26" r="24" />
            <path d="M15 27l7 7 15-16" />
          </svg>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <i key={i} style={{ '--a': `${i * 60}deg` } as React.CSSProperties} />
          ))}
        </div>
        <span className="eyebrow">{toolkit ? 'Toolkit unlocked' : 'One more step'}</span>
        <h3 id="ok-title">{toolkit ? 'Everything is open.' : 'Check your inbox.'}</h3>
        <p>
          {toolkit
            ? 'All 4 resources are unlocked on this device. To get the links by email too, confirm with the button I sent to '
            : 'You’re almost in. Click the confirm button in the email I just sent to '}
          <b>{email || 'your inbox'}</b>.
        </p>
        {toolkit && (
          <ul className="ok-list">
            <li>
              <Icon name="check" /> Website launch checklist
            </li>
            <li>
              <Icon name="check" /> Speed diagnosis worksheet
            </li>
            <li>
              <Icon name="check" /> Client onboarding kit &amp; AI prompts
            </li>
          </ul>
        )}
        <div className="ok-actions">
          <Link ref={primary} href="/toolkit#resources" className="btn" onClick={toolkit ? goResources : onClose}>
            {toolkit ? (onToolkitPage ? 'Browse the resources' : 'Open the toolkit') : 'Explore the free toolkit'} <Icon name="arrow" />
          </Link>
          <button type="button" className="ok-later" onClick={onClose}>
            {toolkit ? 'Maybe later' : 'Close'}
          </button>
        </div>
        <small>Can’t find the email? Check Promotions or Spam.</small>
      </div>
    </div>,
    document.body,
  )
}

export function ConfirmForm({ token }: { token: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(confirmSubscription, null)
  const text = { margin: '16px auto 34px', maxWidth: 480, color: 'var(--muted-dark)' }
  const title = { fontSize: 'clamp(30px, 4vw, 48px)' }

  if (state?.ok)
    return (
      <div role="status">
        <h1 style={title}>You’re in.</h1>
        <p style={text}>Your email is confirmed. A welcome email is on its way.</p>
        <Link href="/toolkit?unlocked=1#resources" className="btn">
          Open the free toolkit <Icon name="arrow" />
        </Link>
      </div>
    )

  return (
    <form action={action}>
      <h1 style={title}>Confirm your email.</h1>
      <p style={text}>One click and you’re on the list for Dil Ki Baat: practical tips on websites, web apps and AI.</p>
      <input type="hidden" name="t" value={token} />
      <button className="btn" disabled={pending}>
        {pending ? 'Confirming…' : 'Yes, add me'} <Icon name="arrow" />
      </button>
      {state && !state.ok && (
        <p className="form-note err" role="alert">
          {state.message}
        </p>
      )}
    </form>
  )
}

export function ContactForm({
  services,
  defaultType = 'project',
}: {
  services: string[]
  defaultType?: string
}) {
  const { guarded, prepare } = useGuarded(sendMessage)
  const [state, action, pending] = useActionState<FormState, FormData>(guarded, null)

  if (state?.ok) {
    return (
      <div className="form-card" role="status">
        <Icon name="heart" width={40} height={40} style={{ color: 'var(--orange)' }} />
        <h3 style={{ marginTop: 18 }}>Message received.</h3>
        <p style={{ marginTop: 10, color: 'var(--muted-dark)' }}>{state.message}</p>
      </div>
    )
  }

  return (
    <form action={action} onFocus={prepare} className="form-card">
      <h3>Tell me about your project</h3>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="c-name">Your name</label>
          <input id="c-name" name="name" required autoComplete="name" placeholder="Jane Doe" />
        </div>
        <div className="field">
          <label htmlFor="c-email">Email</label>
          <input id="c-email" name="email" type="email" required autoComplete="email" placeholder="jane@company.com" />
        </div>
        <div className="field">
          <label htmlFor="c-type">I’m interested in</label>
          <select id="c-type" name="type" defaultValue={defaultType}>
            <option value="project">A new website / project</option>
            <option value="mentorship">A mentorship call</option>
            <option value="other">Something else</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="c-budget">Budget</label>
          <select id="c-budget" name="budget" defaultValue="">
            <option value="">Select a range</option>
            <option>Under $300</option>
            <option>$300 – $1,000</option>
            <option>$1,000 – $3,000</option>
            <option>$3,000+</option>
          </select>
        </div>
        <div className="field full">
          <label htmlFor="c-service">Service</label>
          <select id="c-service" name="service" defaultValue="">
            <option value="">Not sure yet</option>
            {services.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="field full">
          <label htmlFor="c-message">Project details</label>
          <textarea
            id="c-message"
            name="message"
            required
            placeholder="What are you building, and what should the website achieve?"
          />
        </div>
      </div>
      <Honeypot />
      <button className="btn" disabled={pending}>
        {pending ? 'Sending…' : 'Send Message'} <Icon name="arrow" />
      </button>
      {state && !state.ok && (
        <p className="form-note err left" role="alert">
          {state.message}
        </p>
      )}
    </form>
  )
}
