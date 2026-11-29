import type { Metadata } from 'next'
import Image from 'next/image'
import { SITE_URL } from '@/lib/siteConfig'
import LinkButton from '@/components/LinkButton'
import { services } from '@/data/services'

export const metadata: Metadata = {
  title: 'How I Can Help',
  description:
    'Explore the range of issues Simon Burgess can help with, including anxiety, depression, trauma, relationship difficulties, stress, grief and more.',
  alternates: {
    canonical: `${SITE_URL}/services`,
  },
  openGraph: {
    title: 'How I Can Help | Integrate Therapy',
    description:
      'Explore the range of issues Simon Burgess can help with, including anxiety, depression, trauma, relationship difficulties, stress, grief and more.',
    url: `${SITE_URL}/services`,
    images: [{ url: `${SITE_URL}/images/hero.jpg` }],
  },
}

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
              <li key={service} className={`list__item delay-${i}`}>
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
