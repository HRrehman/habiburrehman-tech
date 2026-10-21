'use client'

import { useState, type ReactNode } from 'react'

type Item = { id: number; category: string; card: ReactNode; title: string; summary: string }

export function PortfolioGrid({ categories, items }: { categories: string[]; items: Item[] }) {
  const [active, setActive] = useState('All')
  const visible = active === 'All' ? items : items.filter((i) => i.category === active)

  return (
    <>
      <div className="filters" role="tablist" aria-label="Filter projects">
        {['All', ...categories].map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={active === c}
            className={`pill${active === c ? ' active' : ''}`}
            onClick={() => setActive(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid-projects">
        {visible.map((item) => (
          <article key={item.id} className="project-item">
            {item.card}
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
          </article>
        ))}
      </div>
    </>
  )
}
