import path from 'path'
import type { Payload } from 'payload'
import { toLexical } from './lexical'
import { serviceDetailData } from './serviceDetails'

const img = (file: string) => path.resolve(process.cwd(), 'public/images', file)

/**
 * Fills an empty database with starter content so the site looks complete on first run.
 * Runs once, it does nothing if any service already exists.
 * Everything here is editable (or deletable) from /admin.
 */
export async function seed(payload: Payload) {
  const existing = await payload.count({ collection: 'services' })
  if (existing.totalDocs > 0) return

  payload.logger.info('Seeding starter content…')

  const upload = async (file: string, alt: string) =>
    (await payload.create({ collection: 'media', data: { alt }, filePath: img(file) })).id

  const covers = {
    optimized: await upload('site-optimized.webp', 'Code editor showing a site optimisation function'),
    strategy: await upload('strategy.webp', 'Strategy notebook on a desk next to a laptop'),
    desk: await upload('desk-code.webp', 'Habib coding at his desk'),
    wordpress: await upload('desk-wordpress.webp', 'Habib working in the WordPress dashboard'),
    lamp: await upload('laptop-lamp.webp', 'Habib working on a laptop under warm light'),
    cafe: await upload('cafe-sitting.webp', 'Habib sitting at a café'),
  }

  // ---------- Services ----------
  const services = [
    {
      title: 'Custom WordPress Development',
      icon: 'wordpress',
      description:
        'Hand-built themes and sites that are fast, secure and easy for your team to edit, no bloated page-builder soup.',
      features: ['Custom theme or Elementor Pro build', 'Pixel-perfect from Figma', 'Editable by your team', 'SEO-ready structure'],
      startingPrice: 'From $299',
      timeline: '5–14 days',
    },
    {
      title: 'WooCommerce Stores',
      icon: 'cart',
      description:
        'Online stores built to convert: clean product pages, a frictionless checkout and payment gateways that just work.',
      features: ['Stripe, PayPal & local gateways', 'Checkout & cart optimisation', 'Subscriptions & memberships', 'Inventory & shipping setup'],
      startingPrice: 'From $499',
      timeline: '10–20 days',
    },
    {
      title: 'Speed & Core Web Vitals',
      icon: 'speed',
      description:
        'Slow sites lose money. I diagnose and fix hosting, plugins, images and database bloat until your site flies.',
      features: ['GTmetrix / PageSpeed audit', 'Caching & CDN setup', 'Image & script optimisation', 'Database clean-up'],
      startingPrice: 'From $149',
      timeline: '2–4 days',
    },
    {
      title: 'Custom Plugins & API Integrations',
      icon: 'plug',
      description:
        'When off-the-shelf plugins fall short, I build exactly what you need, CRMs, payment APIs, booking systems and more.',
      features: ['Custom plugin development', 'REST API & webhooks', 'CRM / ERP integrations', 'Clean, documented code'],
      startingPrice: 'From $249',
      timeline: '5–15 days',
    },
    {
      title: 'LMS & Membership Platforms',
      icon: 'graduation',
      description:
        'Sell courses and memberships with LearnDash, Tutor LMS or MemberPress, set up properly from day one.',
      features: ['Course & quiz setup', 'Drip content & memberships', 'Payments & certificates', 'Student dashboards'],
      startingPrice: 'From $599',
      timeline: '10–25 days',
    },
    {
      title: 'Care, Security & Maintenance',
      icon: 'shield',
      description:
        'Updates, backups, uptime monitoring and malware clean-ups, so you can focus on the business, not the website.',
      features: ['Weekly updates & backups', 'Malware removal & hardening', 'Uptime monitoring', 'Priority support'],
      startingPrice: 'From $49/mo',
      timeline: 'Ongoing',
    },
  ]
  for (const [order, s] of services.entries()) {
    await payload.create({
      collection: 'services',
      data: { ...s, icon: s.icon as never, features: s.features.map((text) => ({ text })), order, ...serviceDetailData(s.title) },
    })
  }

  // ---------- Tools ----------
  const tools: [string, string, string, string][] = [
    ['WordPress', 'wordpress', 'Core', 'The CMS behind 40%+ of the web, and every project I ship.'],
    ['WooCommerce', 'woocommerce', 'eCommerce', 'Flexible, open-source eCommerce for WordPress.'],
    ['Elementor', 'elementor', 'Builders', 'Visual building, used the right way, without the bloat.'],
    ['PHP', 'php', 'Core', 'Custom themes, plugins and integrations.'],
    ['JavaScript', 'javascript', 'Core', 'Interactive UI and front-end polish.'],
    ['React', 'react', 'Core', 'Modern interfaces and headless front-ends.'],
    ['Next.js', 'nextdotjs', 'Core', 'Lightning-fast headless sites, like this one.'],
    ['MySQL', 'mysql', 'Core', 'Database tuning and clean-ups.'],
    ['Tailwind CSS', 'tailwindcss', 'Design', 'Utility-first styling for custom builds.'],
    ['Figma', 'figma', 'Design', 'Design hand-off and prototypes.'],
    ['Yoast SEO', 'yoast', 'Performance', 'On-page SEO and schema.'],
    ['Cloudflare', 'cloudflare', 'Performance', 'CDN, caching and security at the edge.'],
    ['Google Analytics', 'googleanalytics', 'Performance', 'Tracking what actually converts.'],
    ['Stripe', 'stripe', 'eCommerce', 'Payments, subscriptions and invoices.'],
    ['Shopify', 'shopify', 'eCommerce', 'When a store is better off on Shopify, I build there too.'],
    ['Mailchimp', 'mailchimp', 'Workflow', 'Email capture and automations.'],
    ['Zapier', 'zapier', 'Workflow', 'No-code automations between your apps.'],
    ['GitHub', 'github', 'Workflow', 'Version control for every serious build.'],
    ['cPanel', 'cpanel', 'Workflow', 'Hosting, email and server management.'],
    ['Hostinger', 'hostinger', 'Workflow', 'Affordable, fast WordPress hosting.'],
    ['Webflow', 'webflow', 'Builders', 'For marketing sites that need Webflow.'],
    ['Vercel', 'vercel', 'Workflow', 'Deploying modern front-ends in seconds.'],
  ]
  for (const [order, [name, icon, category, description]] of tools.entries()) {
    await payload.create({ collection: 'tools', data: { name, icon, category: category as never, description, order } })
  }

  // ---------- Projects (sample case studies, replace with real ones) ----------
  const projects = [
    ['Brewly Coffee Co.', 'WooCommerce', 'orange', 'Coffee & subscriptions', 'USA', 'A subscription-first WooCommerce store for a specialty coffee roaster, with a one-page checkout and recurring billing.', [['2.1s', 'Load time'], ['+38%', 'Subscriptions']]],
    ['Learnify Academy', 'LMS', 'forest', 'Online education', 'UK', 'LearnDash platform with 40+ courses, drip content, quizzes, certificates and a custom student dashboard.', [['3.2K', 'Students'], ['40+', 'Courses']]],
    ['Nordic Build Group', 'WordPress', 'sage', 'Construction', 'Norway', 'Corporate website with project galleries, a careers portal and a multilingual setup in three languages.', [['3', 'Languages'], ['95', 'PageSpeed']]],
    ['Glow Skincare', 'WooCommerce', 'cream', 'Beauty & cosmetics', 'UAE', 'Beauty store with product bundles, a skin-quiz recommender and Arabic/English support.', [['+52%', 'AOV'], ['1.6s', 'Load time']]],
    ['FitTrack Pro', 'Custom Plugin', 'forest', 'Health & fitness', 'Canada', 'A custom plugin that syncs workout plans from a third-party API into member dashboards.', [['12K', 'Members'], ['0', 'Manual syncs']]],
    ['Urban Nest Realty', 'WordPress', 'orange', 'Real estate', 'Pakistan', 'Property listings with advanced search filters, agent profiles and WhatsApp lead capture.', [['600+', 'Listings'], ['3x', 'Leads']]],
    ['Launchpad SaaS', 'Landing Page', 'sage', 'SaaS', 'USA', 'A high-converting launch page built from Figma with animated sections and A/B-tested CTAs.', [['8.4%', 'Conversion'], ['0.9s', 'LCP']]],
    ['Heritage Rugs', 'Redesign', 'cream', 'Home décor', 'Germany', 'A full redesign and speed overhaul of a 9-second WooCommerce store, no migration needed.', [['9s → 1.8s', 'Load time'], ['-34%', 'Bounce']]],
    ['MediCare Clinic', 'WordPress', 'forest', 'Healthcare', 'Australia', 'Clinic website with online appointment booking, doctor profiles and HIPAA-friendly forms.', [['1.2K', 'Bookings/mo'], ['98', 'SEO score']]],
    ['Taste of Lahore', 'WordPress', 'orange', 'Restaurant', 'UK', 'Restaurant site with an online menu, table reservations and integrated delivery ordering.', [['+70%', 'Online orders'], ['1.4s', 'Load time']]],
  ] as const
  for (const [order, [title, category, tone, industry, country, summary, results]] of projects.entries()) {
    await payload.create({
      collection: 'projects',
      data: {
        title,
        category: category as never,
        tone: tone as never,
        industry,
        client: country,
        year: String(2026 - (order % 3)),
        summary,
        featured: order < 8,
        order,
        stack: ['WordPress', category === 'WooCommerce' ? 'WooCommerce' : 'Elementor Pro', 'Cloudflare'].map((name) => ({ name })),
        results: results.map(([value, label]) => ({ value, label })),
        content: toLexical(`
## The challenge
${summary} The client needed a site that looked premium, loaded fast on mobile and was simple for their team to update.
## What I did
- Planned the structure and user journey around the main conversion goal
- Built a clean, lightweight theme with reusable sections
- Optimised images, caching and scripts for Core Web Vitals
- Trained the team to manage content on their own
## The result
A fast, scalable website the client fully owns, and measurable business results within the first month.
`),
      },
    })
  }

  // ---------- Testimonials (samples, replace with real client reviews) ----------
  const testimonials = [
    ['Sarah Mitchell', 'Founder, Brewly Coffee Co., USA', 'Habib rebuilt our store in under two weeks. Checkout is smoother, the site is twice as fast and our subscriptions jumped right after launch.'],
    ['James Carter', 'Director, Learnify Academy, UK', 'He understood our LMS needs better than we did. Clear communication, daily updates and zero surprises on the invoice.'],
    ['Ayesha Khan', 'Owner, Urban Nest Realty, Pakistan', 'Professional, fast and genuinely cares about results. Our leads tripled after the new website went live.'],
    ['Lukas Becker', 'CEO, Heritage Rugs, Germany', 'Our store went from 9 seconds to under 2. No redesign, no migration. He simply knew where to look.'],
    ['Omar Al-Fahim', 'Marketing Lead, Glow Skincare, UAE', 'The bilingual setup was flawless. Habib is now our go-to developer for everything WordPress.'],
    ['Emily Watson', 'Founder, Launchpad SaaS, USA', 'From Figma to a live, animated landing page in five days. It converts better than anything we had before.'],
  ]
  for (const [order, [name, role, quote]] of testimonials.entries()) {
    await payload.create({ collection: 'testimonials', data: { name, role, quote, rating: 5, order } })
  }

  // ---------- Blog posts ----------
  const posts: { title: string; category: string; excerpt: string; cover: number | string; readTime: number; featured?: boolean; body: string; date: string }[] = [
    {
      title: 'Your WordPress site is slow. Here’s my 5-minute diagnosis',
      category: 'Performance',
      excerpt: 'The exact checklist I run on every client project before touching a single plugin, and why 80% of “slow WordPress” cases come down to five things.',
      cover: covers.optimized,
      readTime: 5,
      featured: true,
      date: '2026-10-14',
      body: `
I’ve optimised hundreds of WordPress sites. Almost every “my site is slow” complaint comes down to the same five things. Here’s the 5-minute diagnosis I run before I touch anything.
## 1. Run GTmetrix, look at TTFB first, not the score
If your **Time To First Byte is over 600ms**, your hosting is the problem, not your plugins. No amount of caching plugins will fix a slow server.
## 2. Count your active plugins
Over 20? At least five of them are doing nothing but loading scripts on every page. Audit them ruthlessly.
## 3. Check your images
One unoptimised hero image can weigh more than your entire theme. Convert to **WebP**, set proper dimensions and lazy-load everything below the fold.
## 4. Look at your homepage requests
Over 80 HTTP requests is death by a thousand cuts, fonts, icon packs, sliders, tracking scripts. Combine, defer or remove.
## 5. Test without your page-builder add-ons
Elementor isn’t slow. The six add-on packs you installed are.
> A fast, boring website outperforms a slow, beautiful one. Every time.
Save this for your next project, and if you want the full toolkit I use, it’s free on this site.
`,
    },
    {
      title: 'From a $30 website to 2,000 projects: what I learned',
      category: 'Dil Ki Baat',
      excerpt: 'Four years ago I delivered my first WordPress website for $30. Here are the three lessons nobody taught me, learned the hard way.',
      cover: covers.lamp,
      readTime: 4,
      featured: true,
      date: '2026-10-07',
      body: `
Four years ago, I delivered my first WordPress website for **$30**. Last month, I crossed **2,000 delivered projects**.
Nobody gave me a roadmap. I broke sites, missed deadlines and undercharged for years, and slowly learned what actually matters in this work.
## 1. Speed beats perfection
Clients feel momentum. A good version shipped today beats a perfect version shipped next month.
## 2. Communication is 50% of the job
Code is the other 50%. A short daily update has saved more projects than any clever function I’ve written.
## 3. Fast and boring wins
A fast, simple website outperforms a slow, beautiful one. Every single time.
From here on, I’m sharing everything I’ve learned, real tutorials, real numbers and real mistakes. Dil ki baat hogi, sugar-coating nahi.
`,
    },
    {
      title: 'How I took a WooCommerce store from 9s to 1.8s, without a redesign',
      category: 'WooCommerce',
      excerpt: 'No migration, no new theme. Four fixes, under six hours of work, and a store that finally stopped bleeding customers at checkout.',
      cover: covers.wordpress,
      readTime: 6,
      date: '2026-09-29',
      body: `
A client came to me with a WooCommerce store loading in **9 seconds**. Cart abandonment was brutal and sales were flat.
## What we did
- Replaced four heavy plugins with two lightweight ones
- Converted every image to WebP with lazy loading
- Cleaned 14,000 junk rows from the database
- Set up proper object caching
## The result after two weeks
- Load time: 9s → 1.8s
- Bounce rate down 34%
- Conversions noticeably up within the first month
Total time invested: under six hours. Most stores don’t need a rebuild, they need someone who knows where to look.
`,
    },
    {
      title: 'Elementor sites that don’t look like Elementor sites',
      category: 'Design',
      excerpt: 'Page builders get a bad reputation because of how they’re used. Here’s how I build Elementor sites that look custom and stay fast.',
      cover: covers.desk,
      readTime: 5,
      date: '2026-09-18',
      body: `
Elementor gets blamed for a lot of ugly, slow websites. The tool isn’t the problem, the defaults are.
## Start with a design system, not a template
Define your fonts, colours and spacing once in Site Settings. Every section then inherits them, and the site looks consistent instead of stitched together.
## Use containers, not nested sections
Flexbox containers produce far less HTML than the old section → column → widget structure.
## Say no to add-on packs
Every add-on pack loads its own CSS and JS. Most of what they offer can be done with core widgets and a few lines of custom CSS.
## Design for mobile first
Most of your visitors are on a phone. Design there first, then scale up.
`,
    },
    {
      title: 'How I price WordPress projects as a freelancer',
      category: 'Freelancing',
      excerpt: 'Hourly, fixed or value-based? The pricing model I use today, the mistakes I made early on, and a simple formula you can steal.',
      cover: covers.strategy,
      readTime: 7,
      date: '2026-09-05',
      body: `
For my first two years, I priced projects by guessing what the client could afford. It was a terrible system.
## Price the outcome, not the hours
A store that makes the client $10K a month is worth more than “30 hours of work”. Ask about the business goal first.
## Use three packages
Give clients a basic, a recommended and a premium option. Most people pick the middle one, so make it the one you actually want to sell.
## Always charge a deposit
50% up front. It filters out unserious clients and protects your time.
## Raise prices every ten projects
If nobody pushes back on your price, it’s too low.
`,
    },
    {
      title: 'The WooCommerce launch checklist I use for every store',
      category: 'WooCommerce',
      excerpt: 'Twenty things to verify before your store goes live, from tax settings to transactional emails, so launch day is boring (in a good way).',
      cover: covers.cafe,
      readTime: 6,
      date: '2026-08-22',
      body: `
Launch day should be boring. Here’s the checklist I run on every WooCommerce store before it goes live.
## Payments & checkout
- Test every gateway with a real low-value order
- Check tax and shipping rules for each region
- Make sure guest checkout is enabled
## Emails
- Customise order confirmation and shipping emails
- Send emails through SMTP, not PHP mail
## Performance & security
- Enable caching but exclude cart, checkout and my-account
- Set up daily backups and a firewall
## Legal
- Privacy policy, refund policy and terms linked in the footer
`,
    },
  ]
  for (const p of posts) {
    await payload.create({
      collection: 'posts',
      data: {
        title: p.title,
        category: p.category as never,
        excerpt: p.excerpt,
        coverImage: p.cover as never,
        readTime: p.readTime,
        featured: p.featured ?? false,
        publishedAt: new Date(p.date).toISOString(),
        content: toLexical(p.body) as never,
        _status: 'published',
      },
    })
  }

  // ---------- Globals ----------
  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      siteTitle: 'Habib ur Rehman',
      tagline: 'Design Smart. Develop Fast. Deliver Value.',
      metaDescription:
        'WordPress developer & mentor. 2K+ fast, scalable websites delivered for 1.5K+ clients worldwide, WooCommerce, LMS, custom plugins and speed optimisation.',
      email: 'hello@habiburrehman.tech',
      location: 'Pakistan · Working worldwide',
      socials: [{ platform: 'linkedin', url: 'https://www.linkedin.com/in/habibrrehman' }],
      announcementEnabled: false,
    },
  })

  await payload.updateGlobal({
    slug: 'home-page',
    data: {
      heroHeadline: 'Turbocharge your *brand.*\nReach millions online',
      heroSubheading:
        'Fast, scalable WordPress websites that turn visitors into customers, built by a developer who has shipped 2,000+ of them.',
      heroProof: 'Read by freelancers, clients, and tech lovers',
      toolsHeadline: 'Crafted experiences with tools\nthat power the *web.*',
      toolsButton: 'View All Tools & Plugins',
      introTitle: 'I’m Habib',
      introRoles: [{ label: 'Developer' }, { label: 'Designer' }, { label: 'Tech Specialist' }],
      introQuote:
        'With over 4 years of hands-on experience in WordPress development, I build fast, functional and user-friendly websites that turn ideas into scalable digital solutions.\n\nFrom WooCommerce stores and LMS platforms to custom plugins and API integrations, I’ve partnered with startups, agencies and business owners across the US, UK, Europe and Asia to build websites that actually perform.',
      stats: [
        { value: '2K+', label: 'Web projects\ndelivered' },
        { value: '4+', label: 'Years of\nexperience' },
        { value: '1.5K+', label: 'Global clients\nserved' },
      ],
      servicesEyebrow: 'What I Build',
      servicesHeadline: 'Everything your website needs to *grow.*',
      servicesBlurb:
        'One developer, end to end, from the first wireframe to a store that sells while you sleep.',
      workHeadline: 'Delivered 2K+ high-impact web projects with purpose & *precision.*',
      workProof: '1,000+ happy customers',
      workBlurb:
        'From local businesses to global brands, every project starts with one question: what should this website achieve? Then I build exactly that, fast, clean and ready to scale.\n\nWooCommerce stores, LMS platforms, corporate sites, landing pages and custom plugins, here are a few favourites.',
      testimonialsHeadline: 'Clients who stopped worrying about their *website.*',
      toolkit: {
        eyebrow: 'Courses & Toolkits',
        title: 'Ultimate WordPress Power Toolkit',
        description:
          'The exact plugins, settings and checklists I use on every client project: speed, security, SEO and WooCommerce. Free, straight to your inbox.',
      },
      mentorship: {
        eyebrow: 'Consultations & Mentorships',
        title: 'One on One Mentorship',
        description:
          'Stuck on a project, your pricing or your first clients? Book a call and get a clear, practical plan from someone who has done it 2,000 times.\n\nWe’ll fix your website, sharpen your freelance offer and map out the next steps to grow. No fluff, just what works.',
      },
      newsletterTitle: 'Dil Ki Baat Letter',
      newsletterDescription:
        'Join my Dil Ki Baat letter for raw insights, practical dev tips, and stories from the freelancer life.',
    },
  })

  await payload.updateGlobal({
    slug: 'about-page',
    data: {
      headline: 'Hi, I’m Habib,\nI build websites that *perform.*',
      story: toLexical(`
I started the way most freelancers do, with curiosity, a laptop and no roadmap. My first paid WordPress website earned me **$30**. I was proud of it for about a week, until I realised how much I still didn’t know.
So I kept building. Themes, plugins, stores, broken sites, fixed sites. I missed deadlines, undercharged for years and learned every lesson the hard way.
Over the next four years that curiosity turned into **2,000+ delivered projects** for **1,500+ clients** across the US, UK, Europe and Asia, WooCommerce stores, LMS platforms, corporate websites and custom plugins.
In 2022 I started **hur.**, my independent web practice, with one simple promise: **Design Smart. Develop Fast. Deliver Value.**
Today I split my time between client work and teaching. Through one-on-one mentorship and the Dil Ki Baat letter, I share everything I’ve learned with freelancers and developers who want to grow faster than I did.
`),
      builderHeadline: 'Life as a *builder.*',
      builderLeft:
        'I believe a website is a business tool first and a piece of design second. Every decision, every plugin, every pixel, has to earn its place by making the site faster, clearer or more profitable.',
      builderRight:
        'That mindset is why clients come back. I don’t just ship a website and disappear; I build things people can run, grow and be proud of, and I teach the next generation of freelancers to do the same.',
      focus: [
        { icon: 'wordpress', title: 'WordPress Development', text: 'Custom themes, Elementor builds and clean architecture that your team can actually manage.' },
        { icon: 'cart', title: 'eCommerce', text: 'WooCommerce stores designed around one goal, more completed checkouts.' },
        { icon: 'speed', title: 'Performance', text: 'Core Web Vitals, caching and lean code. Speed is a feature, not an afterthought.' },
        { icon: 'plug', title: 'Integrations', text: 'Custom plugins, REST APIs and automations that connect your site to the rest of your business.' },
        { icon: 'design', title: 'UI / UX Design', text: 'Interfaces that feel premium, guide visitors and convert on every screen size.' },
        { icon: 'graduation', title: 'Mentorship', text: 'Helping freelancers and developers price better, deliver faster and win global clients.' },
      ],
      timeline: [
        { year: '2021', title: 'The $30 website', text: 'Delivered my first paid WordPress project and caught the bug.' },
        { year: '2022', title: 'Founded hur.', text: 'Went full-time independent, working with clients worldwide.' },
        { year: '2023', title: '500 projects', text: 'Specialised in WooCommerce, LMS and speed optimisation.' },
        { year: '2024', title: '1,000+ clients', text: 'Long-term partnerships with agencies and startups across the US, UK and Europe.' },
        { year: '2025', title: '2K+ projects', text: 'Crossed 2,000 delivered websites and launched one-on-one mentorship.' },
        { year: '2026', title: 'Teaching in public', text: 'Sharing tutorials, toolkits and the Dil Ki Baat letter with freelancers everywhere.' },
      ],
    },
  })

  await payload.updateGlobal({
    slug: 'mentorship-page',
    data: {
      headline: 'Grow faster with a *mentor.*',
      intro:
        'Practical, one-on-one guidance for freelancers, developers and founders. We look at your exact situation and leave the call with a plan you can act on the same day.',
      plans: [
        {
          name: 'Quick Fix Call',
          duration: '30 minutes',
          price: '$30',
          description: 'One focused problem, solved. Ideal for a website issue, a pricing question or a client situation.',
          features: [{ text: 'Screen-share review' }, { text: 'Action plan by email' }, { text: '7 days of follow-up questions' }],
          cta: 'Book 30 Mins',
        },
        {
          name: 'Deep Dive Session',
          duration: '60 minutes',
          price: '$55',
          description: 'A full review of your freelance business or website, with a step-by-step growth roadmap.',
          features: [{ text: 'Everything in Quick Fix' }, { text: 'Portfolio & profile review' }, { text: 'Custom 30-day roadmap' }, { text: '14 days of follow-up' }],
          cta: 'Book 60 Mins',
          highlighted: true,
        },
        {
          name: 'Monthly Mentorship',
          duration: '4 calls / month',
          price: '$149',
          description: 'Ongoing accountability while you land clients, ship projects and level up your skills.',
          features: [{ text: 'Weekly 45-minute calls' }, { text: 'Unlimited chat support' }, { text: 'Project & code reviews' }, { text: 'Templates & toolkits' }],
          cta: 'Start Mentorship',
        },
      ],
      topics: [
        { text: 'Landing your first international clients' },
        { text: 'Pricing, proposals and packages' },
        { text: 'Fiverr, Upwork & LinkedIn profiles' },
        { text: 'WordPress & WooCommerce problem solving' },
        { text: 'Speed optimisation & Core Web Vitals' },
        { text: 'Building a personal brand as a developer' },
      ],
      faq: [
        { question: 'Who is mentorship for?', answer: 'Freelancers, junior developers and founders who work with WordPress or want to build a web-development career.' },
        { question: 'How do calls happen?', answer: 'On Google Meet or Zoom. You’ll get a link and a short questionnaire after booking so we can make the most of the time.' },
        { question: 'Can we talk in Urdu?', answer: 'Of course, English, Urdu or a mix of both. Whatever helps you most.' },
        { question: 'What if I need to reschedule?', answer: 'Just let me know at least 24 hours in advance and we’ll find a new time.' },
      ],
    },
  })

  payload.logger.info('Seed complete.')
}
