'use server'

import config from '@payload-config'
import { getPayload } from 'payload'
import { notifyMessage, notifySubscriber, sendConfirmation, sendWelcome } from '@/lib/email'
import { allow, checkForm, seal, unseal } from '@/lib/formGuard'

export type FormState = { ok: boolean; message: string; email?: string } | null

const EMAIL = /^[^\s@<>"',;:\\]+@[^\s@<>"',;:\\]+\.[^\s@<>"',;:\\]{2,}$/
const SOURCES = ['hero', 'newsletter', 'toolkit'] as const
type Source = (typeof SOURCES)[number]

const CONFIRM_DAYS = 7
const validEmail = (e: string) => e.length <= 254 && EMAIL.test(e)

/** The browser asks for this when someone starts using a form. See lib/formGuard. */
export async function formToken() {
  return seal('form', {})
}

/** Step 1: nothing is saved yet. The visitor gets one email with a confirm link. */
export async function subscribe(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get('email') ?? '').trim().toLowerCase()
  const wanted = String(formData.get('source') ?? '') as Source
  const source: Source = SOURCES.includes(wanted) ? wanted : 'newsletter'
  if (String(formData.get('company') ?? '')) return { ok: true, message: 'Thanks!' } // honeypot
  if (!validEmail(email)) return { ok: false, message: 'Please enter a valid email address.' }

  const blocked = await checkForm('subscribe', formData)
  if (blocked) return { ok: false, message: blocked }

  // Same answer whether or not the address is already on the list.
  const done: FormState = { ok: true, email, message: 'Check your inbox to confirm.' }
  if (!allow(`subscribe:email:${email}`, 2)) return done

  const payload = await getPayload({ config })
  const existing = await payload.count({
    collection: 'subscribers',
    where: { email: { equals: email } },
    overrideAccess: true,
  })
  if (existing.totalDocs) {
    if (source === 'toolkit') await sendWelcome(payload, email, source)
    return done
  }

  const sent = await sendConfirmation(payload, email, source, seal('subscribe', { email, source }))
  return sent ? done : { ok: false, message: 'I couldn’t send the email just now. Please try again in a few minutes.' }
}

/** Step 2: the button on /subscribe/confirm. Only now does the address join the list. */
export async function confirmSubscription(_prev: FormState, formData: FormData): Promise<FormState> {
  const data = unseal<{ email: string; source: Source }>(
    'subscribe',
    String(formData.get('t') ?? ''),
    CONFIRM_DAYS * 24 * 60 * 60_000,
  )
  if (!data) return { ok: false, message: 'This link has expired. Please sign up again.' }

  const { email, source } = data
  const payload = await getPayload({ config })
  const where = { email: { equals: email } }
  const { totalDocs } = await payload.count({ collection: 'subscribers', where, overrideAccess: true })
  if (!totalDocs) {
    try {
      await payload.create({ collection: 'subscribers', data: { email, source }, overrideAccess: true })
    } catch (err) {
      // A double click can race: fine as long as the address is on the list.
      const again = await payload.count({ collection: 'subscribers', where, overrideAccess: true })
      if (!again.totalDocs) throw err
      return { ok: true, email, message: 'You’re subscribed.' }
    }
    await notifySubscriber(payload, email, source)
  }
  return { ok: true, email, message: 'You’re subscribed.' }
}

export async function sendMessage(_prev: FormState, formData: FormData): Promise<FormState> {
  const get = (k: string, max = 200) => String(formData.get(k) ?? '').trim().slice(0, max)
  if (get('company')) return { ok: true, message: 'Thanks!' } // honeypot

  const name = get('name', 100).replace(/\s+/g, ' ')
  const email = get('email', 300).toLowerCase()
  const message = get('message', 5000)
  const type = (['project', 'mentorship', 'other'].includes(get('type')) ? get('type') : 'project') as
    | 'project'
    | 'mentorship'
    | 'other'

  if (name.length < 2) return { ok: false, message: 'Please tell me your name.' }
  if (!validEmail(email)) return { ok: false, message: 'Please enter a valid email address.' }
  if (message.length < 10) return { ok: false, message: 'Please share a few more details (10+ characters).' }

  const blocked = await checkForm('contact', formData)
  if (blocked) return { ok: false, message: blocked }

  const payload = await getPayload({ config })
  const doc = await payload.create({
    collection: 'messages',
    data: { name, email, message, type, budget: get('budget'), service: get('service') },
    overrideAccess: true,
  })
  await notifyMessage(payload, { id: doc.id, name, email, message, type, budget: get('budget'), service: get('service') })

  return { ok: true, message: `Thanks ${name.split(' ')[0]}! I’ll reply within 24 hours.` }
}
