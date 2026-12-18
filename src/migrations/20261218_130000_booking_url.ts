import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-sqlite'

// Content-only: mentorship buttons book through Cal.com (each plan opens its own event).
export const BOOKING_URL = 'https://cal.com/habiburrehman-tech'

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  await payload.updateGlobal({ slug: 'site-settings', req, overrideAccess: true, data: { bookingUrl: BOOKING_URL } })
}

export async function down(_: MigrateDownArgs): Promise<void> {}
