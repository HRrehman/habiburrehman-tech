import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`about_page_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`media_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`about_page\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`about_page_rels_order_idx\` ON \`about_page_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`about_page_rels_parent_idx\` ON \`about_page_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`about_page_rels_path_idx\` ON \`about_page_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`about_page_rels_media_id_idx\` ON \`about_page_rels\` (\`media_id\`);`)
  await db.run(sql`ALTER TABLE \`about_page\` ADD \`photo_id\` integer REFERENCES media(id);`)
  await db.run(sql`CREATE INDEX \`about_page_photo_idx\` ON \`about_page\` (\`photo_id\`);`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`profile_photo_id\` integer REFERENCES media(id);`)
  await db.run(sql`CREATE INDEX \`site_settings_profile_photo_idx\` ON \`site_settings\` (\`profile_photo_id\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`about_page_rels\`;`)
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_about_page\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`headline\` text,
  	\`story\` text,
  	\`builder_headline\` text,
  	\`builder_left\` text,
  	\`builder_right\` text,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`INSERT INTO \`__new_about_page\`("id", "headline", "story", "builder_headline", "builder_left", "builder_right", "updated_at", "created_at") SELECT "id", "headline", "story", "builder_headline", "builder_left", "builder_right", "updated_at", "created_at" FROM \`about_page\`;`)
  await db.run(sql`DROP TABLE \`about_page\`;`)
  await db.run(sql`ALTER TABLE \`__new_about_page\` RENAME TO \`about_page\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE TABLE \`__new_site_settings\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`site_title\` text DEFAULT 'Habib ur Rehman',
  	\`tagline\` text,
  	\`meta_description\` text,
  	\`email\` text,
  	\`whatsapp\` text,
  	\`location\` text,
  	\`booking_url\` text,
  	\`announcement_enabled\` integer,
  	\`announcement_text\` text,
  	\`announcement_link\` text,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`INSERT INTO \`__new_site_settings\`("id", "site_title", "tagline", "meta_description", "email", "whatsapp", "location", "booking_url", "announcement_enabled", "announcement_text", "announcement_link", "updated_at", "created_at") SELECT "id", "site_title", "tagline", "meta_description", "email", "whatsapp", "location", "booking_url", "announcement_enabled", "announcement_text", "announcement_link", "updated_at", "created_at" FROM \`site_settings\`;`)
  await db.run(sql`DROP TABLE \`site_settings\`;`)
  await db.run(sql`ALTER TABLE \`__new_site_settings\` RENAME TO \`site_settings\`;`)
}
