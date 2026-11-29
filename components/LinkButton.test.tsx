import { describe, test, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import LinkButton from './LinkButton'
import { RIPPLE_CLASS } from '@/hooks/useRipple'

// The ripple itself is tested in hooks/useRipple.test.tsx; these tests cover what LinkButton adds.
describe('LinkButton component', () => {
  test('renders a link with the button class and its href', () => {
    render(<LinkButton href="/contact">Contact</LinkButton>)
    const link = screen.getByRole('link', { name: 'Contact' })
    expect(link).toHaveClass('button')
    expect(link).toHaveAttribute('href', '/contact')
  })

  test('adds a passed className alongside the base button class', () => {
    render(
      <LinkButton href="/faq" className="extra">
        FAQ
      </LinkButton>,
    )
    expect(screen.getByRole('link', { name: 'FAQ' })).toHaveClass('button', 'extra')
  })

  test('forwards normal anchor attributes', () => {
    render(
      <LinkButton href="/faq" title="Frequently asked questions" data-testid="faq-button">
        FAQ
      </LinkButton>,
    )
    const link = screen.getByTestId('faq-button')
    expect(link).toHaveAttribute('title', 'Frequently asked questions')
    expect(link).toHaveAccessibleName('FAQ')
  })

  test('has the hover ripple', () => {
    render(<LinkButton href="/contact">Contact</LinkButton>)
    const link = screen.getByRole('link', { name: 'Contact' })
    fireEvent.mouseEnter(link)
    expect(link.getElementsByClassName(RIPPLE_CLASS)).toHaveLength(1)
  })
})
