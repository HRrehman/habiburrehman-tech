'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Icon } from './Icon'
import { Logo } from './ui'

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio', badge: '2K+' },
  { href: '/blog', label: 'Blog' },
  { href: '/toolkit', label: 'Toolkit', badge: 'Free', muted: true },
]

export function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  const cta = (
    <>
      <Link href="/mentorship" className="btn sm">
        Get Mentorship <Icon name="arrow" />
      </Link>
      <Link href="/contact" className="btn sm pine">
        Get In Touch <Icon name="arrow" />
      </Link>
    </>
  )

  return (
    <>
      <header className={`header${scrolled || open ? ' scrolled' : ''}`}>
        <div className="container header-inner">
          <Logo />
          <nav className="nav" aria-label="Main">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className={isActive(item.href) ? 'active' : undefined}>
                {item.label}
                {item.badge && <span className={`badge${item.muted ? ' muted' : ''}`}>{item.badge}</span>}
              </Link>
            ))}
          </nav>
          <div className="header-cta desktop">{cta}</div>
          <button
            className="menu-btn"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </header>
      <div className={`mobile-menu${open ? ' open' : ''}`} aria-hidden={!open}>
        {NAV.map((item) => (
          <Link key={item.href} href={item.href} className="m-link" tabIndex={open ? 0 : -1}>
            {item.label}
            <Icon name="arrowUpRight" width={26} height={26} />
          </Link>
        ))}
        <div className="header-cta">{cta}</div>
      </div>
    </>
  )
}
