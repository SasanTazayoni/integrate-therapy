import { buildMetadata } from '@/lib/metadata'
import Image from 'next/image'
import LinkButton from '@/components/LinkButton'
import { services } from '@/data/services'

export const metadata = buildMetadata({
  title: 'Therapy for Anxiety, Depression and More',
  description:
    'Explore the range of issues Simon Burgess can help with, including anxiety, depression, trauma, relationship difficulties, stress, grief and more.',
  path: '/services',
})

export default function Services() {
  return (
    <main>
      <section className="block block--grey block--top" aria-labelledby="services-title">
        <div className="container">
          <h1 id="services-title" className="services__title">
            How I Can Help
          </h1>

          <ul
            className="services__list"
            data-testid="services-list"
            aria-label="List of services I provide"
          >
            {services.map((service, i) => (
              <li key={service} className="list__item" style={{ '--i': i }}>
                {service}
              </li>
            ))}
          </ul>

          <div className="grid grid--1x2 container__buttons">
            <LinkButton
              href="/faq"
              aria-label="Go to frequently asked questions page"
              data-testid="faq-button"
            >
              FAQ
            </LinkButton>
            <LinkButton
              href="/contact"
              aria-label="Go to contact page"
              data-testid="contact-button"
            >
              Contact
            </LinkButton>
          </div>
        </div>
      </section>

      <div className="services__image" aria-hidden="true">
        <Image
          src="/images/servicesxlarge.jpg"
          alt=""
          fill
          style={{ objectFit: 'cover' }}
          sizes="100vw"
        />
      </div>
    </main>
  )
}
