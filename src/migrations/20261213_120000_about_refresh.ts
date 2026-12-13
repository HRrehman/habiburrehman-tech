import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-sqlite'
import { applyAboutRefresh } from '../seed/aboutRefresh'

// Content-only: About story/timeline match the CV (2019 start, LeadsFyndr); two-line reviews headline.
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  await applyAboutRefresh(payload, req)
}

export async function down(_: MigrateDownArgs): Promise<void> {}
