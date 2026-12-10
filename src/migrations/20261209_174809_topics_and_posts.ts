import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`mentorship_page_topics\` ADD \`icon\` text;`)
  await db.run(sql`ALTER TABLE \`mentorship_page_topics\` ADD \`description\` text;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`mentorship_page_topics\` DROP COLUMN \`icon\`;`)
  await db.run(sql`ALTER TABLE \`mentorship_page_topics\` DROP COLUMN \`description\`;`)
}
