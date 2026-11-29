import { describe, test, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import FAQ from './page'
import { faqData } from '@/data/faqData'

describe('FAQ page', () => {
  test('renders page heading', () => {
    render(<FAQ />)
    expect(
      screen.getByRole('heading', { level: 1, name: /frequently asked questions/i }),
    ).toBeInTheDocument()
  })

  test('renders every question and answer, in order', () => {
    render(<FAQ />)
    const questions = screen.getAllByRole('term').map((term) => term.textContent)
    const answers = screen.getAllByRole('definition').map((definition) => definition.textContent)

    expect(questions).toEqual(faqData.map(({ question }) => `Q: ${question}`))
    expect(answers).toEqual(faqData.map(({ answer }) => `A: ${answer}`))
  })

  // One list, so screen readers announce "list, 12 items" rather than 12 one-item lists.
  test('presents all questions as a single description list', () => {
    const { container } = render(<FAQ />)
    const lists = container.querySelectorAll('dl')

    expect(lists).toHaveLength(1)
    expect(lists[0]?.querySelectorAll('dt')).toHaveLength(faqData.length)
  })

  test('publishes the same questions and answers as FAQPage structured data', () => {
    render(<FAQ />)
    const script = document.querySelector('script[type="application/ld+json"]')
    if (!script) throw new Error('JSON-LD script not found')
    const schema = JSON.parse(script.innerHTML)

    expect(schema['@type']).toBe('FAQPage')
    expect(schema.mainEntity).toEqual(
      faqData.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    )
  })
})
