import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-sqlite'
import { applyPositioning } from '../seed/positioning'

// Content-only: re-positions site copy as a full-stack web developer (see src/seed/positioning.ts).
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  await applyPositioning(payload, req)
}

export async function down(_: MigrateDownArgs): Promise<void> {
  // Copy changes are not reverted automatically.
}
