import Image from 'next/image'
import {
  ADDRESS_ONE_LINE,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_DISPLAY,
  OFFICE_HOURS,
  formatOfficeHours,
} from '@/lib/siteConfig'

export default function ContactCard() {
  return (
    <div className="container--white contact-card__container" data-testid="contact-card">
      <div className="grid grid--1x2">
        <div className="contact__card">
          <div className="contact__card-text">
            <h2 className="contact__card-header">Contact Details</h2>
            <p>Please contact me with the details below:</p>
            <p>
              <strong>Email:</strong>{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="contact__strong">
                {CONTACT_EMAIL}
              </a>
            </p>
            <p>
              <strong>Mobile:</strong>{' '}
              <a href={`tel:${CONTACT_PHONE}`} className="contact__strong">
                {CONTACT_PHONE_DISPLAY}
              </a>
            </p>
            <p>
              <strong>Address:</strong>{' '}
              <span className="contact__strong" data-testid="contact-address">
                {ADDRESS_ONE_LINE}
              </span>
            </p>
            <h3>Office hours:</h3>
            <ul>
              {OFFICE_HOURS.map((hours) => {
                const text = formatOfficeHours(hours)
                return <li key={text}>{text}</li>
              })}
            </ul>
          </div>
        </div>
        <div>
          <Image
            className="contact__card-image"
            src="/images/contactpic.jpeg"
            alt="Picture of Simon Burgess, therapist"
            width={427}
            height={529}
          />
        </div>
      </div>
    </div>
  )
}
