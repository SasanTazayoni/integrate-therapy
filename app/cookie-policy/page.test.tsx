import { describe, test, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import CookiePolicy from './page'
import { CONTACT_EMAIL } from '@/lib/siteConfig'

describe('Cookie Policy page', () => {
  test('renders page heading', () => {
    render(<CookiePolicy />)
    expect(screen.getByRole('heading', { level: 1, name: /cookie policy/i })).toBeInTheDocument()
  })

  test('has every section of the policy, in order', () => {
    render(<CookiePolicy />)
    const sections = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)
    expect(sections).toEqual([
      'What are cookies?',
      'Does this website use cookies?',
      'Third-party cookies',
      'Changes to this policy',
      'Contact',
    ])
  })

  test('states that the site itself sets no cookies or tracking', () => {
    const { container } = render(<CookiePolicy />)
    expect(container).toHaveTextContent('This website does not set any cookies.')
  })

  // Matches how the Contact page actually behaves: the map loads on its own as it scrolls
  // into view, without any click, so the policy must not say "when you interact with it".
  test('explains that the Google Map loads automatically and connects to Google', () => {
    const { container } = render(<CookiePolicy />)
    expect(container).toHaveTextContent(/map loads automatically/i)
    expect(container).toHaveTextContent(/connects to Google/i)
    expect(container).not.toHaveTextContent(/when you interact with the map/i)
  })

  test("links to Google's privacy policy, opening safely in a new tab", () => {
    render(<CookiePolicy />)
    const link = screen.getByRole('link', { name: /google's privacy policy/i })
    expect(link).toHaveAttribute('href', 'https://policies.google.com/privacy')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  test('links to the contact email', () => {
    render(<CookiePolicy />)
    expect(screen.getByRole('link', { name: CONTACT_EMAIL })).toHaveAttribute(
      'href',
      `mailto:${CONTACT_EMAIL}`,
    )
  })
})
