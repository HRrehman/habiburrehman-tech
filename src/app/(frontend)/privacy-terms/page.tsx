import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero, Stripes } from '@/components/ui'
import { getSettings } from '@/lib/data'
import { pageMeta } from '@/lib/seo'

export const revalidate = 3600

export const metadata: Metadata = pageMeta({
  title: 'Privacy Policy & Terms',
  description:
    'How habiburrehman.tech collects and protects your data, and the terms for using the site, the free toolkit, mentorship calls and project work.',
  path: '/privacy-terms',
})

const UPDATED = '30 December 2026'

export default async function LegalPage() {
  const s = await getSettings()
  const email = s.email || 'habib@habiburrehman.tech'

  return (
    <>
      <PageHero
        word="Privacy"
        eyebrow="Legal"
        title="Privacy & *Terms.*"
        lead="What I collect, why I collect it, and the simple rules for working together. Written to be read, not skimmed past."
      />
      <Stripes />
      <section className="section on-light">
        <div className="prose legal container">
          <p className="legal-updated">Last updated: {UPDATED}</p>

          <nav className="legal-toc" aria-label="On this page">
            <a href="#privacy">Privacy policy</a>
            <a href="#terms">Terms of use</a>
            <a href="#work">Projects &amp; mentorship</a>
            <a href="#contact">Contact</a>
          </nav>

          <h2 id="privacy">Privacy policy</h2>
          <p>
            This website, <strong>habiburrehman.tech</strong>, is run by Habib ur Rehman, an independent web developer
            based in Lahore, Pakistan (“I”, “me”). I collect as little personal information as possible and only use
            it for the reason you gave it to me.
          </p>

          <h3>What I collect</h3>
          <ul>
            <li>
              <strong>Contact and mentorship forms:</strong> your name, email address, message, and (if you choose)
              project type, service and budget.
            </li>
            <li>
              <strong>Newsletter and toolkit sign-ups:</strong> your email address and which form you used, saved only
              after you click the confirm link I email you.
            </li>
            <li>
              <strong>Technical data:</strong> standard server logs (such as IP address and browser type) kept by the
              hosting provider for security and reliability. The forms also use your IP address for a short time to
              block spam; it isn’t saved with your message.
            </li>
            <li>
              <strong>Visit statistics:</strong> anonymous, cookie-free counts of page views, referring sites, country and
              device type, through Vercel Web Analytics. They can’t be used to identify you or follow you to other sites.
            </li>
          </ul>
          <p>
            I don’t use advertising trackers, analytics cookies or social-media pixels on this site.
          </p>

          <h3>How I use it</h3>
          <ul>
            <li>To reply to your message and send you a confirmation email.</li>
            <li>To send the toolkit and newsletter emails you signed up for.</li>
            <li>To prepare a proposal or mentorship plan if you asked for one.</li>
          </ul>
          <p>Your data is never sold, rented or shared with anyone for their own marketing.</p>

          <h3>Cookies and local storage</h3>
          <p>
            The public website doesn’t set tracking cookies. When you unlock the free toolkit, a small note is saved
            in your browser’s local storage so the resources stay unlocked on that device. You can clear it at any
            time from your browser settings.
          </p>

          <h3>Embedded videos</h3>
          <p>
            Some client video reviews may be embedded from YouTube (in privacy-enhanced mode) or Vimeo. Those services
            only load when you press play, and their own privacy policies apply.
          </p>

          <h3>Where your data is stored</h3>
          <p>
            The site is hosted on Vercel, form entries are stored in a secure Turso database, uploaded media is
            stored on Vercel Blob, and emails are sent through my Hostinger mailbox. These providers process data
            only to run these services for me.
          </p>

          <h3>How long I keep it</h3>
          <p>
            Messages are kept for as long as needed to handle your enquiry or project, and for my business records.
            Newsletter and toolkit emails are kept until you unsubscribe or ask me to remove them.
          </p>

          <h3>Your rights</h3>
          <p>
            You can ask to see, correct or delete the personal data I hold about you, or to stop receiving emails, at
            any time. Just email <a href={`mailto:${email}`}>{email}</a> and I’ll handle it within 7 days.
          </p>

          <h2 id="terms">Terms of use</h2>
          <h3>Content on this site</h3>
          <p>
            Articles, guides and the toolkit are shared for general information. They reflect my experience, but they
            are not legal, financial or professional advice for your specific situation. Test any change on a staging
            copy and keep backups before editing a live website.
          </p>

          <h3>The free toolkit</h3>
          <p>
            You are welcome to use the checklists, templates and prompts for yourself and for your own client work.
            Please don’t resell them, republish them as your own product or share the files publicly.
          </p>

          <h3>Ownership</h3>
          <p>
            The design, text, graphics and code of this website belong to Habib ur Rehman unless stated otherwise.
            Brand names and logos of tools and platforms belong to their owners. Client projects are shown with
            permission.
          </p>

          <h3>Links to other websites</h3>
          <p>
            Links to third-party tools and websites are provided for convenience. I’m not responsible for their
            content or privacy practices.
          </p>

          <h2 id="work">Projects &amp; mentorship</h2>
          <ul>
            <li>
              <strong>Projects:</strong> every website, web app or automation project starts with a written proposal
              that sets the scope, price, timeline and payment terms. That proposal, once accepted, is our agreement.
            </li>
            <li>
              <strong>Prices on this site</strong> are starting prices. Your final quote depends on the scope we
              agree.
            </li>
            <li>
              <strong>Ownership of your project:</strong> once the project is fully paid, you own the final website or
              app and its content. Third-party themes, plugins and services remain under their own licences.
            </li>
            <li>
              <strong>Mentorship calls:</strong> please reschedule at least 24 hours in advance. Calls are for
              guidance; you stay responsible for the decisions you make for your business or career.
            </li>
          </ul>

          <h3>Limitation of liability</h3>
          <p>
            I work carefully and stand behind my work, but to the extent allowed by law I’m not liable for indirect
            losses such as lost profits or data caused by third-party services, hosting outages or changes made by
            others after handover.
          </p>

          <h3>Changes to this page</h3>
          <p>
            I may update this page as the site or my services change. The date at the top always shows the latest
            version.
          </p>

          <h2 id="contact">Contact</h2>
          <p>
            Questions about privacy or these terms? Email <a href={`mailto:${email}`}>{email}</a> or use the{' '}
            <Link href="/contact">contact page</Link>. I reply within 24 hours.
          </p>
        </div>
      </section>
    </>
  )
}
