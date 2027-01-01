import nodemailer from 'nodemailer'
import type { Payload } from 'payload'

/* ==========================================================================
   Email: SMTP settings come from the dashboard (Settings → Email).
   Templates are table-based with inline styles so they render in Gmail,
   Outlook and Apple Mail alike.
   ========================================================================== */

const SITE = (process.env.NEXT_PUBLIC_SERVER_URL || 'https://habiburrehman.tech').replace(/\/$/, '')

const C = {
  forest: '#0f241a',
  pine: '#1c4630',
  orange: '#ee6018',
  orangeText: '#c2410c',
  cream: '#f2f0e9',
  sage: '#7fa98b',
  ink: '#22332a',
  muted: '#5d6b62',
  line: '#e6e2d6',
}
const FONT = `'Plus Jakarta Sans','Segoe UI',Helvetica,Arial,sans-serif`
const DISPLAY = `'Chillax','Plus Jakarta Sans','Segoe UI',Helvetica,Arial,sans-serif`

type Settings = {
  enabled?: boolean | null
  recipients?: { email: string }[] | null
  notifyMessages?: boolean | null
  notifySubscribers?: boolean | null
  autoReply?: boolean | null
  fromName?: string | null
  fromEmail?: string | null
  host?: string | null
  port?: number | null
  secure?: boolean | null
  username?: string | null
  password?: string | null
}

export const esc = (s: unknown) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const nl2br = (s: string) => esc(s).replace(/\r?\n/g, '<br>')

const pkTime = (d = new Date()) =>
  d.toLocaleString('en-GB', {
    timeZone: 'Asia/Karachi',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }) + ' PKT'

export async function getEmailSettings(payload: Payload): Promise<Settings> {
  return (await payload.findGlobal({ slug: 'email-settings', overrideAccess: true, depth: 0 })) as Settings
}

function transport(s: Settings) {
  if (!s.host || !s.username || !s.password) throw new Error('SMTP host, username and password are required.')
  return nodemailer.createTransport({
    host: s.host,
    port: s.port || 465,
    secure: s.secure ?? true,
    auth: { user: s.username, pass: s.password },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  })
}

const from = (s: Settings) => ({ name: s.fromName || 'Habib ur Rehman', address: s.fromEmail || s.username || '' })

/* ---------------------------------- layout --------------------------------- */

function layout({ preheader, label, body }: { preheader: string; label: string; body: string }) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light only"><title>${esc(label)}</title></head>
<body style="margin:0;padding:0;background:${C.cream};-webkit-text-size-adjust:100%;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(preheader)}&#8199;&#65279;&#847;&#8199;&#65279;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.cream};">
<tr><td align="center" style="padding:32px 14px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;">
    <tr><td style="background:${C.forest};border-radius:20px 20px 0 0;padding:26px 32px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
        <td style="font-family:${DISPLAY};font-size:30px;font-weight:700;letter-spacing:-1px;color:${C.cream};">hur<span style="color:${C.orange};">.</span></td>
        <td align="right"><span style="display:inline-block;font-family:${FONT};font-size:11px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:${C.forest};background:${C.sage};border-radius:999px;padding:7px 13px;">${esc(label)}</span></td>
      </tr></table>
    </td></tr>
    <tr><td style="height:5px;background:${C.orange};line-height:5px;font-size:0;">&nbsp;</td></tr>
    <tr><td style="background:#ffffff;border-radius:0 0 20px 20px;padding:34px 32px 30px;font-family:${FONT};color:${C.ink};font-size:16px;line-height:1.6;">
      ${body}
    </td></tr>
    <tr><td align="center" style="padding:22px 10px 0;font-family:${FONT};font-size:12.5px;line-height:1.6;color:${C.muted};">
      <a href="${SITE}" style="color:${C.pine};font-weight:700;text-decoration:none;">habiburrehman.tech</a>
      &nbsp;·&nbsp; Websites, web apps &amp; AI automation<br>Habib ur Rehman · Lahore, Pakistan · Working worldwide
    </td></tr>
  </table>
