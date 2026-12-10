import type { Payload, PayloadRequest } from 'payload'
import { toLexical } from './lexical'

/**
 * Re-positions the site from "WordPress developer" to "Full-stack web developer":
 * three pillars (WordPress & eCommerce · Custom web apps · AI & automation) + mentorship.
 * Updates copy only; photos, testimonials and projects are left untouched.
 * Safe to run more than once.
 */

type Svc = {
  match: string[]
  title: string
  slug: string
  icon: string
  description: string
  features: string[]
  startingPrice: string
  timeline: string
  relatedCategory: string
  content: string
  deliverables: [string, string][]
  faqs: [string, string][]
  seo: { metaTitle: string; metaDescription: string }
}

export const SERVICES: Svc[] = [
  {
    match: ['Custom WordPress Development', 'WordPress Websites'],
    title: 'WordPress Websites',
    slug: 'custom-wordpress-development',
    icon: 'wordpress',
    description:
      'Fast, secure business websites your team can edit with ease. Custom themes, Elementor Pro and LMS platforms, built by someone who has shipped 2,000+ of them.',
    features: ['Custom theme or Elementor Pro build', 'LMS & membership sites', 'Pixel-perfect from Figma', 'SEO-ready structure'],
    startingPrice: 'From $299',
    timeline: '5–14 days',
    relatedCategory: 'WordPress',
    content: `
WordPress is where I started, and after six years and 2,000+ projects it is still the fastest way to give most businesses a website they can run themselves. I build sites that load fast, look premium and are simple for your team to update without calling a developer every week.
## Built around your goal
Every project starts with one question: what should this website achieve? More leads, more bookings, more trust? The structure, the design and every section are planned around that answer.
## Clean, lightweight and editable
I build with a custom theme or a carefully configured Elementor Pro setup, never a pile of add-on packs. You get reusable sections, global colours and fonts, and a dashboard your team can actually use.
## Courses, memberships and more
Need to sell courses or memberships? I set up LearnDash, Tutor LMS or MemberPress properly from day one: drip content, quizzes, certificates and payments.
## Ready for growth
SEO-friendly structure, schema, fast hosting setup and analytics are part of the build, not an expensive extra later.
`,
    deliverables: [
      ['Strategy & sitemap', 'A clear page structure and user journey before any design starts.'],
      ['Custom design', 'Built from your Figma file, or designed in your brand from scratch.'],
      ['Responsive build', 'Pixel-perfect on mobile, tablet and desktop.'],
      ['SEO foundations', 'Clean headings, meta tags, schema and a sitemap.'],
      ['Training video', 'A recorded walkthrough so your team can edit with confidence.'],
      ['30 days support', 'Free fixes and small tweaks after launch.'],
    ],
    faqs: [
      ['How long does a website take?', 'Most business websites take 5 to 14 days depending on the number of pages and how quickly content is ready.'],
      ['WordPress or a custom-coded site?', 'If your team needs to edit content often and you want to launch fast, WordPress is usually right. If you need custom logic, user accounts or a dashboard, a custom web app is the better fit. I’ll tell you honestly which one you need.'],
      ['Can I edit the website myself?', 'Absolutely. Every site is built so you can change text, images and pages without touching code.'],
      ['Do you provide hosting?', 'I recommend and set up reliable hosting for you, so you own the account and everything on it.'],
    ],
    seo: {
      metaTitle: 'WordPress Website Development',
      metaDescription:
        'Fast, secure WordPress websites, Elementor Pro builds and LMS platforms by a WordPress expert with 2,000+ projects delivered. From $299.',
    },
  },
  {
    match: ['Custom Web Apps & Dashboards', 'LMS & Membership Platforms'],
    title: 'Custom Web Apps & Dashboards',
    slug: 'custom-web-apps',
    icon: 'app',
    description:
      'When a website isn’t enough: client portals, admin dashboards, booking systems and SaaS MVPs built with React, Next.js and Node.js.',
    features: ['React, Next.js & Node.js', 'Admin dashboards & client portals', 'User accounts, roles & payments', 'APIs, databases & hosting'],
    startingPrice: 'From $1,200',
    timeline: '3–8 weeks',
    relatedCategory: 'Web App',
    content: `
Some businesses outgrow plugins. You need your own system: a portal where clients log in, a dashboard where your team manages orders, or the first version of the SaaS product you have been planning. That is what I build with React, Next.js and Node.js.
## Built for how your business actually works
We start by mapping your real workflow: who uses the system, what they need to see and which tasks eat their time. Then I design screens around that, not around a template.
## A dashboard you’ll enjoy using
Clean tables, filters, charts and forms that make sense on day one. Roles and permissions so each person sees only what they should.
## Modern, fast and scalable
Server-rendered pages, a proper database, secure authentication and payments with Stripe. Deployed on Vercel or your own cloud, with backups and monitoring.
## You own everything
Code on your GitHub, hosting on your account, documentation and a handover call. No lock-in.
`,
    deliverables: [
      ['Discovery & scope', 'Workflow mapping, user roles and a written scope with milestones.'],
      ['UI design', 'Clickable screens for every key page before development starts.'],
      ['Full-stack build', 'React / Next.js front end, Node.js API and a production database.'],
      ['Auth & payments', 'Secure logins, roles and permissions, Stripe subscriptions or invoices.'],
      ['Admin dashboard', 'Manage users, content, orders and reports from one place.'],
      ['Launch & handover', 'Deployment, documentation, training and 30 days of support.'],
    ],
    faqs: [
      ['What can you build?', 'Client portals, admin and analytics dashboards, booking and order systems, internal tools, marketplaces and SaaS MVPs.'],
      ['How much does a web app cost?', 'Small tools start around $1,200. Most dashboards and portals land between $2,500 and $6,000 depending on features. You get a fixed quote after a short discovery call.'],
      ['Can you connect it to my WordPress site?', 'Yes. Your marketing site can stay on WordPress while the app runs alongside it, sharing logins or data through APIs.'],
      ['Which tech stack do you use?', 'Usually Next.js (React) with Node.js, a PostgreSQL or SQLite database, and Vercel hosting. I adapt to an existing stack when needed.'],
    ],
    seo: {
      metaTitle: 'Custom Web App & Dashboard Development',
      metaDescription:
        'Custom web apps, admin dashboards, client portals and SaaS MVPs built with React, Next.js and Node.js. From $1,200.',
    },
  },
  {
    match: ['AI Automation & Integrations', 'Custom Plugins & API Integrations'],
    title: 'AI Automation & Integrations',
    slug: 'ai-automation',
    icon: 'ai',
    description:
      'Save hours every week. AI chatbots, lead and CRM automations, custom plugins and API integrations that connect your tools and do the busywork.',
    features: ['AI chatbots & assistants', 'Lead, CRM & email automations', 'n8n, Make & Zapier workflows', 'Custom plugins & API integrations'],
    startingPrice: 'From $399',
    timeline: '1–3 weeks',
    relatedCategory: 'AI Automation',
    content: `
Most teams lose hours every week copying data between apps, answering the same questions and chasing leads by hand. I find those repetitive tasks and hand them to software, using AI where it genuinely helps.
## AI that does real work
Website chatbots trained on your own content, assistants that draft replies and proposals, tools that summarise documents or classify enquiries. Built on OpenAI and Claude, with your data kept under control.
## Automations that connect everything
New form entry → CRM → WhatsApp or email follow-up → task for your team. I build these flows with n8n, Make or Zapier, or in custom code when you need more control.
## Custom plugins and APIs
When off-the-shelf plugins fall short, I build exactly what you need: payment and booking APIs, CRM and ERP syncs, webhooks and custom WordPress plugins.
## Measured in hours saved
Before we build, we estimate the time each automation saves. After launch, you see it.
`,
    deliverables: [
      ['Automation audit', 'A list of repetitive tasks, ranked by hours saved.'],
      ['AI chatbot / assistant', 'Trained on your content, added to your website or WhatsApp.'],
      ['Workflow automations', 'Forms, CRM, email, WhatsApp, Sheets and your other tools, connected.'],
      ['Custom integrations', 'Plugins, REST APIs and webhooks for anything without a ready connector.'],
      ['Monitoring', 'Alerts when something fails, so nothing breaks silently.'],
      ['Docs & training', 'A short video and a written guide for your team.'],
    ],
    faqs: [
      ['What kind of tasks can be automated?', 'Lead capture and follow-up, appointment reminders, invoicing, reporting, data entry between apps, support replies and content drafts are the most common.'],
      ['Is my data safe with AI tools?', 'I use business APIs that don’t train on your data, keep keys on your accounts, and only send the information each step actually needs.'],
      ['Do I need monthly subscriptions?', 'Sometimes a small one (for example n8n, Make or an AI API). I always choose the cheapest reliable option and tell you the running cost before we start.'],
      ['Can you add a chatbot to my WordPress site?', 'Yes. A chatbot trained on your pages, FAQs and documents can be added to any WordPress, Shopify or custom site.'],
    ],
    seo: {
      metaTitle: 'AI Automation, Chatbots & API Integrations',
      metaDescription:
        'AI chatbots, CRM and lead automations, n8n / Make / Zapier workflows, custom plugins and API integrations that save your team hours every week. From $399.',
    },
  },
  {
    match: ['WooCommerce Stores', 'eCommerce Stores'],
    title: 'eCommerce Stores',
    slug: 'woocommerce-stores',
    icon: 'cart',
    description:
      'WooCommerce and Shopify stores built to convert: clean product pages, a frictionless checkout and payment gateways that just work.',
    features: ['WooCommerce or Shopify', 'Stripe, PayPal & local gateways', 'Checkout & cart optimisation', 'Subscriptions & memberships'],
    startingPrice: 'From $499',
    timeline: '10–20 days',
    relatedCategory: 'WooCommerce',
    content: `
A store that looks good is not enough. It has to load fast, build trust and make checking out effortless, especially on mobile where most of your customers shop.
## WooCommerce or Shopify, whichever fits
WooCommerce gives you full control and no monthly platform fee. Shopify is simpler to run day to day. I build on both and help you choose honestly.
## Designed to convert
Clear product pages, smart upsells, trust badges and a short, friction-free checkout. Every step is designed to get more visitors from "browsing" to "order received".
## Payments that just work
Stripe, PayPal, local gateways, cash on delivery, subscriptions and memberships. I set them up, test them with real orders and make sure your emails go out properly.
## Easy to run day to day
Inventory, shipping zones, taxes, coupons and order management configured so you can run the store without a developer.
`,
    deliverables: [
      ['Store setup', 'Products, categories, attributes and variations configured properly.'],
      ['Checkout optimisation', 'A short, mobile-friendly checkout with fewer abandoned carts.'],
      ['Payment gateways', 'Stripe, PayPal and local payment options, fully tested.'],
      ['Shipping & tax', 'Zones, rates and tax rules for every region you sell in.'],
      ['Transactional emails', 'Branded order, shipping and account emails sent via SMTP.'],
      ['Launch checklist', 'A 20-point pre-launch check so launch day is boring.'],
    ],
    faqs: [
      ['WooCommerce or Shopify?', 'WooCommerce if you want full control, custom features and no platform fees. Shopify if you want the simplest day-to-day running. I’ll recommend one after looking at your products and plans.'],
      ['Which payment gateways do you support?', 'Stripe, PayPal, Square and most local gateways, including JazzCash and Easypaisa for Pakistan.'],
      ['Can you migrate my existing store?', 'Yes. Products, customers and orders can be migrated between Shopify and WooCommerce, with redirects to protect your SEO.'],
      ['How many products can you add?', 'Any number, imported from a spreadsheet, or I set up the first ones and train you to add the rest.'],
    ],
    seo: {
      metaTitle: 'WooCommerce & Shopify Store Development',
      metaDescription:
        'High-converting WooCommerce and Shopify stores with fast checkout, payment gateways, shipping and subscriptions set up properly. From $499.',
    },
  },
]

