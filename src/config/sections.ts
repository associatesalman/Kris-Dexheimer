/**
 * Homepage section switches. Read by the homepage, the navigation, the review banner and the
 * launch check. Keep this file free of imports so the Node launch check can load it.
 *
 * A deferred section is hidden in BOTH production and review builds. Its component and its
 * content entries (src/content/site.ts) are kept intact; the launch check lists those entries as
 * "deferred" and does not count them as launch blockers. To reactivate a section, set
 * `active: true` (its nav link, if any, returns automatically).
 */
export const sections = {
  /**
   * Deferred 2026-11-20. Kris has not supplied the kit and suggested adding its button later.
   */
  bookClub: {
    active: false,
    contentPrefix: 'bookClub.',
    reason: 'Deferred for this iteration: Kris has not supplied the kit and will add its button later.',
  },
  /**
   * Deferred 2026-11-20. Kris: “Let’s leave Spirited on the shelf until we get through the stuff
   * we are working on right now. We can add the button as I get closer.”
   */
  spirited: {
    active: false,
    contentPrefix: 'spirited.',
    reason: 'Deferred for this iteration at Kris’s request (“leave Spirited on the shelf”); add it back as the release gets closer.',
  },
  /**
   * Hidden 2026-11-20 (no newsletter account), restored 2026-12-01 as the left column of the closing
   * cream section. The provider is still pending: the form validates but says nothing was sent
   * until integrations.newsletterEndpoint is set.
   */
  newsletter: {
    active: true,
    contentPrefix: 'newsletter.',
    reason: 'Restored 2026-12-01; provider still pending (Kris has no newsletter account yet).',
  },
}

/** Content ids that belong to a deferred section. */
export function isDeferred(id: string): boolean {
  return Object.values(sections).some((s) => !s.active && id.startsWith(s.contentPrefix))
}
