/* eslint-disable @next/next/no-img-element */
import { BrandIcon } from './BrandIcon'
import { Icon } from './Icon'
import { CV } from '@/lib/cv'

type Exp = (typeof CV.experience)[number]

function Job({ job }: { job: Exp }) {
  return (
    <article className="cv-job">
      <div className="cv-job-head">
        <div>
          <h4>{job.role}</h4>
          <p className="cv-co">
            {job.company}
            {job.link && (
              <>
                {' · '}
                <a href={`https://${job.link}`}>{job.link}</a>
              </>
            )}
          </p>
        </div>
        <div className="cv-when">
          <span>{job.period}</span>
          <small>{job.place}</small>
        </div>
      </div>
      <ul>
        {job.points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </article>
  )
}

function H({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="cv-h">
      {children}
      <span className="o">.</span>
    </h3>
  )
}

function Mark() {
  return (
    <span className="cv-mark">
      hur<span className="o">.</span>
    </span>
  )
}

/** Two A4 pages. On screen they reflow for small viewports; in print each is exactly one sheet. */
export function CvDocument({ nameAs: Name = 'h1' }: { nameAs?: 'h1' | 'div' }) {
  const c = CV.contact
  const [current, pixelpk, redPanda] = CV.experience
  return (
    <div className="cv-doc">
      {/* ================= PAGE 1 ================= */}
      <section className="cv-page" aria-label="CV page 1">
        <div className="cv-top">
          <div className="cv-photo">
            <img src={CV.photo} alt="Habib ur Rehman" />
          </div>
          <div className="cv-id">
            <p className="cv-kicker">Curriculum Vitae</p>
            <Name className="cv-name">{CV.name}</Name>
            <h2>{CV.title}</h2>
            <p className="cv-tag">{CV.tagline}</p>
          </div>
          <Mark />
        </div>

        <ul className="cv-contact">
          <li>
            <Icon name="mail" />
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </li>
          <li>
            <Icon name="phone" />
            <a href={`tel:${c.phone.replace(/\s/g, '')}`}>{c.phone}</a>
          </li>
          <li>
            <Icon name="external" />
            <a href={`https://${c.website}`}>{c.website}</a>
          </li>
          <li>
            <BrandIcon slug="linkedin" />
            <a href={`https://www.${c.linkedin}`}>{c.linkedin}</a>
          </li>
          <li>
            <Icon name="pin" />
            <span>{c.location}</span>
          </li>
        </ul>

        <div className="cv-body">
          <aside className="cv-side">
            <H>Skills</H>
            {CV.skills.map((g) => (
              <div className="cv-skill" key={g.group}>
                <h5>{g.group}</h5>
                <div className="cv-chips">
                  {g.items.map((i) => (
                    <span key={i}>{i}</span>
                  ))}
                </div>
              </div>
            ))}
          </aside>

          <div className="cv-main">
            <H>Profile</H>
            <p className="cv-profile">{CV.profile}</p>
            <div className="cv-stats">
              {CV.stats.map((s) => (
                <div key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>

            <H>Experience</H>
            <Job job={current} />
            <Job job={pixelpk} />
          </div>
        </div>

        <div className="cv-foot">
          <span>{CV.name} · {CV.title}</span>
          <span>{c.website} · 1 / 2</span>
        </div>
      </section>

      {/* ================= PAGE 2 ================= */}
      <section className="cv-page" aria-label="CV page 2">
        <div className="cv-top2">
          <div>
            <strong>{CV.name}</strong>
            <span>{CV.title}</span>
          </div>
          <Mark />
        </div>

        <div className="cv-body">
          <aside className="cv-side">
            <H>Education</H>
            <ul className="cv-edu">
              {CV.education.map((e) => (
                <li key={e.degree}>
                  <span className="cv-year">{e.year}</span>
                  <strong>{e.degree}</strong>
                  <span>{e.school}</span>
                </li>
              ))}
            </ul>

            <H>Strengths</H>
            <ul className="cv-checks">
              {CV.strengths.map((s) => (
                <li key={s}>
                  <Icon name="check" /> {s}
                </li>
              ))}
            </ul>

            <H>Languages</H>
            <ul className="cv-lang">
              {CV.languages.map((l) => (
                <li key={l.name}>
                  <strong>{l.name}</strong>
                  <span>{l.level}</span>
                </li>
              ))}
            </ul>

            <H>Find me online</H>
            <ul className="cv-online">
              {CV.online.map((o) => (
                <li key={o.label}>
                  <span>{o.label}</span>
                  <a href={`https://${o.value.startsWith('linkedin') ? 'www.' : ''}${o.value}`}>{o.value}</a>
                </li>
              ))}
            </ul>
          </aside>

          <div className="cv-main">
            <H>Experience</H>
            <Job job={redPanda} />

            <H>Career timeline</H>
            <ol className="cv-tl">
              {CV.timeline.map((t) => (
                <li key={t.year}>
                  <strong>{t.year}</strong>
                  <span>{t.text}</span>
                </li>
              ))}
            </ol>

            <H>Featured product</H>
            <div className="cv-product">
              <div className="cv-product-head">
                <div>
                  <strong>{CV.product.name}</strong>
                  <a href={`https://${CV.product.link}`}>{CV.product.link}</a>
                </div>
                <span>{CV.product.role}</span>
              </div>
              <p>{CV.product.tagline}</p>
              <ul>
                {CV.product.features.map((f) => (
                  <li key={f}>
                    <Icon name="check" /> {f}
                  </li>
                ))}
              </ul>
            </div>

            <H>Community &amp; highlights</H>
            <ul className="cv-hl">
              {CV.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="cv-cta">
          <div>
            <p className="cv-cta-k">Let’s work together</p>
            <h3>
              Let’s build something that <span className="o">performs.</span>
            </h3>
          </div>
          <div className="cv-cta-links">
            <a href={`https://${c.website}`}>{c.website}</a>
            <a href={`mailto:${c.email}`}>{c.email}</a>
            <span>{c.phone}</span>
          </div>
        </div>

        <div className="cv-foot">
          <span>{CV.name} · {CV.title}</span>
          <span>{c.website} · 2 / 2</span>
        </div>
      </section>
    </div>
  )
}
