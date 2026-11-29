import { describe, test, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Contact from './page'
import {
  ADDRESS,
  ADDRESS_ONE_LINE,
  CANCELLATION_NOTICE,
  OFFICE_HOURS,
  SESSION_FEE,
  SESSION_LENGTH_MINUTES,
} from '@/lib/siteConfig'

function readSchema() {
  const script = document.querySelector('script[type="application/ld+json"]')
  if (!script) throw new Error('JSON-LD script not found')
  return JSON.parse(script.innerHTML)
}

describe('Contact page', () => {
  test('renders page heading', () => {
    render(<Contact />)
    expect(screen.getByRole('heading', { level: 1, name: /contact me/i })).toBeInTheDocument()
  })

  test('shows the fee and session length from the site config', () => {
    render(<Contact />)
    expect(screen.getByTestId('fees')).toHaveTextContent(
      `Individuals: ${SESSION_FEE} per session (${SESSION_LENGTH_MINUTES} minutes)`,
    )
  })

  test('shows the cancellation notice from the site config', () => {
    render(<Contact />)
    expect(screen.getByText(CANCELLATION_NOTICE)).toBeInTheDocument()
  })

  test('shows the practice address as visible text', () => {
    render(<Contact />)
    expect(screen.getByText(ADDRESS_ONE_LINE)).toBeInTheDocument()
  })

  test('renders map embed', () => {
    render(<Contact />)
    expect(screen.getByTitle(/map showing the location/i)).toBeInTheDocument()
  })

  // Sections named by their headings show up as landmarks screen-reader users can jump to.
  test('exposes the Fees and Cancellation Policy cards as named regions', () => {
    render(<Contact />)
    expect(screen.getByRole('region', { name: 'Fees' })).toHaveTextContent(SESSION_FEE)
    expect(screen.getByRole('region', { name: 'Cancellation Policy' })).toHaveTextContent(
      CANCELLATION_NOTICE,
    )
  })

  test('JSON-LD address and opening hours match the site config', () => {
    render(<Contact />)
    const schema = readSchema()

    expect(schema['@type']).toBe('ProfessionalService')
    expect(schema.address).toMatchObject({
      streetAddress: ADDRESS.street,
      addressLocality: ADDRESS.locality,
      postalCode: ADDRESS.postcode,
      addressCountry: ADDRESS.country,
    })
    expect(schema.openingHoursSpecification).toEqual(
      OFFICE_HOURS.map(({ days, opens, closes }) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: days,
        opens,
        closes,
      })),
    )
  })
})
