import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-sqlite'
import { applySocialsRefresh } from '../seed/socialsRefresh'

// Content-only: social icons point to the new work accounts, plus TikTok and the WhatsApp channel.
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  await applySocialsRefresh(payload, req)
}

export async function down(_: MigrateDownArgs): Promise<void> {}
