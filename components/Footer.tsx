import Image from 'next/image'
import Link from 'next/link'
import { LEGAL_LINKS, NAV_LINKS } from '@/data/navLinks'

export default function Footer() {
  return (
    <footer id="site-footer" className="block--white footer__block">
      <nav aria-label="Footer" className="footer__nav-block">
        <ul className="list footer__list">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href} className="footer__item">
              <Link href={href}>{label}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="footer__logo-block">
        <Image
          className="footer__logo"
          src="/images/logo.png"
          alt="Integrate Therapy logo"
          width={103}
          height={103}
        />
      </div>

      <div className="footer__bottom">
        <div className="footer__legal-links">
          {LEGAL_LINKS.map(({ label, href }) => (
            <Link key={href} href={href} className="footer__privacy-link">
              {label}
            </Link>
          ))}
        </div>
        <div className="footer__credits-block">
          <p data-testid="footer-text">&copy; Integrate Therapy 2025. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
