import { describe, test, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import FAQItem from './FAQItem'

const question = 'How long is a session?'
const answer = 'Each session lasts 50 minutes.'

// FAQItem is a group within the FAQ page's <dl>, so render it inside one here too.
function renderItem() {
  return render(
    <dl>
      <FAQItem question={question} answer={answer} />
    </dl>,
  )
}

describe('FAQItem Component', () => {
  test('renders the question as a term', () => {
    renderItem()
    expect(screen.getByRole('term')).toHaveTextContent(`Q: ${question}`)
  })

  test('renders the answer as its definition', () => {
    renderItem()
    expect(screen.getByRole('definition')).toHaveTextContent(`A: ${answer}`)
  })

  test('groups the question and answer in one styled item', () => {
    const { container } = renderItem()
    const item = container.querySelector('dl > .faq__item')
    expect(item?.querySelector('dt')).toBeInTheDocument()
    expect(item?.querySelector('dd')).toBeInTheDocument()
  })
})
