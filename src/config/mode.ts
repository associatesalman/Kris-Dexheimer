/**
 * Review mode shows drafts and missing-content notes for internal and client review.
 * Start it with `npm run dev:review` or build it with `npm run build:review` (output: dist-review/).
 * The normal `npm run build` is the production build: approved content only, no annotations.
 *
 * `__REVIEW__` is a compile-time constant (vite.config.ts), so review-only code is removed from production bundles.
 */
export const isReview: boolean = __REVIEW__

/**
 * Visible development annotations (review banner, “Draft for approval” tags, source notes,
 * “Awaiting content” boxes, “Link pending” labels). OFF since 2026-12-01: the client review version
 * must look like the finished site. Review mode still includes draft content (e.g. the synopsis),
 * shown cleanly. Statuses and missing items stay tracked in src/content/site.ts and are listed by
 * `npm run check:launch`. Set to `isReview` temporarily for an internal annotated pass.
 */
export const showAnnotations: boolean = false
