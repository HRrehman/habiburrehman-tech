import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`home_page\` ADD \`hero_video_id\` integer REFERENCES media(id);`)
  await db.run(sql`CREATE INDEX \`home_page_hero_video_idx\` ON \`home_page\` (\`hero_video_id\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_home_page\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`hero_headline\` text,
  	\`hero_subheading\` text,
  	\`hero_proof\` text,
  	\`hero_image_id\` integer,
  	\`hero_portrait_id\` integer,
  	\`tools_headline\` text,
  	\`tools_button\` text,
  	\`intro_title\` text DEFAULT 'I’m Habib',
  	\`intro_quote\` text,
  	\`intro_image_id\` integer,
  	\`services_eyebrow\` text,
  	\`services_headline\` text,
  	\`services_blurb\` text,
  	\`process_eyebrow\` text,
  	\`process_headline\` text,
  	\`work_headline\` text,
  	\`work_proof\` text,
  	\`work_blurb\` text,
  	\`testimonials_headline\` text,
  	\`video_reviews_headline\` text,
  	\`toolkit_eyebrow\` text,
  	\`toolkit_title\` text,
  	\`toolkit_description\` text,
  	\`mentorship_eyebrow\` text,
  	\`mentorship_title\` text,
  	\`mentorship_description\` text,
  	\`newsletter_title\` text,
  	\`newsletter_description\` text,
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`hero_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`hero_portrait_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`intro_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`INSERT INTO \`__new_home_page\`("id", "hero_headline", "hero_subheading", "hero_proof", "hero_image_id", "hero_portrait_id", "tools_headline", "tools_button", "intro_title", "intro_quote", "intro_image_id", "services_eyebrow", "services_headline", "services_blurb", "process_eyebrow", "process_headline", "work_headline", "work_proof", "work_blurb", "testimonials_headline", "video_reviews_headline", "toolkit_eyebrow", "toolkit_title", "toolkit_description", "mentorship_eyebrow", "mentorship_title", "mentorship_description", "newsletter_title", "newsletter_description", "updated_at", "created_at") SELECT "id", "hero_headline", "hero_subheading", "hero_proof", "hero_image_id", "hero_portrait_id", "tools_headline", "tools_button", "intro_title", "intro_quote", "intro_image_id", "services_eyebrow", "services_headline", "services_blurb", "process_eyebrow", "process_headline", "work_headline", "work_proof", "work_blurb", "testimonials_headline", "video_reviews_headline", "toolkit_eyebrow", "toolkit_title", "toolkit_description", "mentorship_eyebrow", "mentorship_title", "mentorship_description", "newsletter_title", "newsletter_description", "updated_at", "created_at" FROM \`home_page\`;`)
  await db.run(sql`DROP TABLE \`home_page\`;`)
  await db.run(sql`ALTER TABLE \`__new_home_page\` RENAME TO \`home_page\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE INDEX \`home_page_hero_image_idx\` ON \`home_page\` (\`hero_image_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_hero_portrait_idx\` ON \`home_page\` (\`hero_portrait_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_intro_image_idx\` ON \`home_page\` (\`intro_image_id\`);`)
}