</td></tr></table></body></html>`
}

const h1 = (t: string) =>
  `<h1 style="margin:0 0 10px;font-family:${DISPLAY};font-size:27px;line-height:1.2;font-weight:700;color:${C.forest};">${t}</h1>`

const button = (href: string, text: string) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:26px 0 4px;"><tr><td style="border-radius:999px;background:${C.orange};">
  <a href="${href}" style="display:inline-block;padding:14px 26px;font-family:${FONT};font-size:15px;font-weight:800;color:#ffffff;text-decoration:none;border-radius:999px;">${text}</a>
  </td></tr></table>`

const rows = (items: [string, string][]) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:22px 0 0;border:1px solid ${C.line};border-radius:14px;border-collapse:separate;">
  ${items
    .filter(([, v]) => v)
    .map(
      ([k, v], i) => `<tr><td style="padding:12px 16px;${i ? `border-top:1px solid ${C.line};` : ''}width:120px;vertical-align:top;font-size:12px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:${C.muted};">${esc(k)}</td>
      <td style="padding:12px 16px;${i ? `border-top:1px solid ${C.line};` : ''}font-size:15px;font-weight:600;color:${C.ink};">${v}</td></tr>`,
    )
    .join('')}
  </table>`

const quote = (text: string) =>
  `<div style="margin:22px 0 0;padding:18px 20px;background:${C.cream};border-left:4px solid ${C.orange};border-radius:12px;font-size:15.5px;line-height:1.65;color:${C.ink};">${nl2br(text)}</div>`

/* --------------------------------- templates -------------------------------- */

export type MessageData = {
  id?: string | number
  name: string
  email: string
  message: string
  type: 'project' | 'mentorship' | 'other'
  budget?: string
  service?: string
}

const TYPE_LABEL = { project: 'New project', mentorship: 'Mentorship call', other: 'General message' }

export function adminMessageEmail(m: MessageData) {
  const first = m.name.split(' ')[0]
  const subject =
    m.type === 'mentorship'
      ? `Mentorship request from ${m.name}`
      : m.type === 'project'
        ? `New project enquiry from ${m.name}`
        : `New message from ${m.name}`
  const reply = `mailto:${encodeURIComponent(m.email)}?subject=${encodeURIComponent('Re: your message on habiburrehman.tech')}`
  const html = layout({
    preheader: `${m.name}: ${m.message.slice(0, 90)}`,
    label: TYPE_LABEL[m.type],
    body: `${h1(`${esc(first)} just reached out.`)}
      <p style="margin:0;color:${C.muted};">A new message came in through your website. Reply within 24 hours to keep it warm.</p>
      ${rows([
        ['Name', esc(m.name)],
        ['Email', `<a href="mailto:${esc(m.email)}" style="color:${C.orangeText};text-decoration:none;">${esc(m.email)}</a>`],
        ['Type', esc(TYPE_LABEL[m.type])],
        ['Service', esc(m.service)],
        ['Budget', esc(m.budget)],
        ['Received', esc(pkTime())],
      ])}
      ${quote(m.message)}
      ${button(reply, `Reply to ${esc(first)} →`)}
      ${m.id ? `<p style="margin:14px 0 0;font-size:13.5px;"><a href="${SITE}/admin/collections/messages/${m.id}" style="color:${C.pine};font-weight:700;">Open in dashboard</a></p>` : ''}`,
  })
  const text = `${subject}\n\nName: ${m.name}\nEmail: ${m.email}\nType: ${TYPE_LABEL[m.type]}\nService: ${m.service || '-'}\nBudget: ${m.budget || '-'}\n\n${m.message}\n`
  return { subject, html, text }
}

/** Goes to an address nobody has verified, so it never repeats what was typed into the form. */
export function visitorAutoReplyEmail(m: MessageData) {
  const typed = m.name.split(' ')[0]
  const first = /^[\p{L}\p{M}'’-]{2,20}$/u.test(typed) ? typed : 'friend'
  const subject = m.type === 'mentorship' ? `Got it, ${first}. Let’s plan your call.` : `Got your message, ${first}!`
  const next =
    m.type === 'mentorship'
      ? 'I’ll reply within 24 hours with a few time slots and two or three questions, so we use the call well.'
      : 'I read every message myself. Within 24 hours you’ll get a reply with my first thoughts, a rough plan and what it would take.'
  const html = layout({
    preheader: 'Thanks for reaching out. Here’s what happens next.',
    label: 'Message received',
    body: `${h1(`Thanks, ${esc(first)}. I’ve got it.`)}
      <p style="margin:0 0 6px;">${next}</p>
      <p style="margin:24px 0 0;">While you wait, have a look at some recent work:</p>
      ${button(`${SITE}/portfolio`, 'See the portfolio →')}
      <p style="margin:26px 0 0;">Talk soon,<br><strong style="font-family:${DISPLAY};font-size:18px;color:${C.forest};">Habib ur Rehman</strong><br>
      <span style="font-size:13.5px;color:${C.muted};">Full-stack web developer · WordPress expert · Mentor</span></p>`,
  })
  const text = `Thanks, ${first}. I've got your message.\n\n${next}\n\nTalk soon,\nHabib ur Rehman\n${SITE}`
  return { subject, html, text }
}

