'use client'

import { useId, useState } from 'react'

/** Accordion: one answer open at a time, animated open/close. Answers stay in the HTML for SEO. */
export function Faq({ items, firstOpen = true }: { items: { question: string; answer: string }[]; firstOpen?: boolean }) {
  const [open, setOpen] = useState<number | null>(firstOpen ? 0 : null)
  const uid = useId()

  return (
    <div className="faq">
      {items.map((f, i) => {
        const isOpen = open === i
        return (
          <div key={i} className={`faq-item${isOpen ? ' open' : ''}`}>
            <h3 className="faq-q">
              <button
                type="button"
                id={`${uid}-q${i}`}
                aria-expanded={isOpen}
                aria-controls={`${uid}-a${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{f.question}</span>
                <i aria-hidden="true" />
              </button>
            </h3>
            <div className="faq-a" id={`${uid}-a${i}`} role="region" aria-labelledby={`${uid}-q${i}`}>
              <div>
                <p>{f.answer}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
