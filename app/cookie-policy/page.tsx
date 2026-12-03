import { buildMetadata } from '@/lib/metadata'
import { CONTACT_EMAIL } from '@/lib/siteConfig'

export const metadata = buildMetadata({
  title: 'Cookie Policy and Third-Party Cookies',
  description:
    'This website does not set any cookies or use analytics or tracking. Read about the third-party cookies Google Maps may set on the contact page.',
  path: '/cookie-policy',
})

export default function CookiePolicy() {
  return (
    <main>
      <section
        className="block block--grey block--top-condensed privacy__block"
        aria-labelledby="cookie-title"
      >
        <div className="container">
          <h1 id="cookie-title">Cookie Policy</h1>
          <p>Last updated: 3 December 2026</p>
          <p>This policy explains how Integrate Therapy uses cookies on this website.</p>

          <section aria-labelledby="cookie-what">
            <h2 id="cookie-what">What are cookies?</h2>
            <p>
              Cookies are small text files stored on your device when you visit a website. They are
              widely used to make websites work or to provide information to the site owner.
            </p>
          </section>

          <section aria-labelledby="cookie-use">
            <h2 id="cookie-use">Does this website use cookies?</h2>
            <p>
              No. This website does not set any cookies. We do not use analytics, advertising, or
              tracking technologies of any kind. No personal data is collected through cookies on
              this site.
            </p>
          </section>

          <section aria-labelledby="cookie-third">
            <h2 id="cookie-third">Third-party cookies</h2>
            <p>
              The Contact page includes an embedded Google Map. The map loads automatically as you
              scroll to it, and when it does your browser connects to Google, which may set its own
              cookies and receive technical information such as your IP address. We have no control
              over these cookies. Please refer to{' '}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google&apos;s Privacy Policy
              </a>{' '}
              for more information.
            </p>
            <p>
              When you submit the contact form, your enquiry is sent to Formspree, our form
              provider, and your browser briefly visits their website. Formspree may set its own
              cookies or run a spam check at that point. Please refer to{' '}
              <a
                href="https://formspree.io/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
              >
                Formspree&apos;s Privacy Policy
              </a>{' '}
              for more information.
            </p>
          </section>

          <section aria-labelledby="cookie-changes">
            <h2 id="cookie-changes">Changes to this policy</h2>
            <p>
              If we introduce any cookies in the future, this policy will be updated and, where
              required by law, your consent will be sought before any non-essential cookies are set.
            </p>
          </section>

          <section aria-labelledby="cookie-contact">
            <h2 id="cookie-contact">Contact</h2>
            <p>
              If you have any questions about this policy, please contact us at{' '}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>
          </section>
        </div>
      </section>
    </main>
  )
}
