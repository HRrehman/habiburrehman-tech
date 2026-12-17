# hur. · habiburrehman.tech

[![Live site](https://img.shields.io/badge/Live-habiburrehman.tech-ee6018?style=flat-square&labelColor=0f241a)](https://habiburrehman.tech)
[![CV](https://img.shields.io/badge/CV-habiburrehman.cv-ee6018?style=flat-square&labelColor=0f241a)](https://habiburrehman.cv)
![Next.js 16](https://img.shields.io/badge/Next.js-16-14361f?style=flat-square&logo=nextdotjs&logoColor=white&labelColor=0f241a)
![Payload CMS](https://img.shields.io/badge/Payload-CMS-14361f?style=flat-square&logo=payloadcms&logoColor=white&labelColor=0f241a)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-14361f?style=flat-square&logo=typescript&logoColor=white&labelColor=0f241a)

[![habiburrehman.tech](public/og.png)](https://habiburrehman.tech)

The portfolio, blog and CV of **Habib ur Rehman**, a full-stack web developer. One Next.js 16 app serves the public site and a Payload CMS admin, so every page, post and price can be edited without touching code.

## Highlights

- **Next.js 16 App Router** with statically generated pages, self-hosted fonts and WebP media for fast Core Web Vitals
- **Payload CMS 3** admin at `/admin`: blog, portfolio, services, tools, testimonials, media library and fully editable page content
- **Inbox**: contact-form messages and newsletter subscribers, with branded SMTP email notifications
- **Two domains, one app**: host-based routing in `src/proxy.ts` serves the full-bleed CV on [habiburrehman.cv](https://habiburrehman.cv)
- **Branded CV PDF** generated with Playwright (`scripts/cv-pdf.ts`)
- **Technical SEO**: metadata, Open Graph images, sitemap, robots and JSON-LD schema
- **Content data migrations**: content changes ship through Payload migrations, so production stays in sync with the code
- **Private workspace pages** (Content Hub, sales playbook) built from Markdown plans by `scripts/build-hub.mjs`

## Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 16 (App Router), React, TypeScript |
| CMS | Payload CMS 3 |
| Database | SQLite locally, [Turso](https://turso.tech) (libSQL) in production |
| Media | Vercel Blob storage |
| Hosting | Vercel |
| Email | SMTP with branded templates |

## Run locally

```bash
npm install
cp .env.example .env   # then set PAYLOAD_SECRET to a long random string
npm run dev
```

Open http://localhost:3000. The first start seeds the database with starter content. Create an admin account at http://localhost:3000/admin.

## Project structure

```
src/
  app/(frontend)   public site
  app/(payload)    Payload admin and API
  app/(cvsite)     habiburrehman.cv
  app/(hub)        private workspace pages
  collections/     Payload collections
  components/      shared React components
  lib/cv.ts        CV content
scripts/           CV PDF, OG images, hub builder
```

## Deploy

Deployed on Vercel. Production uses a Turso database (`DATABASE_URL=libsql://…` + `DATABASE_AUTH_TOKEN`) and Vercel Blob for media uploads.

---

Built by [Habib ur Rehman](https://habiburrehman.tech) · [LinkedIn](https://linkedin.com/in/habibrrehman) · [GitHub](https://github.com/HRrehman)
