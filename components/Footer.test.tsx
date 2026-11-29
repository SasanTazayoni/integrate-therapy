import { describe, test, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Footer from './Footer'
import { LEGAL_LINKS, NAV_LINKS } from '@/data/navLinks'

describe('Footer Component', () => {
  test('renders every nav link, named by its visible text', () => {
    render(<Footer />)
    const footerNav = screen.getByRole('navigation', { name: 'Footer' })

    NAV_LINKS.forEach(({ label, href }) => {
      expect(within(footerNav).getByRole('link', { name: label })).toHaveAttribute('href', href)
    })
  })

  test('renders every legal link', () => {
    render(<Footer />)
    LEGAL_LINKS.forEach(({ label, href }) => {
      expect(screen.getByRole('link', { name: label })).toHaveAttribute('href', href)
    })
  })

  test('renders footer logo', () => {
    render(<Footer />)
    const logo = screen.getByRole('img', { name: /integrate therapy logo/i })
    expect(logo).toHaveClass('footer__logo')
  })

  test('renders the copyright notice', () => {
    render(<Footer />)
    expect(screen.getByText(/Integrate Therapy 2025. All rights reserved/i)).toBeInTheDocument()
  })
})
