import type { Metadata } from 'next'
import { PageHero, Stripes } from '@/components/ui'
import { getSettings } from '@/lib/data'

export const revalidate = 3600

export const metadata: Metadata = { title: 'Privacy & Terms', alternates: { canonical: '/privacy-terms' } }

export default async function LegalPage() {
  const { email } = await getSettings()
  return (
    <>
      <PageHero word="Privacy" eyebrow="Legal" title="Privacy & *Terms.*" lead="Plain-English, no surprises." />
      <Stripes />
      <section className="section on-light">
        <div className="prose legal container">
          <h2>Privacy Policy</h2>
          <p>
            When you subscribe to the newsletter, download the toolkit or send a message, I collect only what you
            submit, usually your name, email address and message. This information is used solely to reply to you
            and to send the emails you asked for.
          </p>
          <ul>
            <li>Your data is never sold or shared with third parties for marketing.</li>
            <li>You can unsubscribe from any email with one click.</li>
            <li>
              You can ask for your data to be deleted at any time{email ? ` by emailing ${email}` : ''}.
            </li>
          </ul>
          <h2>Terms of Service</h2>
          <p>
            The content on this website is for informational purposes only and is not professional advice. Project
            work is governed by a separate written proposal or agreement shared before work begins.
          </p>
          <p>
            All content, designs and code samples on this site are the property of Habib ur Rehman unless otherwise
            stated. Client work is shown with permission.
          </p>
          <h2>Contact</h2>
          <p>Questions about this policy? Reach out through the contact page and I’ll respond within 24 hours.</p>
        </div>
      </section>
    </>
  )
}
