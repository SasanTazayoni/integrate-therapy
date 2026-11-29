import { describe, test, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Hero from './Hero'

describe('Hero Component', () => {
  test('renders hero headings and taglines', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { name: /Integrate Therapy/i })).toBeInTheDocument()
    expect(screen.getByText(/Simon Burgess \(MBACP\)/i)).toBeInTheDocument()
  })

  // Accessible names match the visible text, so voice-control users can say "click About".
  test('renders About and Contact buttons named by their visible text', () => {
    render(<Hero />)
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about')
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/contact')
  })

  test('preloads the hero background image, which is the largest image on the page', () => {
    render(<Hero />)
    // alt="" marks the background as decorative, which gives it the presentation role.
    const image = screen.getByRole('presentation')
    expect(image).toHaveAttribute('fetchpriority', 'high')
    expect(image).toHaveAttribute('loading', 'eager')
  })
})
