import { Content, Paragraphs } from '../components/ContentBlock'
import { FieldError, ManagedForm } from '../components/Forms'
import { EMAIL_PATTERN, errorProps } from '../components/useFormSubmit'
import { integrations } from '../config/site'
import { newsletter as content } from '../content/site'

function validate(form: HTMLFormElement): Record<string, string> {
  const value = (form.elements.namedItem('email') as HTMLInputElement).value.trim()
  if (!value) return { email: 'Please enter your email address.' }
  if (!EMAIL_PATTERN.test(value)) return { email: 'Please enter a valid email address, like name@example.com.' }
  return {}
}

/**
 * Left column of the closing cream section (src/sections/StayConnected.tsx). Separate form and
 * endpoint from the contact form. Until a newsletter provider is connected, a valid attempt is
 * answered honestly: nothing was sent or saved.
 */
export function Newsletter() {
  return (
    <div id="newsletter" className="connect__col newsletter" role="region" aria-labelledby="newsletter-heading">
      <h2 id="newsletter-heading" className="connect__title">
        {content.heading}
      </h2>
      <Paragraphs entry={content.intro} className="connect__intro" />

      {integrations.formsEnabled.newsletter ? (
        <ManagedForm
          className="signup"
          endpoint={integrations.newsletterEndpoint}
          unconfiguredNote={__REVIEW__ && 'Pending: Kris confirmed (2026-11-20) she does not have a newsletter account yet, so no provider is set up and this form is not connected. Consent wording is also still to be approved.'}
          offlineMessage="Sign-up isn’t open yet. This form is not connected, so your email address was not sent or saved."
          validate={validate}
          messages={{
            success: 'Thank you for signing up.',
            error: 'Sorry, something went wrong. Please try again in a moment.',
          }}
        >
          {(errors, clear) => (
            <>
              <label htmlFor="newsletter-email" className="field-label">
                {content.emailLabel}
              </label>
              <div className="signup__row">
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  onInput={() => clear('email')}
                  {...errorProps(errors, 'newsletter-email', 'email')}
                />
                <button type="submit" className="btn btn--line">
                  {content.submitLabel}
                </button>
              </div>
              <FieldError id="newsletter-email" message={errors.email} />
              <Content entry={content.consent}>{(text) => <p className="signup__consent">{text}</p>}</Content>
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
