import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`home_page_hero_rotating_words\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`word\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_page_hero_rotating_words_order_idx\` ON \`home_page_hero_rotating_words\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`home_page_hero_rotating_words_parent_id_idx\` ON \`home_page_hero_rotating_words\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`home_page_process_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`text\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_page_process_steps_order_idx\` ON \`home_page_process_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`home_page_process_steps_parent_id_idx\` ON \`home_page_process_steps\` (\`_parent_id\`);`)
  await db.run(sql`ALTER TABLE \`testimonials\` ADD \`video_file_id\` integer REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`testimonials\` ADD \`video_url\` text;`)
  await db.run(sql`ALTER TABLE \`testimonials\` ADD \`poster_id\` integer REFERENCES media(id);`)
  await db.run(sql`CREATE INDEX \`testimonials_video_file_idx\` ON \`testimonials\` (\`video_file_id\`);`)
  await db.run(sql`CREATE INDEX \`testimonials_poster_idx\` ON \`testimonials\` (\`poster_id\`);`)
  await db.run(sql`ALTER TABLE \`home_page\` ADD \`process_eyebrow\` text;`)
  await db.run(sql`ALTER TABLE \`home_page\` ADD \`process_headline\` text;`)
  await db.run(sql`ALTER TABLE \`home_page\` ADD \`video_reviews_headline\` text;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`home_page_hero_rotating_words\`;`)
  await db.run(sql`DROP TABLE \`home_page_process_steps\`;`)
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_testimonials\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text NOT NULL,
  	\`role\` text,
  	\`quote\` text NOT NULL,
  	\`rating\` numeric DEFAULT 5,
  	\`avatar_id\` integer,
  	\`order\` numeric DEFAULT 0,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`avatar_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`INSERT INTO \`__new_testimonials\`("id", "name", "role", "quote", "rating", "avatar_id", "order", "updated_at", "created_at") SELECT "id", "name", "role", "quote", "rating", "avatar_id", "order", "updated_at", "created_at" FROM \`testimonials\`;`)
  await db.run(sql`DROP TABLE \`testimonials\`;`)
  await db.run(sql`ALTER TABLE \`__new_testimonials\` RENAME TO \`testimonials\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE INDEX \`testimonials_avatar_idx\` ON \`testimonials\` (\`avatar_id\`);`)
  await db.run(sql`CREATE INDEX \`testimonials_updated_at_idx\` ON \`testimonials\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`testimonials_created_at_idx\` ON \`testimonials\` (\`created_at\`);`)
  await db.run(sql`ALTER TABLE \`home_page\` DROP COLUMN \`process_eyebrow\`;`)
  await db.run(sql`ALTER TABLE \`home_page\` DROP COLUMN \`process_headline\`;`)
  await db.run(sql`ALTER TABLE \`home_page\` DROP COLUMN \`video_reviews_headline\`;`)
}
