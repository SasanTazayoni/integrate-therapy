import { describe, test, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import ContactCard from './ContactCard'
import {
  ADDRESS_ONE_LINE,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_DISPLAY,
  OFFICE_HOURS,
  formatOfficeHours,
} from '@/lib/siteConfig'

describe('ContactCard Component', () => {
  test('renders the contact card container', () => {
    render(<ContactCard />)
    expect(screen.getByTestId('contact-card')).toBeInTheDocument()
  })

  test('renders contact details text', () => {
    render(<ContactCard />)

    expect(screen.getByText(/Please contact me with the details below:/i)).toBeInTheDocument()
    expect(screen.getByText(/Email:/i)).toBeInTheDocument()
    expect(screen.getByText(/Mobile:/i)).toBeInTheDocument()
    expect(screen.getByText(/Address:/i)).toBeInTheDocument()
    expect(screen.getByText(/Office hours:/i)).toBeInTheDocument()
  })

  test('renders the email as a mailto link', () => {
    render(<ContactCard />)
    const emailLink = screen.getByRole('link', { name: CONTACT_EMAIL })
    expect(emailLink).toHaveAttribute('href', `mailto:${CONTACT_EMAIL}`)
    expect(emailLink).toHaveClass('contact__strong')
  })

  test('renders the phone as a tel link with the international number', () => {
    render(<ContactCard />)
    const phoneLink = screen.getByRole('link', { name: CONTACT_PHONE_DISPLAY })
    expect(phoneLink).toHaveAttribute('href', `tel:${CONTACT_PHONE}`)
  })

  test('shows the practice address as visible text', () => {
    render(<ContactCard />)
    expect(screen.getByTestId('contact-address')).toHaveTextContent(ADDRESS_ONE_LINE)
  })

  test('lists every set of office hours from the site config', () => {
    render(<ContactCard />)
    const heading = screen.getByRole('heading', { name: /office hours/i })
    const list = heading.nextElementSibling as HTMLElement
    const items = within(list)
      .getAllByRole('listitem')
      .map((item) => item.textContent)
    expect(items).toEqual(OFFICE_HOURS.map(formatOfficeHours))
  })

  test('renders the contact image with correct src and alt', () => {
    render(<ContactCard />)
    const image = screen.getByAltText(/Picture of Simon Burgess/i)
    expect(image).toHaveAttribute('src', '/images/contactpic.jpeg')
  })
})
