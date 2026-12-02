# krisdexheimer.com

Author website for Kris Dexheimer, built around *Distilled in America*, with room to grow for future books and work.

**Status:** the homepage and the Upside of Down page structure are built. Several items still need client content, client approval or service configuration. `npm run check:launch` lists them all and must pass before launch.

## Stack

- React 19 + TypeScript, bundled with Vite (multi-page: homepage plus secondary pages)
- oxlint for linting

No other runtime dependencies.

## Commands

Requires Node.js 22.18+ (developed on Node 24, which runs the TypeScript launch check directly).

```sh
npm install
npm run dev             # local review view (default): drafts, labels and missing-content notes shown
npm run dev:review      # same as npm run dev (kept as an alias)
npm run dev:production  # local production view: approved content only, as deployed
npm run build           # production build -> dist/
npm run build:review    # review build -> dist-review/ (includes unpublished pages)
npm run preview         # serve dist/
npm run preview:review  # serve dist-review/
npm run lint
npm run check:launch    # content inventory + launch blockers (exit 1 while blocked)
```

## Content workflow

All copy lives in `src/content/site.ts`. Each item is registered in the content inventory (`src/content/status.ts`) as one of:

| Status | Production build | Review build |
|---|---|---|
| `approved(…)` | Shown | Shown |
| `draft(…)` | Shown as plain content while `showDrafts` is on (client-review iteration, 2026-12-01); hidden when off. Notes and sources never ship | Shown as plain content (label and source only when `showAnnotations` is on) |
| `missing(…)` | Hidden (optional blocks are omitted cleanly) | Hidden (an “Awaiting content” note only when `showAnnotations` is on) |

Visible annotations (banner, draft tags, source notes, “Awaiting content” boxes, “Link pending” labels) are switched off by `showAnnotations` in `src/config/mode.ts` (since 2026-12-01), so the review version looks like the finished site while still including drafts. Statuses are unchanged; `npm run check:launch` lists every draft and missing item.

`showDrafts` in `src/config/mode.ts` (ON since 2026-12-01, user authorization) lets draft website copy (synopsis, bio) appear in the production build too. It authorizes visibility, not approval: statuses stay `draft`. Draft values meant for the site are written without `__REVIEW__ &&` so they survive the build; internal reference drafts keep it. Turn it off before final launch to ship approved copy only.

**Deploying:** build command `npm run build`, publish directory `dist`, Node 22.18 or newer. Never deploy `dist-review/` or use `--mode review`.

When Kris approves a draft, change `draft(` to `approved(`. When content arrives, replace `missing(` with `approved(` and the value.

- **Form endpoints:** `src/config/site.ts`. While an endpoint is `null`, its form doesn't render in production. In review mode it validates input but states plainly that nothing was sent.
  - Since 2026-12-01 both forms sit in one cream section above the footer (`src/sections/StayConnected.tsx`: Stay in the Loop left, Contact right) and render in every build. While an endpoint is `null`, a valid submission says the form is not connected and nothing was sent; success is never simulated. Both endpoints are launch blockers.
  - Newsletter: pending. Kris has no newsletter account yet (confirmed 2026-11-20); no provider is set up.
  - Contact: no form service configured. Intended delivery inbox: `contact.email` (dexheimer.kris@gmail.com), set inside the form service; the address alone is not an endpoint.
- **Retailer links:** `retailerOptions` and `goodreads` in `src/content/site.ts` (Amazon, Barnes & Noble, Bookshop, Ingram, Add to Goodreads). Only approved, verified URLs render; review mode shows the rest as labelled placeholders. `check:launch` requires at least one.
- **Deferred sections:** `src/config/sections.ts`. The Book Club Kit and Spirited are deferred for this iteration, (2026-11-20): hidden in production and review builds, nav links removed, code and content kept. `check:launch` lists their items as deferred, not blockers. Set `active: true` to bring one back.
- **Secondary page publishing:** `src/config/pages.ts`. The Upside of Down page is built only in review mode until `published: true`.
- **Styles and design tokens:** `src/styles/global.css`. The interface uses only charcoal, cream, neutral greys and coral. Gold appears only inside the cover artwork.

## Folder organization

```
index.html, upside-of-down/index.html   Page entry points
src/
  sections/      Homepage sections
  components/    Header, footer, accordion, forms, content/status renderers
  pages/         HomePage, UpsideOfDownPage
  content/       site.ts (all copy) and status.ts (inventory)
  config/        navigation, integrations, page publishing, review mode
  styles/        global.css
scripts/         check-launch.ts
public/          Served as-is: cover, author photos, favicons, social image, approved downloads
private/         Never served or committed: manuscripts, documents, correspondence, references
incoming/        Drop zone for newly supplied files (also private)
```

`private/` and `incoming/` are excluded from git, blocked from the dev server and never copied into a build. The launch check also scans `dist/` for documents.

## Assets

| Asset | Location | Status |
|---|---|---|
| Original cover, 1838×2775 | `public/book-image.png` | Untouched master |
| Resized cover copies (720 and 1200 px) | `public/images/distilled-in-america-cover-*.jpg` | Used in the hero, same proportions |
| Social sharing image (1200×630) | `public/images/og-distilled.png` | Uses the unaltered cover; regenerated 2026-11-30 with the new hero copy (“It only takes two”, no bar) |
| Author portrait | `public/Kristine Author Pic (1).jpg` | Used in About Kris |
| Red-door photo and three other photos | `public/` | Not used |
| Interim favicon (flask motif from the cover) | `public/favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` | Interim, needs approval; not the kaha logo |
| Distilled manuscript, EARLY DRAFT (~20,000 words, supplied as `Distilled.pdf`) | `private/manuscripts/Distilled-in-America_manuscript_working-draft.pdf` | Identity verified by contents (see `private/manuscripts/MANUSCRIPT-IDENTIFICATION.md`). Its Ch. 15 “Who am I?” belongs to *The Upside of Down* per Kris. Drafts carry source records (file, section, PDF page, printed page, excerpt/selection/summary). Never place it in `public/`; `check:launch` fails if a document appears there or in `dist/` |
| “A Light in the Darkness” passage | `src/content/site.ts` (`light.explanation`) | Resolved 2026-11-30: Kris supplied the short passage herself (second email), attributed “From Distilled”. The chapter text is no longer needed for this section |
| Published Distilled text or final manuscript **with printed page numbers** | — | Missing (blocker for `book.excerpt`: Kris's selection runs from the top of printed p. 1 to the end of the first paragraph on printed p. 2, ending “Young people started listening to him, and they began to ask these same questions.” That sentence is not in the early draft on file) |
| *The Upside of Down* files | — | Missing |
| kaha publishing logo, transparent (2508×2508 RGBA PNG) | `public/Kaha_Publishing_Logo png transparent.png` | Untouched master, supplied 2026-11-20; replaces the earlier opaque JPG. Alpha verified: fully transparent outside the badge |
| Resized logo copies (160 and 240 px, alpha preserved) | `public/images/kaha-logo-*.png` | Used in the footer at 80 px (72 px on mobile); same artwork and proportions |
| Red Rabbit logo reference | — | Missing |
