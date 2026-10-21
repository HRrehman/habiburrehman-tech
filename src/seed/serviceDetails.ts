import { toLexical } from './lexical'

type Detail = {
  relatedCategory: string
  content: string
  deliverables: [string, string][]
  faqs: [string, string][]
}

/** Long-form content for each single service page, keyed by service title. */
export const SERVICE_DETAILS: Record<string, Detail> = {
  'Custom WordPress Development': {
    relatedCategory: 'WordPress',
    content: `
Your website is often the first conversation a customer has with your business. I build WordPress sites that make that conversation easy: fast to load, clear to navigate and simple for your team to update without calling a developer every week.
## Built around your goal
Every project starts with one question: what should this website achieve? More leads, more bookings, more trust? The structure, the design and every section are planned around that answer.
## Clean, lightweight and editable
I build with a custom theme or a carefully configured Elementor Pro setup, never a pile of add-on packs. You get reusable sections, global colours and fonts, and a dashboard your team can actually use.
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
      ['Do I need to provide the content?', 'Ideally yes, but I can help structure it and write placeholder copy that you refine.'],
      ['Can I edit the website myself?', 'Absolutely. Every site is built so you can change text, images and pages without touching code.'],
      ['Do you provide hosting?', 'I recommend and set up reliable hosting for you, so you own the account and everything on it.'],
    ],
  },
  'WooCommerce Stores': {
    relatedCategory: 'WooCommerce',
    content: `
A store that looks good is not enough. It has to load fast, build trust and make checking out effortless, especially on mobile where most of your customers shop.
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
      ['How many products can you add?', 'I can import any number of products from a spreadsheet, or set up the first ones and train you to add the rest.'],
      ['Which payment gateways do you support?', 'Stripe, PayPal, Square and most local gateways, including JazzCash and Easypaisa for Pakistan.'],
      ['Can you migrate my store from Shopify?', 'Yes. Products, customers and orders can be migrated to WooCommerce with redirects to protect your SEO.'],
      ['Will my store be fast?', 'Speed is part of every build: optimised images, caching and a lean plugin stack.'],
    ],
  },
  'Speed & Core Web Vitals': {
    relatedCategory: 'Redesign',
    content: `
Every extra second of loading costs you visitors, rankings and sales. Most slow WordPress sites do not need a rebuild. They need someone who knows where to look.
## Diagnosis first
I start with a full audit: hosting response time, plugins, images, scripts, database size and Core Web Vitals. You get a clear report of what is slowing the site down and why.
## Fixes that last
Caching, a CDN, image compression, script deferral, database clean-up and replacing heavy plugins with lightweight alternatives. No quick hacks that break on the next update.
## Measured results
Before and after reports from PageSpeed Insights and GTmetrix, so you can see exactly what improved.
`,
    deliverables: [
      ['Full speed audit', 'Hosting, plugins, images, scripts and database reviewed.'],
      ['Caching & CDN', 'Page caching, object caching and Cloudflare configured correctly.'],
      ['Image optimisation', 'WebP conversion, proper sizing and lazy loading.'],
      ['Script clean-up', 'Unused CSS and JS removed or deferred.'],
      ['Database clean-up', 'Revisions, transients and junk rows removed safely.'],
      ['Before & after report', 'PageSpeed and GTmetrix results side by side.'],
    ],
    faqs: [
      ['Will you change my design?', 'No. Speed optimisation keeps your design exactly as it is.'],
      ['What score can I expect?', 'Most sites reach 85+ on mobile PageSpeed, but the real goal is a fast experience for actual visitors.'],
      ['Is it safe for my live site?', 'All work is tested on a staging copy first, with a full backup before anything goes live.'],
      ['What if my hosting is the problem?', 'I will tell you honestly and help you move to faster hosting if it is needed.'],
    ],
  },
  'Custom Plugins & API Integrations': {
    relatedCategory: 'Custom Plugin',
    content: `
When off-the-shelf plugins fall short, a small custom plugin is often faster, safer and cheaper in the long run than stacking five plugins that almost do the job.
## Built exactly for your workflow
Booking systems, custom calculators, member dashboards, product configurators: whatever your business needs, built to WordPress coding standards.
## Connected to your tools
CRMs like HubSpot and Zoho, payment APIs, ERPs, shipping providers and marketing tools. Data flows automatically between your website and the rest of your business.
## Clean and maintainable
Documented code, version control and no lock-in. Any good developer can pick it up later.
`,
    deliverables: [
      ['Requirements session', 'We map the exact workflow before any code is written.'],
      ['Custom plugin', 'Built to WordPress coding standards and update-safe.'],
      ['API integrations', 'REST APIs, webhooks and third-party services connected.'],
      ['Admin settings', 'An easy settings page so you control the behaviour.'],
      ['Documentation', 'Clear notes on how everything works.'],
      ['Source code', 'Delivered via GitHub. You own it completely.'],
    ],
    faqs: [
      ['Do I own the code?', 'Yes, 100%. You receive the full source code and all rights to it.'],
      ['Will it break when WordPress updates?', 'Plugins are built using official WordPress APIs, so updates are safe.'],
      ['Can you modify an existing plugin?', 'Yes, I can extend existing plugins safely using hooks instead of editing their core files.'],
      ['Which APIs have you worked with?', 'Stripe, PayPal, HubSpot, Zoho, Mailchimp, Google APIs, shipping carriers and many custom REST APIs.'],
    ],
  },
  'LMS & Membership Platforms': {
    relatedCategory: 'LMS',
    content: `
Selling courses and memberships is one of the best ways to scale your knowledge. The platform behind it has to be reliable, secure and a pleasure for students to use.
## The right LMS for you
LearnDash, Tutor LMS, LifterLMS or MemberPress. I recommend the best fit for your content, budget and growth plans, then set it up properly from day one.
## A great student experience
Clean course pages, progress tracking, quizzes, certificates and a student dashboard that keeps people coming back to finish what they started.
## Payments and access sorted
One-time payments, subscriptions, bundles, coupons and drip content, all tied to the right access rules.
`,
    deliverables: [
      ['LMS setup', 'Courses, lessons, quizzes and certificates configured.'],
      ['Membership rules', 'Access levels, drip content and protected pages.'],
      ['Payments', 'One-time, subscription and bundle pricing.'],
      ['Student dashboard', 'Progress, purchases and certificates in one place.'],
      ['Email automations', 'Welcome, reminder and completion emails.'],
      ['Admin training', 'How to add courses and manage students yourself.'],
    ],
    faqs: [
      ['Which LMS plugin do you recommend?', 'LearnDash for serious course businesses, Tutor LMS for budget-friendly setups. I will advise based on your needs.'],
      ['Can I upload video lessons?', 'Yes. I recommend hosting videos on Vimeo or Bunny Stream for speed and security, then embedding them in lessons.'],
      ['Can students pay in installments?', 'Yes, subscription and payment-plan options can be configured.'],
      ['Can you migrate from Teachable or Thinkific?', 'Yes, courses and students can be moved to your own WordPress platform.'],
    ],
  },
  'Care, Security & Maintenance': {
    relatedCategory: 'WordPress',
    content: `
A website is never really "finished". Plugins need updates, backups need checking and security threats never stop. My care plans handle all of it, so you can focus on running your business.
## Updates without the risk
WordPress core, theme and plugin updates tested on staging first, then applied to your live site.
## Security and backups
Daily backups stored off-site, a firewall, malware scanning and uptime monitoring. If something goes wrong, it gets fixed fast.
## Small changes included
Need a new section, a price update or a banner? Small content changes are included every month.
`,
    deliverables: [
      ['Weekly updates', 'Core, theme and plugins updated safely.'],
      ['Daily backups', 'Off-site backups with one-click restore.'],
      ['Security hardening', 'Firewall, malware scans and login protection.'],
      ['Uptime monitoring', 'Instant alerts if your site goes down.'],
      ['Monthly report', 'Updates, uptime, speed and security in one summary.'],
      ['Priority support', 'Small edits and fixes handled quickly.'],
    ],
    faqs: [
      ['Is there a contract?', 'No long-term contract. Plans are month to month and you can cancel anytime.'],
      ['My site was hacked. Can you help?', 'Yes. I clean infected sites, close the security holes and harden the site so it does not happen again.'],
      ['How many changes are included?', 'Small content edits of up to one hour per month are included in every plan.'],
      ['Do you work on sites you did not build?', 'Yes. I start with a quick audit and then take care of it like it was my own.'],
    ],
  },
}

export const serviceDetailData = (title: string) => {
  const d = SERVICE_DETAILS[title]
  if (!d) return {}
  return {
    relatedCategory: d.relatedCategory as never,
    content: toLexical(d.content),
    deliverables: d.deliverables.map(([title, text]) => ({ title, text })),
    faqs: d.faqs.map(([question, answer]) => ({ question, answer })),
  }
}
