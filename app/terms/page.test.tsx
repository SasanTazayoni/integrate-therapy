import { describe, test, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Terms from './page'
import {
  CANCELLATION_NOTICE,
  CANCELLATION_NOTICE_HOURS,
  CONTACT_EMAIL,
  SESSION_FEE,
  SESSION_LENGTH_MINUTES,
} from '@/lib/siteConfig'

describe('Terms & Conditions page', () => {
  test('renders page heading', () => {
    render(<Terms />)
    expect(screen.getByRole('heading', { level: 1, name: /terms/i })).toBeInTheDocument()
  })

  test('states the fee, session length and cancellation policy from the site config', () => {
    const { container } = render(<Terms />)
    const text = container.textContent ?? ''

    expect(text).toContain(`The fee for an individual session is ${SESSION_FEE}.`)
    expect(text).toContain(`Sessions are ${SESSION_LENGTH_MINUTES} minutes in duration.`)
    expect(text).toContain(`please provide at least ${CANCELLATION_NOTICE} notice`)
    expect(text).toContain(`less than ${CANCELLATION_NOTICE_HOURS} hours' notice`)
  })

  test('links to the contact email', () => {
    render(<Terms />)
    expect(screen.getByRole('link', { name: CONTACT_EMAIL })).toHaveAttribute(
      'href',
      `mailto:${CONTACT_EMAIL}`,
    )
  })
})
