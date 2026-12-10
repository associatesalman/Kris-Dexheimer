import { Paragraphs } from '../components/ContentBlock'
import { FieldError, ManagedForm } from '../components/Forms'
import { EMAIL_PATTERN, errorProps } from '../components/useFormSubmit'
import { integrations } from '../config/site'
import { contact as content } from '../content/site'

function validate(form: HTMLFormElement): Record<string, string> {
  const get = (n: string) => (form.elements.namedItem(n) as HTMLInputElement | HTMLSelectElement).value.trim()
  const errors: Record<string, string> = {}
  if (!get('name')) errors.name = 'Please enter your name.'
  const email = get('email')
  if (!email) errors.email = 'Please enter your email address.'
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'Please enter a valid email address, like name@example.com.'
  if (!get('subject')) errors.subject = 'Please choose a subject.'
  if (!get('message')) errors.message = 'Please enter a message.'
  return errors
}

/**
 * Right column of the closing cream section (src/sections/StayConnected.tsx).
 * Intended delivery inbox: content.email, configured in the form service, never in this page.
 * Until integrations.contactEndpoint is set, a valid attempt says plainly that nothing was sent.
 */
export function Contact() {
  return (
    <div id="contact" className="connect__col contact" role="region" aria-labelledby="contact-heading">
      <h2 id="contact-heading" className="connect__title">
        {content.heading}
      </h2>
      <Paragraphs entry={content.intro} className="connect__intro" />

      {integrations.formsEnabled.contact ? (
        <ManagedForm
          className="contact-form"
          endpoint={integrations.contactEndpoint}
          unconfiguredNote={
            __REVIEW__ &&
            `Not connected: no contact form service is configured yet. Intended delivery inbox: ${content.email.value}. An email address alone is not a submission endpoint; set integrations.contactEndpoint once a service (e.g. Formspree, Netlify Forms) delivers to that inbox.`
          }
          offlineMessage="This form isn’t connected yet, so your message was not sent. Please try again later."
          validate={validate}
          messages={{
            success: 'Thank you. Your message has been sent.',
            error: 'Sorry, your message could not be sent. Please try again in a moment.',
          }}
        >
          {(errors, clear) => (
            <>
              <div className="field">
                <label htmlFor="contact-name" className="field-label">
                  Name
                </label>
                <input id="contact-name" name="name" type="text" autoComplete="name" required onInput={() => clear('name')} {...errorProps(errors, 'contact-name', 'name')} />
                <FieldError id="contact-name" message={errors.name} />
              </div>
              <div className="field">
                <label htmlFor="contact-email" className="field-label">
                  Email address
                </label>
                <input id="contact-email" name="email" type="email" autoComplete="email" required onInput={() => clear('email')} {...errorProps(errors, 'contact-email', 'email')} />
                <FieldError id="contact-email" message={errors.email} />
              </div>
              <div className="field">
                <label htmlFor="contact-subject" className="field-label">
                  Subject
                </label>
                <div className="select">
                  <select id="contact-subject" name="subject" required defaultValue="" onChange={() => clear('subject')} {...errorProps(errors, 'contact-subject', 'subject')}>
                    <option value="" disabled>
                      Choose a subject
                    </option>
                    {content.subjectOptions.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
                <FieldError id="contact-subject" message={errors.subject} />
              </div>
              <div className="field">
                <label htmlFor="contact-message" className="field-label">
                  Message
                </label>
                <textarea id="contact-message" name="message" rows={6} required onInput={() => clear('message')} {...errorProps(errors, 'contact-message', 'message')} />
                <FieldError id="contact-message" message={errors.message} />
              </div>
              <div>
                <button type="submit" className="btn btn--line">
                  {content.submitLabel}
                </button>
              </div>
            </>
          )}
        </ManagedForm>
      ) : (
        <p className="connect__action">
          <a className="btn btn--line" href={content.mailtoHref}>
            {content.mailtoLabel}
          </a>
        </p>
      )}
    </div>
  )
}
