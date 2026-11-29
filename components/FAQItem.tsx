type FAQItemProps = {
  question: string
  /** Plain text: the FAQ page also publishes answers as structured data for search engines. */
  answer: string
}

/** One question-and-answer group. Render inside the FAQ page's single <dl>. */
export default function FAQItem({ question, answer }: FAQItemProps) {
  return (
    <div className="faq__item">
      <dt className="faq">
        <span className="faq__q">Q:</span> {question}
      </dt>
      <dd className="faq">
        <span className="faq__a">A:</span> {answer}
      </dd>
    </div>
  )
}
