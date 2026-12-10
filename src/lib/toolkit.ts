/**
 * The Builder's Toolkit: free resources unlocked with an email address.
 * Each resource has its own printable page at /toolkit/<slug> ("Save as PDF").
 */

export type ToolkitSection = {
  title: string
  intro?: string
  /** Checklist items (rendered with tick boxes) */
  items?: string[]
  /** Question / prompt cards: [label, text] */
  cards?: [string, string][]
}

export type ToolkitResource = {
  slug: string
  title: string
  short: string
  description: string
  icon: string
  format: string
  tone: 'orange' | 'pine' | 'forest' | 'gold'
  sections: ToolkitSection[]
}

export const TOOLKIT: ToolkitResource[] = [
  {
    slug: 'website-launch-checklist',
    title: 'Website Launch Checklist',
    short: '40 checks before any WordPress or WooCommerce site goes live.',
    description:
      'The exact list I run before every launch: content, design, forms, speed, SEO, security, legal and the first week after go-live. Print it, tick it, launch with confidence.',
    icon: 'check',
    format: 'Checklist · 40 points',
    tone: 'orange',
    sections: [
      {
        title: 'Content & design',
        items: [
          'All placeholder text and images replaced',
          'Spelling and grammar checked on every page',
          'Logo, favicon and brand colours correct',
          'Every page checked on mobile, tablet and desktop',
          'Buttons and links go to the right pages (no 404s)',
          'Images have descriptive alt text',
        ],
      },
      {
        title: 'Forms & emails',
        items: [
          'Every form submitted with a real test entry',
          'Notifications arrive in the right inbox (and not in spam)',
          'Emails sent through SMTP, not PHP mail',
          'Thank-you messages or pages show after submitting',
          'Spam protection enabled (honeypot, Turnstile or reCAPTCHA)',
        ],
      },
      {
        title: 'Speed',
        items: [
          'PageSpeed Insights mobile LCP under 2.5 s',
          'Page caching on (cart, checkout and account pages excluded)',
          'Images converted to WebP and properly sized',
          'Unused plugins deactivated and deleted',
          'Fonts self-hosted or limited to two families',
          'Non-essential scripts delayed (chat, pixels, analytics)',
        ],
      },
      {
        title: 'SEO',
        items: [
          'Unique title and meta description on key pages',
          'One H1 per page, with a logical H2/H3 structure',
          '"Discourage search engines" setting turned OFF',
          'XML sitemap generated and submitted to Search Console',
          'Redirects set up for any old URLs',
          'Open Graph image set for social sharing',
          'Google Analytics or another analytics tool verified',
        ],
      },
      {
        title: 'Security & backups',
        items: [
          'WordPress core, theme and plugins up to date',
          'Strong passwords and two-factor login for admins',
          'Default "admin" username not used',
          'Firewall and login-attempt limits enabled',
          'SSL active and all pages forced to HTTPS',
          'Daily off-site backups scheduled',
          'One backup restore actually tested',
        ],
      },
      {
        title: 'WooCommerce (if it’s a store)',
        items: [
          'A real low-value order placed with each payment gateway',
          'Shipping zones, rates and taxes correct per region',
          'Order, processing and shipped emails branded',
          'Stock, variations and coupons tested',
        ],
      },
      {
        title: 'Legal & handover',
        items: [
          'Privacy policy, terms and refund policy linked in the footer',
          'Cookie consent configured where required',
          'Client trained, with a recorded walkthrough video',
          'All logins handed over in a password manager',
          'Uptime monitoring active for the first week',
        ],
      },
    ],
  },
  {
    slug: 'speed-diagnosis-worksheet',
    title: '5-Minute Speed Diagnosis Worksheet',
    short: 'Find out exactly why a WordPress site is slow, step by step.',
    description:
      'A fill-in worksheet that walks you through the five checks I use on every slow site, what each number means and what to fix first.',
    icon: 'speed',
    format: 'Worksheet · 5 steps',
    tone: 'pine',
    sections: [
      {
        title: '1. Measure the basics',
        intro: 'Run PageSpeed Insights (mobile) and GTmetrix. Write the numbers down before changing anything.',
        cards: [
          ['TTFB', 'Under 400 ms is good. Over 800 ms means hosting or database is the bottleneck.'],
          ['LCP (mobile)', 'Under 2.5 s is good. Over 4 s is poor: check the hero image and server.'],
          ['Page weight', 'Aim for under 2 MB. Over 4 MB is usually images or video.'],
          ['Requests', 'Aim for under 60. Over 100 means too many scripts, fonts or plugins.'],
        ],
      },
      {
        title: '2. Hosting check',
        items: [
          'PHP version is 8.2 or newer',
          'Server-level or plugin page caching is active',
          'Object caching (Redis) available for WooCommerce or busy sites',
          'Server located near most visitors, or a CDN in front',
        ],
      },
      {
        title: '3. Plugin audit',
        intro: 'For every active plugin, ask the three questions below. Test changes on a staging copy.',
        items: [
          'Does it load CSS/JS on pages where it isn’t used?',
          'Does another plugin or the theme already do this?',
          'Could one lightweight plugin replace several heavy ones?',
        ],
      },
      {
        title: '4. Images & media',
        items: [
          'Largest images converted to WebP/AVIF',
          'Images served at the size they are displayed',
          'Below-the-fold images lazy-loaded',
          'Hero (LCP) image NOT lazy-loaded, and preloaded if possible',
          'Videos embedded with a lightweight facade, not autoplaying',
        ],
      },
      {
        title: '5. Scripts & builder',
        items: [
          'Chat widgets, pixels and analytics delayed until interaction',
          'Unused page-builder add-on packs removed',
          'Icon fonts replaced with inline SVGs where possible',
          'Google Fonts self-hosted, two families maximum',
        ],
      },
      {
        title: 'Fix order',
        intro: 'Hosting → caching → images → plugins → scripts. Re-test after each step and note the new LCP.',
      },
    ],
  },
  {
    slug: 'client-onboarding-kit',
    title: 'Client Onboarding Kit',
    short: 'Questionnaire, proposal outline and project brief I use with clients.',
    description:
      'Start every project with clarity: the discovery questions I ask, the structure of my proposals and a one-page project brief that keeps everyone aligned.',
    icon: 'user',
    format: 'Templates · 3 documents',
    tone: 'forest',
    sections: [
      {
        title: 'Discovery questionnaire',
        intro: 'Send before the first call, or go through it together.',
        cards: [
          ['Goal', 'What should this website or app achieve in the next 6 to 12 months?'],
          ['Audience', 'Who are your best customers, and what do they need to see to trust you?'],
          ['Success', 'How will we measure success: leads, sales, bookings, hours saved?'],
          ['Content', 'Who provides text, photos and videos, and when will they be ready?'],
          ['Examples', 'Three websites or apps you like, and what exactly you like about them.'],
          ['Features', 'Must-have features for launch vs. nice-to-have later.'],
          ['Tools', 'Which tools must it connect to: CRM, payments, email, WhatsApp, booking?'],
          ['Budget & timeline', 'Your budget range and any fixed launch date.'],
        ],
      },
      {
        title: 'Proposal outline',
        intro: 'Keep proposals short, specific and focused on the outcome.',
        items: [
          'The goal in the client’s own words',
          'What I will deliver (scope, page list or feature list)',
          'What is NOT included, written clearly',
          'Timeline with milestones',
          'Three options: basic, recommended, premium',
          'Payment terms: 50% deposit, milestones, final payment',
          'Next step: one clear action to start',
        ],
      },
      {
        title: 'One-page project brief',
        intro: 'Fill this in after the proposal is accepted and share it with everyone on the project.',
        cards: [
          ['Project', 'Name, one-line summary, live URL (if any).'],
          ['Owner', 'Main contact on the client side and how to reach them.'],
          ['Goal & KPI', 'The single most important outcome and how we measure it.'],
          ['Scope', 'Pages / features in scope for this phase.'],
          ['Dates', 'Kick-off, design approval, development, launch.'],
          ['Access', 'Hosting, domain, CMS and tool logins (shared via a password manager).'],
        ],
      },
    ],
  },
  {
    slug: 'ai-prompts-for-developers',
    title: 'AI Prompts Pack for Developers',
    short: '20 prompts I use daily for code, debugging, clients and content.',
    description:
      'Copy-paste prompts for ChatGPT or Claude that speed up real web-development work: planning, writing code, debugging, client communication and content.',
    icon: 'ai',
    format: 'Prompt pack · 20 prompts',
    tone: 'gold',
    sections: [
      {
        title: 'Planning',
        cards: [
          ['Scope a project', 'Act as a senior web developer. Here is a client brief: [paste]. List the pages/features, unclear points I should ask about, and a realistic timeline in milestones.'],
          ['Choose a stack', 'Compare WordPress vs. a custom Next.js app for this project: [describe]. Consider budget, editing needs, features and maintenance. Recommend one and explain why in 5 bullet points.'],
          ['Database design', 'Design a database schema for [app idea]. Show tables, fields, types and relations, and point out anything that will be hard to change later.'],
          ['User stories', 'Turn these requirements into user stories with acceptance criteria: [paste].'],
        ],
      },
      {
        title: 'Code',
        cards: [
          ['Write a component', 'Write a responsive, accessible React component in TypeScript for [describe]. No extra libraries. Explain any non-obvious decisions briefly.'],
          ['WordPress snippet', 'Write a WordPress snippet (functions.php or a small plugin) that [goal]. Follow WordPress coding standards, escape output and explain where to add it.'],
          ['Refactor', 'Refactor this code for readability and performance without changing behaviour. Explain each change in one line: [paste].'],
          ['Write tests', 'Write unit tests for this function, including edge cases: [paste].'],
          ['Regex / SQL', 'Write a [regex / SQL query] that [goal]. Show 3 examples of what it matches and what it doesn’t.'],
        ],
      },
      {
        title: 'Debugging',
        cards: [
          ['Explain an error', 'Here is an error and the code around it: [paste]. Explain the cause in plain words, then give the minimal fix.'],
          ['Slow page', 'Here is a PageSpeed / waterfall report: [paste]. List the top 5 causes of slowness in order of impact and how to fix each.'],
          ['Plugin conflict', 'My WordPress site breaks when [plugin A] and [plugin B] are active. Give me a step-by-step process to find and fix the conflict safely.'],
          ['Code review', 'Review this code like a strict senior developer. Point out bugs, security issues and edge cases first, style last: [paste].'],
        ],
      },
      {
        title: 'Clients',
        cards: [
          ['Reply to a lead', 'Write a short, friendly reply to this enquiry that asks 3 smart questions and proposes a call: [paste].'],
          ['Explain simply', 'Explain [technical topic] to a non-technical business owner in 4 sentences, with one real-life analogy.'],
          ['Say no politely', 'Write a polite message declining this out-of-scope request and offering it as a paid add-on: [paste].'],
          ['Progress update', 'Turn these notes into a clear 5-line progress update for a client: [paste].'],
        ],
      },
      {
        title: 'Content & SEO',
        cards: [
          ['Page copy', 'Write homepage copy for [business] targeting [audience]. Include a headline, subheading, 3 benefits and a call to action. Keep it simple and specific.'],
          ['Meta tags', 'Write an SEO title (max 60 characters) and meta description (max 155) for this page: [paste]. Include the keyword "[keyword]" naturally.'],
          ['Repurpose', 'Turn this blog post into 1 LinkedIn post, 3 tweet-length tips and a 30-second reel script: [paste].'],
        ],
      },
    ],
  },
]

export const toolkitResource = (slug: string) => TOOLKIT.find((r) => r.slug === slug)
