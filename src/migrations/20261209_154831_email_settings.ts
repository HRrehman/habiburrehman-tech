import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`email_settings_recipients\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`email\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`email_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`email_settings_recipients_order_idx\` ON \`email_settings_recipients\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`email_settings_recipients_parent_id_idx\` ON \`email_settings_recipients\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`email_settings\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`enabled\` integer DEFAULT true,
  	\`notify_messages\` integer DEFAULT true,
  	\`notify_subscribers\` integer DEFAULT true,
  	\`auto_reply\` integer DEFAULT true,
  	\`from_name\` text DEFAULT 'Habib ur Rehman',
  	\`from_email\` text DEFAULT 'habib@habiburrehman.tech',
  	\`host\` text DEFAULT 'smtp.hostinger.com',
  	\`port\` numeric DEFAULT 465,
  	\`secure\` integer DEFAULT true,
  	\`username\` text DEFAULT 'habib@habiburrehman.tech',
  	\`password\` text,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`email_settings_recipients\`;`)
  await db.run(sql`DROP TABLE \`email_settings\`;`)
}