/** Copy-only tweaks for services that keep their content. */
const SERVICE_TWEAKS: Record<string, { description?: string; order: number }> = {
  'Speed & Core Web Vitals': { order: 4 },
  'Care, Security & Maintenance': {
    order: 5,
    description:
      'Updates, backups, uptime monitoring and security for WordPress sites and web apps, so you can focus on the business, not the website.',
  },
}

const NEW_TOOLS: [string, string, string, string][] = [
  ['Node.js', 'nodedotjs', 'Core', 'APIs, back ends and automation scripts.'],
  ['TypeScript', 'typescript', 'Core', 'Safer, cleaner code for web apps and dashboards.'],
  ['Claude', 'claude', 'AI & Automation', 'AI assistant for code, content and custom AI features.'],
  ['OpenAI', 'openai', 'AI & Automation', 'GPT models behind chatbots and AI tools.'],
  ['n8n', 'n8n', 'AI & Automation', 'Self-hostable workflow automation with AI steps.'],
  ['Make', 'make', 'AI & Automation', 'Visual automations between hundreds of apps.'],
]

export async function applyPositioning(payload: Payload, req?: PayloadRequest) {
  const ctx = { req, overrideAccess: true, depth: 0 } as const

  /* ---------------- Site settings ---------------- */
  await payload.updateGlobal({
    slug: 'site-settings',
    ...ctx,
    data: {
      metaDescription:
        'Habib ur Rehman, full-stack web developer and WordPress expert. Websites, custom web apps, dashboards and AI automations for businesses worldwide. 2,000+ projects delivered since 2020.',
      email: 'habib@habiburrehman.tech',
    },
  })

  /* ---------------- Home page ---------------- */
  const home = await payload.findGlobal({ slug: 'home-page', ...ctx })
  await payload.updateGlobal({
    slug: 'home-page',
    ...ctx,
    data: {
      heroHeadline: 'I build {rotate}\nthat grow businesses.',
      heroRotatingWords: [{ word: 'websites' }, { word: 'web apps' }, { word: 'dashboards' }, { word: 'AI automations' }],
      heroSubheading:
        'Full-stack web developer and WordPress expert. From fast WordPress and WooCommerce sites to custom React / Next.js apps and AI automations, built by someone who has shipped 2,000+ projects since 2020.',
      toolsHeadline: 'Crafted with tools that power\nthe modern *web.*',
      toolsButton: 'View My Full Toolkit',
      introRoles: [
        { label: 'Full-Stack Developer' },
        { label: 'WordPress Expert' },
        { label: 'AI Automation' },
        { label: 'Mentor' },
      ],
      introQuote:
        'I started with WordPress in 2020 and went deep: custom themes, WooCommerce stores, LMS platforms and plugins for clients in the US, UK, Europe and Asia. That’s where 2,000+ projects came from.\n\nThen the web changed, and so did I. Today I also build custom web apps with React, Next.js and Node.js, dashboards that run real businesses, and AI automations that save teams hours every week. One developer, end to end: I plan it, build it, launch it and keep it running.',
      stats: [
        { value: '2K+', label: 'Web projects\ndelivered' },
        { value: '6+', label: 'Years of\nexperience' },
        { value: '1.5K+', label: 'Global clients\nserved' },
      ],
      servicesEyebrow: 'What I Build',
      servicesHeadline: 'Websites, web apps &\n*automations* that work.',
      servicesBlurb:
        'Three things, done properly: WordPress & eCommerce sites, custom web apps, and AI automation. One developer from the first wireframe to launch and beyond.',
      processEyebrow: 'How I Work',
      processHeadline: 'From first call to\n*launch day.*',
      processSteps: [
        { title: 'Discover', text: 'A short call to understand your business, your goal and what success looks like. You get a clear scope and a fixed quote.' },
        { title: 'Design', text: 'Wireframes and screens in your brand, so you see exactly what you’re getting before a line of code is written.' },
        { title: 'Build', text: 'Clean, fast development with regular updates and a live preview link you can check anytime.' },
        { title: 'Launch', text: 'Testing on every device, SEO and speed checks, then a smooth go-live with zero downtime.' },
        { title: 'Grow', text: 'Training, 30 days of support, and ongoing care, improvements or automations as your business grows.' },
      ],
      workBlurb:
        'From local businesses to global brands, every project starts with one question: what should this achieve? Then I build exactly that, fast, clean and ready to scale.\n\nWordPress sites, WooCommerce stores, custom web apps, dashboards and automations, here are a few favourites.',
      videoReviewsHeadline: 'Hear it from my *clients.*',
      toolkit: {
        eyebrow: home.toolkit?.eyebrow || 'Courses & Toolkits',
        title: 'The Builder’s Toolkit',
        description:
          'The exact checklists, templates, AI prompts and tool stack I use on every client project: WordPress, web apps and automation. Free, straight to your inbox.',
      },
      mentorship: {
        eyebrow: home.mentorship?.eyebrow || 'Consultations & Mentorships',
        title: home.mentorship?.title || 'One on One Mentorship',
        description:
          'Stuck on a project, your pricing or your first clients? I’ve taught WordPress to dozens of developers and built 2,000+ projects. Book a call and leave with a clear, practical plan.\n\nWordPress, full-stack, AI tools or freelancing: we’ll fix what’s blocking you and map out the next steps. No fluff, just what works.',
      },
    },
  })

  /* ---------------- About page ---------------- */
  await payload.updateGlobal({
    slug: 'about-page',
    ...ctx,
    data: {
      headline: 'Hi, I’m Habib,\nI build things that *perform.*',
      story: toLexical(`
I started the way most freelancers do, with curiosity, a laptop and no roadmap. In **2020** I delivered my first paid WordPress website. I was proud of it for about a week, until I realised how much I still didn’t know.
So I kept building. Themes, plugins, stores, broken sites, fixed sites. I missed deadlines, undercharged for years and learned every lesson the hard way.
That curiosity turned into **2,000+ delivered projects** for **1,500+ clients** across the US, UK, Europe and Asia: WooCommerce stores, LMS platforms, corporate websites and custom plugins. Along the way I started teaching, and helped dozens of young developers land their first WordPress clients.
Then AI arrived, and the job changed. Nobody is "just" one thing anymore. I went full-stack: **React, Next.js and Node.js** for custom web apps and dashboards, and **AI automation** for the repetitive work that eats a team’s week.
Today **hur.** is a one-person studio with three things done properly: **WordPress & eCommerce**, **custom web apps** and **AI automation**, plus mentorship for developers who want to grow faster than I did.
`),
      builderLeft:
        'I believe a website or app is a business tool first and a piece of design second. Every decision, every feature, every pixel, has to earn its place by making the business faster, clearer or more profitable.',
      builderRight:
        'That mindset is why clients come back. I don’t ship and disappear; I build things people can run, grow and be proud of, and I teach the next generation of developers to do the same.',
      focus: [
        { icon: 'wordpress', title: 'WordPress & eCommerce', text: 'Custom themes, Elementor, WooCommerce, Shopify and LMS, built clean and easy to manage.' },
        { icon: 'app', title: 'Custom Web Apps', text: 'React, Next.js and Node.js portals, dashboards and SaaS MVPs, built around your workflow.' },
        { icon: 'ai', title: 'AI & Automation', text: 'Chatbots, CRM flows and integrations that take repetitive work off your team’s plate.' },
        { icon: 'speed', title: 'Performance & SEO', text: 'Core Web Vitals, caching and lean code. Speed is a feature, not an afterthought.' },
        { icon: 'design', title: 'UI / UX Design', text: 'Interfaces that feel premium, guide visitors and convert on every screen size.' },
        { icon: 'graduation', title: 'Mentorship', text: 'Helping developers and freelancers learn faster, price better and win global clients.' },
      ],
      timeline: [
        { year: '2020', title: 'The first website', text: 'Delivered my first paid WordPress project and caught the bug.' },
        { year: '2021', title: 'Going deep on WordPress', text: 'Themes, WooCommerce, LMS and speed optimisation, project after project.' },
        { year: '2022', title: 'Founded hur.', text: 'Went full-time independent, working with clients worldwide, and started mentoring.' },
        { year: '2023', title: '1,000+ clients', text: 'Long-term partnerships with agencies and startups across the US, UK and Europe.' },
        { year: '2024', title: '2K+ projects', text: 'Crossed 2,000 delivered projects and launched one-on-one mentorship.' },
        { year: '2025', title: 'Full-stack & AI', text: 'Custom web apps with React, Next.js and Node.js, plus AI automations for clients.' },
        { year: '2026', title: 'Building in public', text: 'Sharing builds, tutorials, toolkits and the Dil Ki Baat letter with developers everywhere.' },
      ],
    },
  })

  /* ---------------- Mentorship FAQ ---------------- */
  const mentor = await payload.findGlobal({ slug: 'mentorship-page', ...ctx })
  if (mentor.faq?.length) {
    await payload.updateGlobal({
      slug: 'mentorship-page',
      ...ctx,
      data: {
        faq: mentor.faq.map((f) =>
          f.question === 'Who is mentorship for?'
            ? {
                question: f.question,
                answer:
                  'Freelancers, junior developers and founders: anyone learning WordPress, moving into full-stack development, using AI tools in their work, or building a web-development career.',
              }
            : { question: f.question, answer: f.answer },
        ),
      },
    })
  }

  /* ---------------- Services ---------------- */
  const { docs: services } = await payload.find({ collection: 'services', limit: 50, ...ctx })
  for (const [order, s] of SERVICES.entries()) {
    const doc = services.find((d) => s.match.includes(d.title))
    const data = {
      title: s.title,
      slug: s.slug,
      icon: s.icon as never,
      description: s.description,
      features: s.features.map((text) => ({ text })),
      startingPrice: s.startingPrice,
      timeline: s.timeline,
      relatedCategory: s.relatedCategory as never,
      content: toLexical(s.content) as never,
      deliverables: s.deliverables.map(([title, text]) => ({ title, text })),
      faqs: s.faqs.map(([question, answer]) => ({ question, answer })),
      seo: s.seo,
      order,
    }
    if (doc) await payload.update({ collection: 'services', id: doc.id, data, ...ctx })
    else await payload.create({ collection: 'services', data, ...ctx })
  }
  for (const d of services) {
    const t = SERVICE_TWEAKS[d.title]
    if (t) await payload.update({ collection: 'services', id: d.id, data: t, ...ctx })
  }

  /* ---------------- Tools ---------------- */
  const { docs: tools } = await payload.find({ collection: 'tools', limit: 200, ...ctx })
  const maxOrder = Math.max(0, ...tools.map((t) => t.order ?? 0))
  for (const [i, [name, icon, category, description]] of NEW_TOOLS.entries()) {
    if (tools.some((t) => t.name.toLowerCase() === name.toLowerCase())) continue
    await payload.create({
      collection: 'tools',
      data: { name, icon, category: category as never, description, order: maxOrder + 1 + i, showInMarquee: true },
      ...ctx,
    })
  }
  const zapier = tools.find((t) => t.name === 'Zapier')
  if (zapier) await payload.update({ collection: 'tools', id: zapier.id, data: { category: 'AI & Automation' as never }, ...ctx })
}