const SOURCE_LABEL = { hero: 'Homepage form', newsletter: 'Dil Ki Baat letter', toolkit: 'Toolkit download' }

export function adminSubscriberEmail(email: string, source: keyof typeof SOURCE_LABEL) {
  const subject = `New subscriber: ${email}`
  const html = layout({
    preheader: `${email} joined via ${SOURCE_LABEL[source]}`,
    label: 'New subscriber',
    body: `${h1('Someone new joined your list.')}
      ${rows([
        ['Email', `<a href="mailto:${esc(email)}" style="color:${C.orangeText};text-decoration:none;">${esc(email)}</a>`],
        ['Source', esc(SOURCE_LABEL[source])],
        ['Joined', esc(pkTime())],
      ])}
      ${button(`${SITE}/admin/collections/subscribers`, 'View subscribers →')}`,
  })
  return { subject, html, text: `${subject}\nSource: ${SOURCE_LABEL[source]}` }
}

export function welcomeEmail(source: keyof typeof SOURCE_LABEL) {
  const toolkit = source === 'toolkit'
  const subject = toolkit ? 'Your toolkit is here 🧰' : 'Welcome to Dil Ki Baat 🧡'
  const html = layout({
    preheader: toolkit ? 'Everything I use on client projects, in one place.' : 'Real stories and practical tips, no spam.',
    label: toolkit ? 'Your toolkit' : 'Welcome',
    body: toolkit
      ? `${h1('Here’s your toolkit.')}
        <p style="margin:0;">Thanks for grabbing it. Inside: the website launch checklist, the speed diagnosis worksheet, my client onboarding kit and 20 AI prompts I use every day. Each one opens in your browser and can be saved as a PDF.</p>
        ${button(`${SITE}/toolkit?unlocked=1#resources`, 'Open the toolkit →')}
        <p style="margin:22px 0 0;color:${C.muted};">Stuck on something? Just reply to this email. It comes straight to me.</p>`
      : `${h1('Welcome aboard!')}
        <p style="margin:0;">Dil Ki Baat is where I share what I learn building websites, web apps and automations: honest stories, practical tips and the occasional mistake.</p>
        ${button(`${SITE}/blog`, 'Read the latest posts →')}
        <p style="margin:22px 0 0;color:${C.muted};">You can reply to any email. I read them all.</p>`,
  })
  return { subject, html, text: toolkit ? `Your toolkit: ${SITE}/toolkit?unlocked=1#resources` : `Welcome! Latest posts: ${SITE}/blog` }
}

export function confirmEmail(source: keyof typeof SOURCE_LABEL, token: string) {
  const link = `${SITE}/subscribe/confirm?t=${token}`
  const what = source === 'toolkit' ? 'the free toolkit and my newsletter, Dil Ki Baat' : 'my newsletter, Dil Ki Baat'
  const subject = 'Please confirm your email'
  const html = layout({
    preheader: 'One click and you’re in.',
    label: 'Confirm',
    body: `${h1('One click and you’re in.')}
      <p style="margin:0;">Someone, hopefully you, asked for ${what} with this email address. Confirm it and you’re on the list.</p>
      ${button(link, 'Confirm my email →')}
      <p style="margin:22px 0 0;color:${C.muted};">Wasn’t you? Ignore this email. You won’t be added and I won’t write again. The link works for 7 days.</p>`,
  })
  return { subject, html, text: `Confirm your email: ${link}\n\nWasn’t you? Ignore this email and you won’t be added.` }
}

/* ---------------------------------- sending --------------------------------- */

async function send(s: Settings, mail: { to: string | string[]; subject: string; html: string; text: string; replyTo?: string | { name: string; address: string } }) {
  await transport(s).sendMail({ from: from(s), ...mail })
}

const DEFAULT_TO = [{ email: 'habib@habiburrehman.tech' }, { email: 'habib.naveed519@gmail.com' }]
const recipients = (s: Settings) => (s.recipients ?? DEFAULT_TO).map((r) => r.email).filter(Boolean)

/** Never throws: the form must succeed even if email fails. Problems are logged. */
export async function notifyMessage(payload: Payload, m: MessageData) {
  try {
    const s = await getEmailSettings(payload)
    if (!s.enabled) return
    const jobs: Promise<unknown>[] = []
    if (s.notifyMessages !== false && recipients(s).length)
      jobs.push(send(s, { to: recipients(s), replyTo: { name: m.name, address: m.email }, ...adminMessageEmail(m) }))
    if (s.autoReply) jobs.push(send(s, { to: m.email, ...visitorAutoReplyEmail(m) }))
    const res = await Promise.allSettled(jobs)
    res.forEach((r) => r.status === 'rejected' && payload.logger.error({ err: r.reason }, 'Email notification failed'))
  } catch (err) {
    payload.logger.error({ err }, 'Email notification failed')
  }
}

/** True when the confirm email went out: without it nobody can join, so the form has to know. */
export async function sendConfirmation(payload: Payload, email: string, source: keyof typeof SOURCE_LABEL, token: string) {
  if (process.env.NODE_ENV === 'development') payload.logger.info(`Confirm link: /subscribe/confirm?t=${token}`)
  try {
    const s = await getEmailSettings(payload)
    if (!s.enabled) return false
    await send(s, { to: email, ...confirmEmail(source, token) })
    return true
  } catch (err) {
    payload.logger.error({ err }, 'Confirm email failed')
    return false
  }
}

/** For someone already on the list who asks for the toolkit again. Never throws. */
export async function sendWelcome(payload: Payload, email: string, source: keyof typeof SOURCE_LABEL) {
  try {
    const s = await getEmailSettings(payload)
    if (s.enabled) await send(s, { to: email, ...welcomeEmail(source) })
  } catch (err) {
    payload.logger.error({ err }, 'Welcome email failed')
  }
}

export async function notifySubscriber(payload: Payload, email: string, source: keyof typeof SOURCE_LABEL) {
  try {
    const s = await getEmailSettings(payload)
    if (!s.enabled) return
    const jobs: Promise<unknown>[] = [send(s, { to: email, ...welcomeEmail(source) })]
    if (s.notifySubscribers !== false && recipients(s).length)
      jobs.push(send(s, { to: recipients(s), replyTo: email, ...adminSubscriberEmail(email, source) }))
    const res = await Promise.allSettled(jobs)
    res.forEach((r) => r.status === 'rejected' && payload.logger.error({ err: r.reason }, 'Subscriber email failed'))
  } catch (err) {
    payload.logger.error({ err }, 'Subscriber email failed')
  }
}

/** Used by the dashboard “Send test email” button. Throws so the error can be shown. */
export async function sendTestEmail(payload: Payload) {
  const s = await getEmailSettings(payload)
  const to = recipients(s)
  if (!to.length) throw new Error('Add at least one email under “Send new enquiries to”.')
  const sample = adminMessageEmail({
    name: 'Test Client',
    email: s.fromEmail || 'test@example.com',
    type: 'project',
    service: 'Custom web app',
    budget: '$1,000 – $2,500',
    message: 'This is a test email from your website dashboard.\nIf you can read this, form notifications are working. 🎉',
  })
  await send(s, { to, ...sample, subject: `✅ Test: ${sample.subject}` })
  return to
}
