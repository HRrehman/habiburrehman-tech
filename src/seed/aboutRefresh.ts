import type { Payload, PayloadRequest } from 'payload'
import { toLexical } from './lexical'

/**
 * Aligns the About page and a few site texts with the CV:
 * career since 2019 (Red Panda → Pixelpk → independent in 2026) and LeadsFyndr.
 */
export async function applyAboutRefresh(payload: Payload, req?: PayloadRequest) {
  const ctx = { req, overrideAccess: true }

  await payload.updateGlobal({
    slug: 'about-page',
    ...ctx,
    data: {
      story: toLexical(`
I started the way most developers do, with curiosity, a laptop and no roadmap. In **2019** I landed my first developer role at Red Panda Network, turning PSD designs into custom WordPress websites and learning fast how much I still didn’t know.
In late 2020 I joined **Pixelpk Technologies** as a Senior WordPress Developer and spent nearly six years leading WordPress projects end to end: custom themes and plugins, WooCommerce stores, LMS platforms, speed work, and guiding the developers around me.
That work added up to **2,000+ delivered projects** for **1,500+ clients** across the US, UK, Europe and Asia. In 2022 I started the **hur.** brand and began mentoring young developers into their first paid WordPress work.
Then AI arrived, and the job changed. Nobody is "just" one thing anymore. I went full-stack: **React, Next.js and Node.js** for custom web apps and dashboards, and **AI automation** for the repetitive work that eats a team’s week.
In **2026** I went fully independent. Today hur. is a one-person studio with three things done properly: **WordPress & eCommerce**, **custom web apps** and **AI automation**, plus mentorship. I also built and run **LeadsFyndr**, my own AI lead-generation SaaS for agencies and freelancers.
`),
      timeline: [
        { year: '2019', title: 'First developer role', text: 'Joined Red Panda Network and built custom WordPress sites from PSD designs.' },
        { year: '2020', title: 'Senior WordPress Developer', text: 'Joined Pixelpk Technologies and started leading WordPress projects end to end.' },
        { year: '2021', title: 'BS Computer Science', text: 'Graduated from Virtual University of Pakistan while shipping client work.' },
        { year: '2022', title: 'Started hur.', text: 'Launched my personal brand and started mentoring young developers.' },
        { year: '2023', title: '1,000+ clients', text: 'Long-term partnerships with agencies and startups across the US, UK and Europe.' },
        { year: '2024', title: '2K+ projects', text: 'Crossed 2,000 delivered projects and launched one-on-one mentorship.' },
        { year: '2025', title: 'Full-stack & AI', text: 'Custom web apps with React, Next.js and Node.js, plus AI automations for clients.' },
        { year: '2026', title: 'Independent & LeadsFyndr', text: 'Went fully independent, launched LeadsFyndr and started building in public.' },
      ],
    },
  })

  const home = await payload.findGlobal({ slug: 'home-page', ...ctx })
  await payload.updateGlobal({
    slug: 'home-page',
    ...ctx,
    data: {
      testimonialsHeadline: 'Clients who stopped worrying\nabout their *website.*',
      ...(home.heroSubheading ? { heroSubheading: home.heroSubheading.replace('since 2020', 'since 2019') } : {}),
    },
  })

  const settings = await payload.findGlobal({ slug: 'site-settings', ...ctx })
  if (settings.metaDescription?.includes('since 2020')) {
    await payload.updateGlobal({
      slug: 'site-settings',
      ...ctx,
      data: { metaDescription: settings.metaDescription.replace('since 2020', 'since 2019') },
    })
  }
}
