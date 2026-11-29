import { buildMetadata } from '@/lib/metadata'
import LinkButton from '@/components/LinkButton'
import FAQItem from '@/components/FAQItem'
import { faqData } from '@/data/faqData'

export const metadata = buildMetadata({
  title: 'Therapy FAQs: Fees, Sessions and Booking',
  description:
    'Answers to common questions about integrative psychotherapy sessions with Simon Burgess, including fees, session formats and what to expect.',
  path: '/faq',
})

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function FAQ() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <section className="block block--grey block--top-condensed" aria-labelledby="faq-title">
        <h1 id="faq-title">Frequently Asked Questions</h1>

        <div className="faq__list">
          {faqData.map((faq) => (
            <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
          ))}
        </div>

        <div className="grid grid--1x2 container__buttons">
          <LinkButton href="/" aria-label="Go to Home page">
            Home
          </LinkButton>
          <LinkButton href="/contact" aria-label="Go to Contact page">
            Contact
          </LinkButton>
        </div>
      </section>
    </main>
  )
}
