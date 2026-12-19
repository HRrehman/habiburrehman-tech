import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-sqlite'

// Content-only: site-wide announcement bar promoting the free 15-minute intro call on Cal.com.
export const ANNOUNCEMENT = {
  announcementEnabled: true,
  announcementText: '🎁 Free 15-minute call: tell me about your website or project and get an honest plan. Book a slot →',
  announcementLink: 'https://cal.com/habiburrehman-tech/intro',
}

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  await payload.updateGlobal({ slug: 'site-settings', req, overrideAccess: true, data: ANNOUNCEMENT })
}

export async function down(_: MigrateDownArgs): Promise<void> {}
