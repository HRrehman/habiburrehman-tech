import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Posts } from './collections/Posts'
import { Projects } from './collections/Projects'
import { Services } from './collections/Services'
import { Tools } from './collections/Tools'
import { Testimonials } from './collections/Testimonials'
import { Messages, Subscribers } from './collections/Inbox'
import { AboutPage, HomePage, MentorshipPage, SiteSettings } from './globals'
import { EmailSettings } from './globals/EmailSettings'
import { sendTestEmail } from './lib/email'
import { seed } from './seed'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: ' | hur. Dashboard',
      icons: [{ rel: 'icon', url: '/icon.png' }],
    },
    components: {
      graphics: {
        Logo: '/components/admin/Brand#AdminLogo',
        Icon: '/components/admin/Brand#AdminIcon',
      },
      beforeNavLinks: ['/components/admin/NavExtras#NavBrand'],
      actions: ['/components/admin/NavExtras#HeaderActions'],
      afterNavLinks: ['/components/admin/NavExtras#NavAccount'],
      beforeLogin: ['/components/admin/Brand#LoginWelcome'],
      views: {
        dashboard: { Component: '/components/admin/Dashboard#Dashboard' },
      },
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Posts, Projects, Services, Tools, Testimonials, Media, Messages, Subscribers, Users],
  globals: [HomePage, AboutPage, MentorshipPage, SiteSettings, EmailSettings],
  endpoints: [
    {
      path: '/email/test',
      method: 'post',
      handler: async (req) => {
        if (!req.user) return Response.json({ message: 'Please sign in.' }, { status: 401 })
        try {
          const to = await sendTestEmail(req.payload)
          return Response.json({ message: `Sent! Check ${to.join(' and ')}.` })
        } catch (err) {
          return Response.json({ message: `Failed: ${(err as Error).message}` }, { status: 500 })
        }
      },
    },
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URL || '',
      authToken: process.env.DATABASE_AUTH_TOKEN,
    },
    // Production runs these on start-up; locally the schema is pushed automatically.
    prodMigrations: migrations,
  }),
  sharp,
  plugins: [
    // Media uploads go to Vercel Blob in production; locally (no token) they stay in /media.
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      alwaysInsertFields: true,
      // Browser uploads straight to Blob, so large video reviews skip the 4.5 MB function limit.
      clientUploads: true,
      collections: { media: { disablePayloadAccessControl: true } },
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
  onInit: async (payload) => {
    if (process.env.SKIP_SEED !== 'true') await seed(payload)
  },
})
