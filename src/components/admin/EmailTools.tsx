'use client'

import { FieldLabel, useField, useFormModified } from '@payloadcms/ui'
import type { TextFieldClientComponent, UIFieldClientComponent } from 'payload'
import { useState } from 'react'

/** Masked SMTP password input with a show/hide toggle. */
export const PasswordField: TextFieldClientComponent = ({ field, path }) => {
  const { value, setValue } = useField<string>({ path: path || field.name })
  const [show, setShow] = useState(false)
  return (
    <div className="field-type text" style={{ flex: 1 }}>
      <FieldLabel label={field.label || 'Password'} path={path} />
      <div style={{ display: 'flex', gap: 8 }}>
        <input
          type={show ? 'text' : 'password'}
          value={value || ''}
          onChange={(e) => setValue(e.target.value)}
          autoComplete="new-password"
          style={{ flex: 1 }}
        />
        <button type="button" className="btn btn--style-secondary btn--size-small" onClick={() => setShow(!show)} style={{ margin: 0 }}>
          {show ? 'Hide' : 'Show'}
        </button>
      </div>
    </div>
  )
}

/** Sends a test email with the saved settings, so SMTP problems show up immediately. */
export const SendTestEmail: UIFieldClientComponent = () => {
  const modified = useFormModified()
  const [state, setState] = useState<{ busy?: boolean; ok?: boolean; msg?: string }>({})

  const run = async () => {
    setState({ busy: true })
    try {
      const res = await fetch('/api/email/test', { method: 'POST', credentials: 'include' })
      const data = await res.json()
      setState({ ok: res.ok, msg: data.message })
    } catch {
      setState({ ok: false, msg: 'Could not reach the server.' })
    }
  }

  return (
    <div style={{ marginTop: 28, padding: 22, borderRadius: 16, background: 'var(--theme-elevation-50)', border: '1px solid var(--theme-elevation-150)' }}>
      <strong style={{ fontSize: 15 }}>Test your email setup</strong>
      <p style={{ margin: '6px 0 14px', fontSize: 13.5, opacity: 0.75 }}>
        Sends a sample “New enquiry” email to every address above, using the saved SMTP settings.
        {modified ? ' Save your changes first.' : ''}
      </p>
      <button type="button" className="btn btn--style-primary btn--size-medium" style={{ margin: 0 }} disabled={state.busy || modified} onClick={run}>
        {state.busy ? 'Sending…' : 'Send test email'}
      </button>
      {state.msg && (
        <p style={{ margin: '12px 0 0', fontSize: 14, fontWeight: 600, color: state.ok ? '#3d7a52' : '#c2410c' }}>{state.msg}</p>
      )}
    </div>
  )
}
