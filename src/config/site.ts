/**
 * Site-wide settings: navigation and integrations.
 *
 * Integration endpoints stay `null` until a real service is chosen and connected.
 * While they are null, the forms validate input but never claim that anything was sent or saved.
 */
import { sections } from './sections.ts'

const allNavigation = [
  { label: 'Book', href: '#book' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
  /** Points at the Book Club Kit section; shown only while that section is active. */
  { label: 'Book Club', href: '#book-club', when: sections.bookClub.active },
  /** Left column of the closing cream section; shown while the newsletter is active. */
  { label: 'Newsletter', href: '#newsletter', when: sections.newsletter.active },
  /** Right column of the closing cream section. */
  { label: 'Contact', href: '#contact' },
]

/** Active navigation. Links to deferred sections are left out so no anchor points at hidden content. */
export const navigation = allNavigation.filter((item) => item.when !== false)

export const integrations: {
  /**
   * POST endpoint of the chosen newsletter provider. PENDING: Kris confirmed (2026-11-20) she
   * does not have a newsletter account yet. Do not fill this in until a real account exists.
   */
  newsletterEndpoint: string | null
  /**
   * POST endpoint of a contact form service that delivers to Kris's inbox (contact.email,
   * dexheimer.kris@gmail.com). NOT CONFIGURED: no form service account or existing configuration
   * was found (checked 2026-12-01). An email address alone is not a submission endpoint. While it is
   * null the form validates, then says the message was not sent. Required for launch.
   */
  contactEndpoint: string | null
  /**
   * Whether each form is rendered. Both OFF since 2026-12-10 (Kris): the columns show a mailto
   * link instead. The form components, validation and endpoint settings are kept intact; set the
   * flag back to true (with a real endpoint) to reactivate a form.
   */
  formsEnabled: { newsletter: boolean; contact: boolean }
} = {
  newsletterEndpoint: null,
  contactEndpoint: null,
  formsEnabled: { newsletter: false, contact: false },
}

export const siteDomain = 'krisdexheimer.com'
