import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-sqlite'

// Content-only: "How I Work" headline on two deliberate lines.
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  await payload.updateGlobal({
    slug: 'home-page',
    data: { processHeadline: 'From first call to\n*launch day.*' },
    req,
    overrideAccess: true,
  })
}

export async function down(_: MigrateDownArgs): Promise<void> {}
