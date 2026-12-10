'use server'

import config from '@payload-config'
import { getPayload } from 'payload'
import { notifyMessage, notifySubscriber } from '@/lib/email'

export type FormState = { ok: boolean; message: string; email?: string } | null

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export async function subscribe(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get('email') ?? '').trim().toLowerCase()
  const source = String(formData.get('source') ?? 'newsletter') as 'hero' | 'newsletter' | 'toolkit'
  if (String(formData.get('company') ?? '')) return { ok: true, message: 'Thanks!' } // honeypot
  if (!EMAIL.test(email)) return { ok: false, message: 'Please enter a valid email address.' }

  const payload = await getPayload({ config })
  const existing = await payload.find({
    collection: 'subscribers',
    where: { email: { equals: email } },
    limit: 1,
    overrideAccess: true,
  })
  if (!existing.totalDocs) {
    await payload.create({ collection: 'subscribers', data: { email, source }, overrideAccess: true })
    await notifySubscriber(payload, email, source)
  } else if (source === 'toolkit') {
    // Already subscribed but asked for the toolkit again: just resend it.
    await notifySubscriber(payload, email, source)
  }

  return {
    ok: true,
    email,
    message:
      source === 'toolkit'
        ? 'Unlocked! Open any resource below. A copy of the links is on its way to your inbox too.'
        : 'Welcome aboard! Check your inbox soon. 🧡',
  }
}

export async function sendMessage(_prev: FormState, formData: FormData): Promise<FormState> {
  const get = (k: string) => String(formData.get(k) ?? '').trim()
  if (get('company')) return { ok: true, message: 'Thanks!' } // honeypot

  const name = get('name')
  const email = get('email').toLowerCase()
  const message = get('message')
  const type = (['project', 'mentorship', 'other'].includes(get('type')) ? get('type') : 'project') as
    | 'project'
    | 'mentorship'
    | 'other'

  if (name.length < 2) return { ok: false, message: 'Please tell me your name.' }
  if (!EMAIL.test(email)) return { ok: false, message: 'Please enter a valid email address.' }
  if (message.length < 10) return { ok: false, message: 'Please share a few more details (10+ characters).' }

  const payload = await getPayload({ config })
  const doc = await payload.create({
    collection: 'messages',
    data: { name, email, message, type, budget: get('budget'), service: get('service') },
    overrideAccess: true,
  })
  await notifyMessage(payload, { id: doc.id, name, email, message, type, budget: get('budget'), service: get('service') })

  return { ok: true, message: `Thanks ${name.split(' ')[0]}! I’ll reply within 24 hours.` }
}
