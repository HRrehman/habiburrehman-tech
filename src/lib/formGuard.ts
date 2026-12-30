import 'server-only'
import crypto from 'crypto'
import { headers } from 'next/headers'

/* ==========================================================================
   Spam protection for the public forms.
   - Sealed tokens (AES-GCM): prove a form was opened in a browser, and carry
     the email address inside the confirm link without showing it in the URL.
   - Rate limits live in memory, so they are per server instance: a brake on
     floods, not an exact quota. The confirm link is what keeps the list clean.
   ========================================================================== */

const MIN_AGE = 2_000
const MAX_AGE = 2 * 60 * 60_000
const HOUR = 60 * 60_000

function key() {
  const secret = process.env.PAYLOAD_SECRET
  if (!secret) throw new Error('PAYLOAD_SECRET is not set')
  return crypto.createHash('sha256').update(`forms:${secret}`).digest()
}

export function seal(kind: string, data: Record<string, unknown>) {
  const iv = crypto.randomBytes(12)
  const c = crypto.createCipheriv('aes-256-gcm', key(), iv)
  const body = Buffer.concat([c.update(JSON.stringify({ ...data, kind, at: Date.now() }), 'utf8'), c.final()])
  return Buffer.concat([iv, c.getAuthTag(), body]).toString('base64url')
}

/** Returns the data only when the token is ours, of the right kind and not too old. */
export function unseal<T>(kind: string, token: string, maxAge: number): (T & { at: number }) | null {
  try {
    if (!token || token.length > 2000) return null
    const raw = Buffer.from(token, 'base64url')
    const d = crypto.createDecipheriv('aes-256-gcm', key(), raw.subarray(0, 12), { authTagLength: 16 })
    d.setAuthTag(raw.subarray(12, 28))
    const data = JSON.parse(Buffer.concat([d.update(raw.subarray(28)), d.final()]).toString('utf8'))
    if (data.kind !== kind || Date.now() - data.at > maxAge) return null
    return data
  } catch {
    return null
  }
}

const hits = new Map<string, number[]>()

export function allow(id: string, max: number, windowMs = HOUR) {
  const now = Date.now()
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v[v.length - 1] > HOUR) hits.delete(k)
  const recent = (hits.get(id) ?? []).filter((t) => now - t < windowMs)
  if (recent.length >= max) return false
  recent.push(now)
  hits.set(id, recent)
  return true
}

const TRY_AGAIN = 'That didn’t go through. Please reload the page and try again.'
const TOO_MANY = 'Too many tries from here. Please try again in an hour.'

/** Null when the submission looks fine, otherwise the message to show. */
export async function checkForm(form: string, formData: FormData): Promise<string | null> {
  const token = String(formData.get('ft') ?? '')
  const data = unseal<object>('form', token, MAX_AGE)
  if (!data || Date.now() - data.at < MIN_AGE) return TRY_AGAIN

  const h = await headers()
  const ip = h.get('x-real-ip') || h.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  if (!allow(`token:${token}`, 5) || !allow(`${form}:ip:${ip}`, 5) || !allow(`${form}:all`, 60)) return TOO_MANY
  return null
}
