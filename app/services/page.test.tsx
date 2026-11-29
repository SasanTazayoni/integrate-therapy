import { describe, test, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Services from './page'
import { services } from '@/data/services'

describe('Services page', () => {
  test('renders page heading', () => {
    render(<Services />)
    expect(screen.getByRole('heading', { level: 1, name: /how i can help/i })).toBeInTheDocument()
  })

  test('renders services list', () => {
    render(<Services />)
    const items = within(screen.getByTestId('services-list')).getAllByRole('listitem')
    expect(items.map((item) => item.textContent)).toEqual(services)
  })

  test('gives each item its index for the staggered tick animation', () => {
    render(<Services />)
    const items = within(screen.getByTestId('services-list')).getAllByRole('listitem')
    items.forEach((item, index) => {
      expect(item.style.getPropertyValue('--i')).toBe(String(index))
    })
  })

  test('renders FAQ and Contact buttons', () => {
    render(<Services />)
    expect(screen.getByTestId('faq-button')).toBeInTheDocument()
    expect(screen.getByTestId('contact-button')).toBeInTheDocument()
  })
})
