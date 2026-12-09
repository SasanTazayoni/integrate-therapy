import Link from 'next/link'
import { buildMetadata } from '@/lib/metadata'
import { ADDRESS_ONE_LINE, CONTACT_EMAIL, CONTACT_PHONE_DISPLAY } from '@/lib/siteConfig'

export const metadata = buildMetadata({
  title: 'Privacy Policy and Your Data Rights',
  description:
    'How Integrate Therapy collects, uses and protects your personal data in line with UK GDPR, and how to exercise your data protection rights.',
  path: '/privacy-policy',
})

export default function PrivacyPolicy() {
  return (
    <main>
      <section
        className="block block--grey block--top-condensed privacy__block"
        aria-labelledby="privacy-title"
      >
        <div className="container">
          <h1 id="privacy-title">Privacy Policy</h1>
          <p>Last updated: 9 December 2026</p>
          <p>
            This privacy notice tells you what to expect us to do with your personal information.
            Integrate Therapy is run by Simon Jake Burgess, who is the data controller responsible
            for your personal information.
          </p>

          <section aria-labelledby="contact-details">
            <h2 id="contact-details">Contact details</h2>
            <p>
              <strong>Address:</strong> {ADDRESS_ONE_LINE}
            </p>
            <p>
              <strong>Telephone:</strong> {CONTACT_PHONE_DISPLAY}
            </p>
            <p>
              <strong>Email:</strong> {CONTACT_EMAIL}
            </p>
          </section>

          <section aria-labelledby="what-we-collect">
            <h2 id="what-we-collect">What information we collect, use, and why</h2>
            <p>
              When you contact us through the website contact form, by email or by phone, we collect
              the following information so we can respond to your enquiry:
            </p>
            <ul>
              <li>Your name, email address and phone number</li>
              <li>Anything you choose to tell us in your enquiry</li>
            </ul>
            <p>If you become a client, we also collect the following to provide therapy:</p>
            <ul>
              <li>Your address</li>
              <li>Gender</li>
              <li>Date of birth</li>
              <li>Records of your sessions and payments</li>
            </ul>
            <p>
              We also collect the following special category information to provide therapy. This
              information is subject to additional protection due to its sensitive nature:
            </p>
            <ul>
              <li>
                Health information, including your mental and physical health, medical history and
                anything you share in sessions or in the questionnaires you complete. If you include
                health information in an enquiry, we will treat it in the same way.
              </li>
            </ul>
            <p>
              If we send you questionnaires to complete online, we store your email address, name,
              date of birth and your questionnaire scores. Your individual answers are scored when
              you submit them and are not kept. Questionnaire links are personal to you and expire
              after 14 days.
            </p>
            <p>
              When you visit this website, our hosting provider automatically processes technical
              information such as your IP address and browser type so it can deliver the site and
              keep it secure.
            </p>
          </section>

          <section aria-labelledby="lawful-bases">
            <h2 id="lawful-bases">Lawful bases and data protection rights</h2>
            <p>
              Under UK data protection law, we must have a &quot;lawful basis&quot; for collecting
              and using your personal information. There is a list of possible lawful bases in the
              UK GDPR. You can find out more about lawful bases on the{' '}
              <a
                href="https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/"
                target="_blank"
                rel="noopener noreferrer"
              >
                ICO&apos;s website
              </a>
              .
            </p>
            <p>
              Which lawful basis we rely on may affect your data protection rights which are set out
              in brief below. You can find out more about your data protection rights and the
              exemptions which may apply on the ICO&apos;s website:
            </p>
            <ul>
              <li>
                <strong>Your right of access</strong> — You have the right to ask us for copies of
                your personal information. You can request other information such as details about
                where we get personal information from and who we share personal information with.
                There are some exemptions which means you may not receive all the information you
                ask for.
              </li>
              <li>
                <strong>Your right to rectification</strong> — You have the right to ask us to
                correct personal information you think is inaccurate, and to complete information
                you think is incomplete.
              </li>
              <li>
                <strong>Your right to erasure</strong> — You have the right to ask us to delete your
                personal information.
              </li>
              <li>
                <strong>Your right to restriction of processing</strong> — You have the right to ask
                us to limit how we can use your personal information.
              </li>
              <li>
                <strong>Your right to object to processing</strong> — You have the right to object
                to the processing of your personal data.
              </li>
              <li>
                <strong>Your right to data portability</strong> — You have the right to ask that we
                transfer the personal information you gave us to another organisation, or to you.
              </li>
              <li>
                <strong>Your right to withdraw consent</strong> — When we use consent as our lawful
                basis you have the right to withdraw your consent at any time.
              </li>
            </ul>
            <p>
              If you make a request, we must respond to you without undue delay and in any event
              within one month.
            </p>
            <p>
              To make a data protection rights request, please contact us using the contact details
              at the top of this privacy notice.
            </p>

            <h3>Our lawful bases for the collection and use of your data</h3>
            <p>
              Our lawful bases for collecting or using personal information to provide therapy
              services are:
            </p>
            <ul>
              <li>
                <strong>Contract</strong> — we need the information to respond to your enquiry,
                arrange your sessions and provide the therapy you have agreed to. All of your data
                protection rights may apply, except the right to object.
              </li>
              <li>
                <strong>Legal obligation</strong> — we have to collect or keep the information to
                comply with the law, for example keeping financial records or responding to a court
                order. All of your data protection rights may apply, except the right to erasure,
                the right to object and the right to data portability.
              </li>
              <li>
                <strong>Vital interests</strong> — collecting or using the information is needed
                when someone&apos;s physical or mental health or wellbeing is at urgent or serious
                risk. All of your data protection rights may apply, except the right to object and
                the right to portability.
              </li>
              <li>
                <strong>Consent</strong> — where we ask for your permission for something specific,
                such as contacting your GP or another professional involved in your care. All of
                your data protection rights may apply, except the right to object. You can withdraw
                your consent at any time.
              </li>
            </ul>

            <h3>Our conditions for using health information</h3>
            <p>
              Because health information is special category data, we also need a condition under
              Article 9 of the UK GDPR. We rely on:
            </p>
            <ul>
              <li>
                <strong>Health or social care</strong> — the information is needed to provide
                therapy and is handled by a professional who owes you a duty of confidentiality
                (Article 9(2)(h) UK GDPR and Schedule 1, Part 1, paragraph 2 of the Data Protection
                Act 2018).
              </li>
              <li>
                <strong>Vital interests</strong> — where someone&apos;s life or safety is at risk
                and they are unable to give consent (Article 9(2)(c)).
              </li>
              <li>
                <strong>Legal claims</strong> — where we need to keep or use records to establish,
                exercise or defend legal claims (Article 9(2)(f)).
              </li>
              <li>
                <strong>Explicit consent</strong> — where we ask for your permission for something
                specific, such as contacting your GP (Article 9(2)(a)).
              </li>
            </ul>
          </section>

          <section aria-labelledby="where-we-get">
            <h2 id="where-we-get">Where we get personal information from</h2>
            <ul>
              <li>Directly from you</li>
            </ul>
          </section>

          <section aria-labelledby="who-we-share">
            <h2 id="who-we-share">Who we share information with</h2>
            <h3>Data processors</h3>
            <p>
              <strong>Formspree</strong> — This data processor does the following activities for us:
              They receive and store customer enquiry submissions made through our website contact
              form.
            </p>
            <p>
              <strong>Vercel</strong> — This data processor does the following activities for us:
              They host this website and process technical information, such as your IP address,
              when you visit it.
            </p>
            <p>
              <strong>Render</strong> — This data processor does the following activities for us:
              They host the system you use to complete questionnaires online.
            </p>
            <p>
              <strong>Neon</strong> — This data processor does the following activities for us: They
              store the details and questionnaire scores held in that system.
            </p>
            <p>
              <strong>Resend</strong> — This data processor does the following activities for us:
              They send the emails containing your questionnaire links, so they receive your name
              and email address.
            </p>
            <p>
              Formspree, Vercel, Render, Neon and Resend are based in the United States, so
              information they handle for us may be transferred outside the UK. These transfers are
              protected by the safeguards UK data protection law requires, such as the UK–US data
              bridge or contractual clauses approved by the ICO.
            </p>

            <h3>Other organisations</h3>
            <p>
              <strong>Google</strong> — The map on our Contact page is provided by Google. When it
              loads, your browser connects to Google, which receives technical information such as
              your IP address. Google is responsible for how it uses this information. See our{' '}
              <Link href="/cookie-policy">Cookie Policy</Link> for more details.
            </p>
          </section>

          <section aria-labelledby="how-long">
            <h2 id="how-long">How long we keep information</h2>
            <p>
              We retain personal information and clinical records for 7 years after the end of
              therapy, in line with BACP guidance and the UK limitation period for legal claims.
              After this period, records are securely deleted or destroyed.
            </p>
            <p>
              Your details and questionnaire scores held in our online questionnaire system are
              deleted automatically one year after you stop being an active client, or sooner if you
              ask us to delete them.
            </p>
          </section>

          <section aria-labelledby="confidentiality">
            <h2 id="confidentiality">Duty of confidentiality</h2>
            <p>
              We are subject to a common law duty of confidentiality. However, there are
              circumstances where we will share relevant health and care information. These are
              where:
            </p>
            <ul>
              <li>
                you&apos;ve provided us with your consent (we have taken it as implied to provide
                you with care, or you have given it explicitly for other uses);
              </li>
              <li>
                we have a legal requirement (including court orders) to collect, share or use the
                data;
              </li>
              <li>
                on a case-by-case basis, the public interest to collect, share and use the data
                overrides the public interest served by protecting the duty of confidentiality (for
                example sharing information with the police to support the detection or prevention
                of serious crime).
              </li>
            </ul>
          </section>

          <section aria-labelledby="complaints">
            <h2 id="complaints">How to complain</h2>
            <p>
              If you have any concerns about our use of your personal data, you can make a complaint
              to us using the contact details at the top of this privacy notice.
            </p>
            <p>
              If you remain unhappy with how we&apos;ve used your data after raising a complaint
              with us, you can also complain to the ICO.
            </p>
            <address>
              <strong>Information Commissioner&apos;s Office</strong>
              <br />
              Wycliffe House
              <br />
              Water Lane
              <br />
              Wilmslow
              <br />
              Cheshire
              <br />
              SK9 5AF
              <br />
              <br />
              Helpline number: 0303 123 1113
              <br />
              Website:{' '}
              <a
                href="https://www.ico.org.uk/make-a-complaint"
                target="_blank"
                rel="noopener noreferrer"
              >
                ico.org.uk/make-a-complaint
              </a>
            </address>
          </section>
        </div>
      </section>
    </main>
  )
}
