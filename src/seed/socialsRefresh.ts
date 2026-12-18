import type { Payload, PayloadRequest } from 'payload'

/** Points every social icon at the new work accounts (Dec 2026) and adds TikTok + the WhatsApp channel. */
export const SOCIALS = [
  { platform: 'linkedin', url: 'https://www.linkedin.com/in/habibrrehman' },
  { platform: 'instagram', url: 'https://www.instagram.com/habiburrehman.tech/' },
  { platform: 'facebook', url: 'https://www.facebook.com/habiburrehman.tech' },
  { platform: 'x', url: 'https://x.com/habib_ur_rehmen' },
  { platform: 'tiktok', url: 'https://www.tiktok.com/@habiburrehman.tech' },
  { platform: 'github', url: 'https://github.com/HRrehman' },
  { platform: 'whatsapp', url: 'https://whatsapp.com/channel/0029Vb418qNKWEKnPlLsSc2L' },
] as const

export async function applySocialsRefresh(payload: Payload, req?: PayloadRequest) {
  await payload.updateGlobal({
    slug: 'site-settings',
    req,
    overrideAccess: true,
    data: { socials: SOCIALS.map((s) => ({ ...s })) },
  })
}
