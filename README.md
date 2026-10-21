# hur. — habiburrehman.tech

Personal brand website of **Habib ur Rehman** — Next.js 16 frontend + **Payload CMS** dashboard (WordPress-jaisa admin) in one app.

- **Frontend:** Next.js App Router, static pages (super fast), Chillax + Plus Jakarta Sans, brand colours from the guidelines.
- **Dashboard:** `/admin` — posts, portfolio, services, tools, testimonials, media library, inbox (messages + subscribers) and editable page content.
- **Database:** SQLite (`hur.db`) locally. Production can use the same file on a VPS, or Turso.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 — the first start fills the database with starter content.
Then open http://localhost:3000/admin and create your admin account.

## Dashboard map (WordPress equivalents)

| Dashboard | What it controls | WordPress equivalent |
| --- | --- | --- |
| Content → Blog Posts | `/blog` articles (drafts + publish) | Posts |
| Content → Portfolio | `/portfolio` case studies, homepage project strip | Custom post type |
| Content → Services | Service cards on Home + `/services` | — |
| Content → Tools & Plugins | Logo strip + `/toolkit` page | — |
| Content → Testimonials | Client reviews | — |
| Content → Media | All uploaded images (auto-converted to WebP) | Media Library |
| Pages → Home / About / Mentorship | Every heading, paragraph, stat and price on those pages | Page editor |
| Inbox → Messages / Subscribers | Contact-form submissions & newsletter emails | Form plugin entries |
| Settings → Site Settings | Email, WhatsApp, socials, booking link, announcement bar, SEO | Settings → General |

**Headline tip:** wrap the highlight word in `*asterisks*` → it shows in orange (or gold on dark sections). Example: `Turbocharge your *brand.*`

Saving anything in the dashboard refreshes the live site automatically.

## Images & fonts

- Photos: `public/images` (converted from `../Images`). Replace via the dashboard upload fields (Home → Hero image, etc.).
- Fonts: `public/fonts` (Chillax + Plus Jakarta Sans, self-hosted).

## Deploy

**Option A — VPS / Hostinger VPS / Railway / Render (simplest):**

```bash
npm run build
npm start
```

Keep `hur.db` and the `media/` folder on a persistent disk. Set `PAYLOAD_SECRET` to a long random value and `NEXT_PUBLIC_SERVER_URL=https://habiburrehman.tech`.

**Option B — Vercel:** serverless has no persistent disk, so use
- a [Turso](https://turso.tech) database: `DATABASE_URL=libsql://…` + `DATABASE_AUTH_TOKEN=…`
- `@payloadcms/storage-vercel-blob` for media uploads.

## Before launch — replace the samples

The portfolio projects and testimonials are **sample content** so the design looks complete. Replace them with real projects and real client reviews in the dashboard. Also confirm the email address in Site Settings and add your social links.
