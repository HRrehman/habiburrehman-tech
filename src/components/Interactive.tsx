'use client'

import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icon'

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------- Hero: typewriter that types, pauses, deletes, next ---------- */
export function Typewriter({ words, typeMs = 85, deleteMs = 45, holdMs = 1600 }: { words: string[]; typeMs?: number; deleteMs?: number; holdMs?: number }) {
  const first = words[0] ?? ''
  const [text, setText] = useState(first)
  const state = useRef({ i: 0, deleting: false, started: false })

  useEffect(() => {
    if (words.length < 2 || reduced()) return
    let t: ReturnType<typeof setTimeout>
    const step = () => {
      const st = state.current
      const word = words[st.i]
      setText((cur) => {
        let next = cur
        let delay = typeMs
        if (!st.deleting) {
          if (cur.length < word.length) next = word.slice(0, cur.length + 1)
          else {
            st.deleting = true
            delay = holdMs
          }
        } else if (cur.length > 0) {
          next = cur.slice(0, -1)
          delay = deleteMs
        } else {
          st.deleting = false
          st.i = (st.i + 1) % words.length
          delay = 260
        }
        t = setTimeout(step, delay)
        return next
      })
    }
    // Start by holding the server-rendered first word, then delete it.
    state.current.deleting = true
    t = setTimeout(step, holdMs)
    return () => clearTimeout(t)
  }, [words, typeMs, deleteMs, holdMs])

  return (
    <span className="typer">
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden="true">{text}</span>
      <span className="typer-caret" aria-hidden="true" />
    </span>
  )
}

/* ---------- Stats: count up once visible ("2K+", "6+", "1.5K+") ---------- */
export function CountUp({ value }: { value: string }) {
  const m = value.match(/^([^\d]*)([\d.,]+)(.*)$/)
  const target = m ? parseFloat(m[2].replace(/,/g, '')) : NaN
  const decimals = m && m[2].includes('.') ? m[2].split('.')[1].length : 0
  const [n, setN] = useState<number | null>(null)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!m || Number.isNaN(target) || reduced()) return
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        const t0 = performance.now()
        const dur = 1400
        const tick = (now: number) => {
          const f = Math.min(1, (now - t0) / dur)
          setN(target * (1 - Math.pow(1 - f, 3)))
          if (f < 1) requestAnimationFrame(tick)
        }
        setN(0)
        requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  if (!m || n === null) return <span ref={ref}>{value}</span>
  return (
    <span ref={ref}>
      {m[1]}
      {n.toFixed(decimals)}
      {m[3]}
    </span>
  )
}

/* ---------- Video reviews ---------- */
export type VideoReview = {
  id: string | number
  name: string
  role?: string | null
  quote?: string | null
  src?: string | null // MP4 file
  embed?: string | null // YouTube / Vimeo embed URL
  poster?: string | null
}

export function VideoReviews({ items }: { items: VideoReview[] }) {
  const [open, setOpen] = useState<VideoReview | null>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <div className="vreviews">
        {items.map((v, i) => (
          <button
            key={v.id}
            type="button"
            className="vcard"
            data-reveal
            style={{ '--d': `${(i % 4) * 0.06}s` } as React.CSSProperties}
            onClick={() => setOpen(v)}
            aria-label={`Play video review from ${v.name}`}
          >
            {v.poster ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={v.poster} alt="" loading="lazy" />
            ) : v.src ? (
              <video src={`${v.src}#t=0.5`} muted playsInline preload="metadata" />
            ) : (
              <span className="vcard-blank" />
            )}
            <span className="vcard-shade" />
            <span className="vcard-play">
              <Icon name="play" />
            </span>
            <span className="vcard-meta">
              <strong>{v.name}</strong>
              {v.role && <small>{v.role}</small>}
            </span>
          </button>
        ))}
      </div>

      {open && (
        <div className="vmodal" role="dialog" aria-modal="true" aria-label={`Video review from ${open.name}`} onClick={() => setOpen(null)}>
          <div className="vmodal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="vmodal-close" onClick={() => setOpen(null)} aria-label="Close video">
              <Icon name="close" />
            </button>
            {open.src ? (
              <video src={open.src} controls autoPlay playsInline poster={open.poster ?? undefined} />
            ) : open.embed ? (
              <iframe
                src={open.embed}
                title={`Video review from ${open.name}`}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            ) : null}
            <div className="vmodal-cap">
              <strong>{open.name}</strong>
              {open.role && <span>{open.role}</span>}
              {open.quote && <p>“{open.quote}”</p>}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
