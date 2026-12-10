import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-sqlite'
import { applyDecRefresh } from '../seed/refreshDec'

// Content-only: hero headline, mentorship topics, SEO blog rewrite + branded covers.
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  await applyDecRefresh(payload, req)
}

export async function down(_: MigrateDownArgs): Promise<void> {}
