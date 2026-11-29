import { describe, test, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import TrainingSection from './TrainingSection'

describe('TrainingSection component', () => {
  beforeEach(() => {
    render(<TrainingSection />)
  })

  test('renders the section with the correct heading', () => {
    const heading = screen.getByRole('heading', { name: /my training/i })
    expect(heading).toBeInTheDocument()
  })

  test('renders all paragraphs', () => {
    const paragraphs = screen.getAllByText(
      /I am a fully qualified|My professional training|I am also a member/i,
    )
    expect(paragraphs.length).toBe(3)
  })

  // Accessible names match the visible text, so voice-control users can say "click Services".
  test('renders a Services button linking to the services page', () => {
    expect(screen.getByRole('link', { name: 'Services' })).toHaveAttribute('href', '/services')
  })

  test('renders a Contact button linking to the contact page', () => {
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/contact')
  })
})
