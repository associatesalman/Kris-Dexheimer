import { sections } from '../config/sections'
import { Contact } from './Contact'
import { Newsletter } from './Newsletter'

/**
 * Closing cream section, directly above the footer: one shared full-width background with
 * Stay in the Loop on the left and Contact on the right (final placement, 2026-12-01).
 * Stacks newsletter first, contact second on narrow screens. Each column has its own anchor.
 */
export function StayConnected() {
  const showNewsletter = sections.newsletter.active
  return (
    <section className="section section--cream connect" aria-label="Newsletter and contact">
      <div className={showNewsletter ? 'wrap connect__grid' : 'wrap connect__grid connect__grid--single'}>
        {showNewsletter && <Newsletter />}
        <Contact />
      </div>
    </section>
  )
}
