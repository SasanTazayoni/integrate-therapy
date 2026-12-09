import { describe, test, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import PrivacyPolicy from './page'
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY } from '@/lib/siteConfig'

describe('Privacy Policy page', () => {
  test('renders page heading', () => {
    render(<PrivacyPolicy />)
    expect(screen.getByRole('heading', { level: 1, name: /privacy policy/i })).toBeInTheDocument()
  })

  test('has every section of the privacy notice, in order', () => {
    render(<PrivacyPolicy />)
    const sections = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)
    expect(sections).toEqual([
      'Contact details',
      'What information we collect, use, and why',
      'Lawful bases and data protection rights',
      'Where we get personal information from',
      'Who we share information with',
      'How long we keep information',
      'Duty of confidentiality',
      'How to complain',
    ])
  })

  test('gives the practice contact details from the site config', () => {
    const { container } = render(<PrivacyPolicy />)
    expect(container).toHaveTextContent(`Telephone: ${CONTACT_PHONE_DISPLAY}`)
    expect(container).toHaveTextContent(`Email: ${CONTACT_EMAIL}`)
  })

  test('names Formspree as the data processor for contact form enquiries', () => {
    const { container } = render(<PrivacyPolicy />)
    expect(container).toHaveTextContent(/Formspree.*contact form/)
  })

  test('names the processors behind the online questionnaires', () => {
    const { container } = render(<PrivacyPolicy />)
    expect(container).toHaveTextContent(/Render.*questionnaires online/)
    expect(container).toHaveTextContent(/Neon.*questionnaire scores/)
    expect(container).toHaveTextContent(/Resend.*questionnaire links/)
    expect(container).toHaveTextContent(
      'Formspree, Vercel, Render, Neon and Resend are based in the United States',
    )
  })

  test('explains what the online questionnaires keep and for how long', () => {
    const { container } = render(<PrivacyPolicy />)
    expect(container).toHaveTextContent(
      'Your individual answers are scored when you submit them and are not kept',
    )
    expect(container).toHaveTextContent('expire after 14 days')
    expect(container).toHaveTextContent(
      'deleted automatically one year after you stop being an active client',
    )
  })

  test('links to the ICO, opening safely in a new tab', () => {
    render(<PrivacyPolicy />)
    const icoLinks = screen
      .getAllByRole('link')
      .filter((link) => link.getAttribute('href')?.includes('ico.org.uk'))

    expect(icoLinks.length).toBeGreaterThanOrEqual(2)
    icoLinks.forEach((link) => {
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    })
  })
})
