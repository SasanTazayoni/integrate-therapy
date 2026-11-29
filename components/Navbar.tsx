'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NAV_LINKS } from '@/data/navLinks'

export default function Navbar() {
  const [navExpanded, setNavExpanded] = useState(false)
  const pathname = usePathname()
  const toggleRef = useRef<HTMLButtonElement>(null)

  const closeMenu = () => setNavExpanded(false)

  // Escape closes the open mobile menu and returns focus to the menu button.
  useEffect(() => {
    if (!navExpanded) return
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setNavExpanded(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [navExpanded])

  return (
    <nav
      aria-label="Main"
      className={`nav collapsible ${navExpanded ? 'collapsible--expanded' : ''}`}
      data-testid="navbar"
    >
      <div className="nav__brand__group">
        {/* The site name is branding, not a heading: each page's own <h1> comes first. */}
        <Link href="/" className="nav__brand" onClick={closeMenu}>
          <Image className="nav__logo" src="/images/logo.png" alt="" width={103} height={103} />
          <span className="nav__logo__title">Integrate Therapy</span>
        </Link>
      </div>

      <ul className="list nav__list-widescreen">
        {NAV_LINKS.map(({ label, href }) => {
          const current = pathname === href
          return (
            <li key={href}>
              <Link
                href={href}
                className={current ? 'nav__link active' : 'nav__link'}
                aria-current={current ? 'page' : undefined}
              >
                {label}
              </Link>
            </li>
          )
        })}
      </ul>

      <button
        ref={toggleRef}
        className="collapsible__icon"
        onClick={() => setNavExpanded((expanded) => !expanded)}
        aria-expanded={navExpanded}
        aria-controls="mobile-menu"
        aria-label={navExpanded ? 'Close main menu' : 'Open main menu'}
        data-testid="mobile-menu-toggle"
      >
        <svg className="icon nav__toggler" aria-hidden="true">
          <use href="/integratesprite.svg#menu" />
        </svg>
      </button>

      <ul id="mobile-menu" className="list nav__list collapsible__content">
        {NAV_LINKS.map(({ label, href }) => {
          const current = pathname === href
          return (
            <li key={href} className="nav__item">
              <Link
                href={href}
                className={current ? 'active' : undefined}
                aria-current={current ? 'page' : undefined}
                data-testid={`mobile-link-${label.toLowerCase()}`}
                onClick={closeMenu}
              >
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
