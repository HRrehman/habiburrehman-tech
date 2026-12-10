/**
 * CV content. Edit here, then regenerate the PDF:
 *   npm run dev   (in one terminal)
 *   npx tsx scripts/cv-pdf.ts
 */

export const CV_PDF = '/cv/Habib-ur-Rehman-CV.pdf'

export const CV = {
  name: 'Habib ur Rehman',
  title: 'Full-Stack Web Developer',
  tagline: 'WordPress Expert · Custom Web Apps · AI Automation · Mentor',
  photo: '/cv/habib-photo.jpg',
  contact: {
    email: 'habib@habiburrehman.tech',
    phone: '+92 321 4312667',
    website: 'habiburrehman.tech',
    linkedin: 'linkedin.com/in/habibrrehman',
    location: 'Lahore, Pakistan · Remote worldwide',
  },
  profile:
    'Full-stack web developer with 6+ years of professional experience and 2,000+ delivered projects for 1,500+ clients across the US, UK, Europe and Asia. I grew up in WordPress and WooCommerce, led development work at Pixelpk Technologies for nearly six years, and now build end to end as an independent developer: fast business websites, custom React, Next.js and Node.js web apps and dashboards, and AI automations that take repetitive work off a team’s plate. I also built and run LeadsFyndr, my own AI lead-generation SaaS. Known for clean code, clear communication and shipping on time.',
  stats: [
    { value: '6+', label: 'Years experience' },
    { value: '2,000+', label: 'Projects delivered' },
    { value: '1,500+', label: 'Clients worldwide' },
  ],
  experience: [
    {
      role: 'Full-Stack Web Developer & Mentor',
      company: 'Independent · hur.',
      link: 'habiburrehman.tech',
      period: 'Jun 2026 – Present',
      place: 'Lahore · Remote',
      points: [
        'Build WordPress and WooCommerce websites, custom web apps and dashboards for small businesses, agencies and startups, from scoping and design to launch and ongoing care.',
        'Ship React, Next.js and Node.js applications: client portals, admin dashboards and booking or order systems with authentication, roles and Stripe payments.',
        'Automate lead handling, follow-ups and reporting with AI (OpenAI, Claude) and workflow tools (n8n, Make, Zapier).',
        'Designed and built habiburrehman.tech on Next.js 16 and Payload CMS, with a custom admin dashboard, SMTP email flows and full technical SEO.',
        'Mentor freelancers and junior developers one-on-one on WordPress, full-stack skills, pricing and landing international clients.',
      ],
    },
    {
      role: 'Senior WordPress Developer',
      company: 'Pixelpk Technologies',
      period: 'Oct 2020 – May 2026',
      place: 'Lahore · Hybrid',
      points: [
        'Led WordPress projects from design hand-off to deployment and guided a team of developers through builds, reviews and launches.',
        'Built custom themes and plugins, WooCommerce stores, LMS and membership platforms, and Elementor Pro sites from Figma and PSD designs.',
        'Improved speed and Core Web Vitals through caching, image optimisation, code clean-up and database tuning.',
        'Delivered responsive, SEO-ready websites and worked directly with clients to turn requirements into working solutions.',
        'Provided technical guidance and code support to junior team members.',
      ],
    },
    {
      role: 'WordPress Developer',
      company: 'Red Panda Network – Global',
      period: 'Apr 2019 – Sep 2020',
      place: 'Lahore · Hybrid',
      points: [
        'Developed and maintained custom WordPress websites with responsive layouts and clean, maintainable code.',
        'Converted PSD designs into pixel-perfect WordPress sites and customised themes to client requirements.',
        'Tested, debugged and optimised sites for loading speed, SEO readiness and smooth functionality, working with cross-functional teams to deliver on time.',
      ],
    },
  ],
  skills: [
    { group: 'WordPress & eCommerce', items: ['WordPress', 'WooCommerce', 'Elementor Pro', 'Shopify', 'Custom themes', 'Plugins', 'LMS & membership'] },
    { group: 'Front-end', items: ['HTML & CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS'] },
    { group: 'Back-end', items: ['PHP', 'Node.js', 'MySQL', 'REST APIs', 'Payload CMS'] },
    { group: 'AI & Automation', items: ['OpenAI', 'Claude', 'n8n', 'Make', 'Zapier'] },
    { group: 'Performance & SEO', items: ['Core Web Vitals', 'Caching & CDN', 'Cloudflare', 'Technical SEO', 'Schema'] },
    { group: 'Tools', items: ['Git & GitHub', 'Figma', 'Vercel', 'cPanel', 'Hostinger'] },
  ],
  strengths: ['Client communication', 'Project leadership', 'Problem solving & debugging', 'Mentoring & teaching', 'On-time delivery'],
  product: {
    name: 'LeadsFyndr',
    link: 'leadsfyndr.com',
    role: 'Founder & developer · 2026 – Present',
    tagline: 'AI lead generation and website audit SaaS for agencies and freelancers, live with paying plans.',
    features: [
      'Google Maps lead search for any niche and city, with HOT / Medium / Low scoring',
      'AI website audits (performance, SEO, accessibility) in about a minute, exported as branded PDF reports',
      'AI-written email and WhatsApp outreach based on each prospect’s real website problems',
      'Subscription plans, usage tracking and Excel / JSON export to any CRM',
    ],
  },
  build: [
    { title: 'WordPress & eCommerce', text: 'Fast, secure business sites and WooCommerce or Shopify stores your team can edit with ease.' },
    { title: 'Custom web apps', text: 'Client portals, admin dashboards, booking and order systems, SaaS MVPs.' },
    { title: 'AI automation', text: 'Chatbots, lead and CRM flows and API integrations that save hours every week.' },
  ],
  highlights: [
    'Active in the WordPress developer community since 2019: answering forum questions, sharing knowledge and helping fellow developers.',
    'Mentored dozens of young developers into their first paid WordPress and freelance work.',
    'Creator of the free Builder’s Toolkit (launch checklist, speed worksheet, onboarding kit, AI prompts) and the Dil Ki Baat letter for developers.',
  ],
  timeline: [
    { year: '2019', text: 'First developer role at Red Panda Network' },
    { year: '2020', text: 'Senior WordPress Developer at Pixelpk Technologies' },
    { year: '2021', text: 'BS Computer Science, Virtual University of Pakistan' },
    { year: '2022', text: 'Started the hur. brand and mentoring developers' },
    { year: '2023', text: '1,000+ clients served worldwide' },
    { year: '2024', text: '2,000+ projects delivered' },
    { year: '2025', text: 'Full-stack: React, Next.js, Node.js and AI' },
    { year: '2026', text: 'Went independent and launched LeadsFyndr' },
  ],
  online: [
    { label: 'Website', value: 'habiburrehman.tech' },
    { label: 'Portfolio', value: 'habiburrehman.tech/portfolio' },
    { label: 'My product', value: 'leadsfyndr.com' },
    { label: 'LinkedIn', value: 'linkedin.com/in/habibrrehman' },
  ],
  education: [
    { degree: 'BS Computer Science', school: 'Virtual University of Pakistan', year: '2021' },
    { degree: 'ICS (Physics)', school: 'Punjab College', year: '2017' },
    { degree: 'Matriculation (Humanities)', school: 'Grace Way High School', year: '2015' },
  ],
  languages: [
    { name: 'English', level: 'Professional' },
    { name: 'Urdu', level: 'Native' },
  ],
}
