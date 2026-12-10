'use client'

import { useActionState, useEffect } from 'react'
import { sendMessage, subscribe, type FormState } from '@/app/(frontend)/actions'
import { Icon } from './Icon'

const Honeypot = () => (
  <input type="text" name="company" tabIndex={-1} autoComplete="off" className="sr-only" aria-hidden="true" />
)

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
  const [state, action, pending] = useActionState<FormState, FormData>(subscribe, null)

  // Toolkit sign-ups unlock the resources on this device straight away.
  useEffect(() => {
    if (source === 'toolkit' && state?.ok) {
      try {
        localStorage.setItem('hur_toolkit', '1')
      } catch {}
      window.dispatchEvent(new Event('hur:toolkit-unlocked'))
    }
  }, [source, state])

  return (
    <div>
      <form action={action} className={`subscribe${light ? ' light' : ''}${left ? ' left' : ''}`}>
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
        {state?.message}
      </p>
    </div>
  )
}

export function ContactForm({
  services,
  defaultType = 'project',
}: {
  services: string[]
  defaultType?: string
}) {
  const [state, action, pending] = useActionState<FormState, FormData>(sendMessage, null)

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
    <form action={action} className="form-card">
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
