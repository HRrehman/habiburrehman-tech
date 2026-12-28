import type { Metadata } from 'next'
import { SocialLinks } from '@/components/Blocks'
import { ContactForm } from '@/components/Forms'
import { Icon } from '@/components/Icon'
import { PageHero, Stripes } from '@/components/ui'
import { getServices, getSettings } from '@/lib/data'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Contact: Start a Project',
  description:
    'Start a WordPress, web app or AI automation project, or book a mentorship call with Habib ur Rehman. Replies within 24 hours.',
  path: '/contact',
})

type Props = { searchParams: Promise<{ type?: string; service?: string }> }

export default async function ContactPage({ searchParams }: Props) {
  const [{ type }, settings, services] = await Promise.all([searchParams, getSettings(), getServices()])

  return (
    <>
      <PageHero
        word="Get In Touch"
        eyebrow="Let’s Talk"
        title="Let’s build something that *performs.*"
        lead="Tell me about your project or the problem you’re stuck on. I reply to every message within 24 hours."
      />

      <Stripes />

      <section className="section on-light">
        <div className="container contact-grid">
          <div className="contact-info" data-reveal>
            <h2>
              Got a project in <span className="hl">mind?</span>
            </h2>
            <p>
              Whether it’s a brand-new website, a slow WooCommerce store or a plugin that needs building, I’d love
              to hear about it. Share as much detail as you can and I’ll come back with next steps and a clear quote.
            </p>
            <div className="info-list">
              {settings.email && (
                <a href={`mailto:${settings.email}`}>
                  <span className="icon-tile">
                    <Icon name="mail" />
                  </span>
                  <span>
                    <small>Email</small>
                    {settings.email}
                  </span>
                </a>
              )}
              {settings.whatsapp && (
                <a href={`https://wa.me/${settings.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer">
                  <span className="icon-tile">
                    <Icon name="phone" />
                  </span>
                  <span>
                    <small>WhatsApp</small>
                    {settings.whatsapp}
                  </span>
                </a>
              )}
              {settings.location && (
                <div>
                  <span className="icon-tile">
                    <Icon name="pin" />
                  </span>
                  <span>
                    <small>Location</small>
                    {settings.location}
                  </span>
                </div>
              )}
              <div>
                <span className="icon-tile">
                  <Icon name="calendar" />
                </span>
                <span>
                  <small>Availability</small>
                  Taking on select projects this month
                </span>
              </div>
            </div>
            <div style={{ marginTop: 26 }}>
              <SocialLinks socials={settings.socials} />
            </div>
          </div>
          <div data-reveal style={{ '--d': '0.1s' } as React.CSSProperties}>
            <ContactForm services={services.map((s) => s.title)} defaultType={type === 'mentorship' ? 'mentorship' : 'project'} />
          </div>
        </div>
      </section>
    </>
  )
}
