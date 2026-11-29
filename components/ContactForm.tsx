import Button from './Button'

export default function ContactForm() {
  return (
    <div className="container--grey contact-form__container">
      <form
        className="contact__form"
        action="https://formspree.io/f/xgergodj"
        method="POST"
        data-testid="contact-form"
      >
        <h3 className="block__header">Enquiries form</h3>
        <div className="contact__form-row">
          <div className="contact__form-group">
            <label htmlFor="fullname">Full name:</label>
            <input
              id="fullname"
              type="text"
              name="name"
              required
              maxLength={100}
              aria-describedby="fullname-hint"
            />
            <span id="fullname-hint" className="form__hint">
              Required. Maximum 100 characters.
            </span>
          </div>
          <div className="contact__form-group">
            <label htmlFor="contactnumber">Contact number:</label>
            <input
              id="contactnumber"
              type="tel"
              name="contact"
              pattern="[0-9+\(\)\-\s]{7,20}"
              maxLength={20}
              aria-describedby="contactnumber-hint"
            />
            <span id="contactnumber-hint" className="form__hint">
              Optional. 7–20 characters: digits, spaces, +, - or brackets.
            </span>
          </div>
          <div className="contact__form-group">
            <label htmlFor="email">Email:</label>
            <input
              id="email"
              type="email"
              name="email"
              required
              minLength={5}
              maxLength={254}
              aria-describedby="email-hint"
            />
            <span id="email-hint" className="form__hint">
              Required. Enter a valid email address.
            </span>
          </div>
        </div>
        <div className="contact__form-group">
          <label htmlFor="enquiry">Your enquiry:</label>
          <textarea
            className="contact__form--textarea"
            id="enquiry"
            cols={100}
            rows={5}
            name="enquiry"
            required
            minLength={10}
            maxLength={300}
            aria-describedby="enquiry-hint"
          ></textarea>
          <span id="enquiry-hint" className="form__hint">
            Required. Between 10 and 300 characters.
          </span>
        </div>

        {/* Honeypot: hidden from people and screen readers, and out of the tab order.
            Formspree discards any submission where a bot has filled it in. */}
        <div className="form__honeypot" aria-hidden="true">
          <label htmlFor="gotcha">Leave this field empty</label>
          <input id="gotcha" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="container__buttons">
          <Button type="submit">Submit</Button>
          <Button type="reset">Clear</Button>
        </div>
      </form>
    </div>
  )
}
