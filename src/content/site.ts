import { pages } from '../config/pages.ts'
import { approved, draft, missing, type Entry } from './status.ts'

/*
 * All site copy and the content inventory in one place.
 *
 * Sources:
 *  - COVER: the published cover (public/book-image.png).
 *  - BRIEF: client instructions in the project brief.
 *  - MS: the supplied "Distilled.pdf", stored privately as
 *    private/manuscripts/Distilled-in-America_manuscript_working-draft.pdf (76 PDF pages,
 *    no printed page numbers; Word export dated 2026-07-13). Identity checked by contents on
 *    2026-11-17: its title page reads "Distilled In America, By Kristine Dexheimer (around 20,000
 *    words)" and the text calls itself Distilled throughout. Nothing in it identifies it as
 *    The Upside of Down. It is an EARLY DRAFT of Distilled, not the published text:
 *      - its Chapter 15 is "Who am I?" (PDF pp. 65-67). Kris has clarified (2026-11-17) that
 *        "Who am I?" is Chapter 15 of The Upside of Down;
 *      - in the published Distilled, Chapter 15 is unnumbered, titled "A Light in the Darkness",
 *        and begins on page 71, where "the two" and the 7.5% are explained. This file's PDF p. 71
 *        is the end of its Chapter 16 "Equity" and contains none of that.
 *    See private/manuscripts/MANUSCRIPT-IDENTIFICATION.md. The correct Distilled file is needed.
 *    Anything taken or written from this draft is a DRAFT until Kris approves it, and must be
 *    checked against the published edition.
 */

/** Supplied filename, recorded in every source note. */
const MS_FILE = 'Distilled.pdf (early draft of Distilled, not the published text)'
/** The draft has no printed page numbers. */
const NO_PRINTED = 'none (draft has no printed page numbers)'

export const book = {
  shortTitle: 'Distilled',
  fullTitle: 'Distilled in America',
  subtitle: 'An Allegory',
  author: 'Kris Dexheimer',
  /** Printed on the published cover. */
  tagline: 'A cautionary tale of compliance, control, and the cost of comfort.',
  cover: {
    src: '/images/distilled-in-america-cover-1200.jpg',
    srcSet: '/images/distilled-in-america-cover-720.jpg 720w, /images/distilled-in-america-cover-1200.jpg 1200w',
    width: 1838,
    height: 2775,
    alt: 'Cover of Distilled in America: An Allegory, by Kris Dexheimer. A wolf and a caged dog share one face beneath the title, above the line “A cautionary tale of compliance, control, and the cost of comfort.”',
  },
}

export type Retailer = { label: string; href: string }

/** Approved one-line description of the book, used in the hero and as the opening line of the book section. */
const bookOneLiner = 'An allegory about the small number of people who make change possible.'

/**
 * Retailer destinations, one inventory entry each, in the order of the reference layout.
 * Add only real, verified, book-specific URLs (change `missing(` to `approved(`). Only approved
 * destinations render as links; in review mode the others show as labelled placeholders, and in the
 * production build they are omitted. Individually optional: the launch check requires at least one.
 */
export const retailerOptions: { key: string; label: string; href: Entry<string> }[] = [
  { key: 'amazon', label: 'Amazon', href: missing<string>('book.retailer.amazon', __REVIEW__ && 'Amazon product page for Distilled in America. Not supplied or verified.', false) },
  { key: 'barnesNoble', label: 'Barnes & Noble', href: missing<string>('book.retailer.barnesNoble', __REVIEW__ && 'Barnes & Noble product page for Distilled in America. Not supplied or verified.', false) },
  { key: 'bookshop', label: 'Bookshop', href: missing<string>('book.retailer.bookshop', __REVIEW__ && 'Bookshop.org product page for Distilled in America. Not supplied or verified.', false) },
  {
    key: 'ingram',
    label: 'Ingram',
    href: missing<string>(
      'book.retailer.ingram',
      __REVIEW__ && 'Requested 2026-12-01. Needs a verified, book-specific Ingram destination for Distilled in America (for example the title’s public Ingram listing, supplied by Kris or kaha publishing). No such URL has been supplied or found; a generic Ingram login page must not be used.',
      false,
    ),
  },
]

/**
 * TEMPORARY development destination for every retailer button that has no verified URL yet
 * (user instruction 2026-12-01: “temporarily link every button to https://krisdexheimer.com/”).
 * NOT a retailer link and never counted as one: the entries above stay `missing`, the hero
 * “Buy the Book” and “Buy the Book to Continue Reading” links ignore it, and `npm run check:launch`
 * blocks launch while it is in use. Replace each with a verified URL, then set this to null.
 */
export const temporaryRetailerHref: string | null = 'https://krisdexheimer.com/'

/** Purchase links that may be shown in the current build: approved ones always, none otherwise. */
export const availableRetailers: Retailer[] = retailerOptions.flatMap((r) =>
  r.href.status === 'approved' && r.href.value ? [{ label: r.label, href: r.href.value }] : [],
)

export const goodreads = missing<string>('book.goodreads', __REVIEW__ && 'Goodreads listing URL for Distilled (for the “Add to Goodreads” button). Not supplied or verified.', false)

/**
 * Hero copy supplied by Kris in her latest revisions (applied 2026-11-30). Replaces the earlier
 * “7.5% stand up.” line and the cover tagline as description. The 7.5% bar moved to
 * “A Light in the Darkness”.
 */
export const hero = {
  kicker: `${book.subtitle} by ${book.author}`,
  heading: book.shortTitle,
  headline: 'It only takes two',
  description: bookOneLiner,
  cta: 'Buy the Book',
}

export const lightInTheDarkness = {
  /** In the published Distilled this chapter is unnumbered (Kris, 2026-11-17), so no chapter number is shown. */
  eyebrow: 'From Distilled',
  heading: 'A Light in the Darkness',
  figure: '7.5%',
  /** Moved from the hero (2026-11-30). The bar's coral portion stays at exactly 7.5%. */
  barCaption: 'Are you part of the 7.5%?',
  /** Describes the bar as an illustration of the book's idea, never as data or progress. */
  barLabel: 'Illustration: a line with its first 7.5 percent marked in coral.',
  /**
   * Client-supplied book messaging from Kris's second email of her latest revisions (applied
   * 2026-11-30), which supersedes her first version of this section. Shown in her words, attributed
   * through “From Distilled”; no independent research claim is added. Only typographic quotes applied.
   * Replaces the long “Most people will follow orders…” paragraph and the three-question list.
   */
  explanation: approved<string>(
    'light.explanation',
    'If just two people say, “This feels wrong,” then, according to Milgram, 90 percent of the crowd will gain the confidence to live their autonomy.',
    'CLIENT 2026-11-30: passage supplied by Kris (second email, supersedes the first)',
  ),
  /** Phrases given restrained coral emphasis, per Kris's latest reference. */
  emphasis: ['two people', '90 percent'],
  closing: approved<string>(
    'light.closing',
    'Do you have the courage to stand up for change?',
    'CLIENT 2026-11-30: closing question supplied by Kris (second email)',
  ),
}

export const aboutBook = {
  /** Reference-style book section (2026-12-01). */
  heading: 'The book',
  /**
   * Opening line under the heading. Replaces the cover tagline “A cautionary tale of compliance,
   * control, and the cost of comfort.” in this section (instruction 2026-12-01). The tagline is still
   * printed on the cover, so the cover’s alt text keeps it.
   */
  openingLine: bookOneLiner,
  synopsis: draft<string[]>(
    'book.synopsis',
    // Website copy: kept in production builds while showDrafts is on (status stays draft).
    [
      'Distilled in America opens with a fable. A wolf, coaxed away from his pack with the promise of free food and shelter, slowly becomes a beagle in a laboratory cage.',
      'From there, Kris Dexheimer moves between allegory, personal story and Platonic dialogue to examine obedience, comfort and freedom in present-day America, and what we give up when we stop thinking for ourselves. Drawing on history and on studies of obedience such as Stanley Milgram’s experiments, the book invites readers to ask their own questions and to find their voice.',
    ],
    __REVIEW__ && 'Newly written by the team from an EARLY DRAFT of Distilled (the only manuscript supplied); it has no synopsis. Not drawn from the “Who am I?” chapter Kris places in The Upside of Down. It sets up the premise and approach only. Must be checked against the published Distilled before approval; Kris to approve or supply her own.',
    __REVIEW__ && [
      { file: MS_FILE, location: 'Introduction (premise)', pages: 'pp. 6–7', printedPages: NO_PRINTED, kind: 'newly written summary' },
      { file: MS_FILE, location: 'Housekeeping, “Platonic Dialogue and Inquiry”', pages: 'p. 9', printedPages: NO_PRINTED, kind: 'newly written summary' },
      { file: MS_FILE, location: 'Chapter 9, “Milgram Experiment”', pages: 'pp. 41–45', printedPages: NO_PRINTED, kind: 'newly written summary' },
      { file: MS_FILE, location: 'Afterword, “Triple Distilled” (“Find your voice”)', pages: 'p. 76', printedPages: NO_PRINTED, kind: 'newly written summary' },
    ],
  ),
  /** Supplied details only. Formats, page count and ISBN are tracked below and never shown as empty rows. */
  details: [
    { label: 'Title', value: book.fullTitle },
    { label: 'Subtitle', value: book.subtitle },
    { label: 'Author', value: book.author },
  ],
  missingDetails: [
    missing<string>('book.formats', __REVIEW__ && 'Available formats of Distilled.', false),
    missing<string>('book.pages', __REVIEW__ && 'Page count of the published edition.', false),
    missing<string>('book.isbn', __REVIEW__ && 'ISBN(s) of the published edition.', false),
  ],
  missingDetailsSummary: __REVIEW__ && 'Not yet supplied: formats, page count and ISBN. The reference layout has no details list; these can be added once Kris provides them.',
  buyHeading: 'Buy the book',
  goodreadsLabel: 'Add to Goodreads',
  pendingLinksNote:
    __REVIEW__ &&
    'Retailer buttons are shown as placeholders without links (user instruction 2026-12-01: show the buttons, no hrefs yet). Add each verified URL in src/content/site.ts to make it a working link.',
  /**
   * Kris's selection (latest revisions, 2026-11-30): “Start at the top of page one. End at the end of
   * the first paragraph on page 2 with, ‘Young people started listening to him, and they began to ask
   * these same questions.’ Then add the link to buy to continue reading.”
   * Printed book pages, not PDF viewer pages. The old fable excerpt from the early draft was withdrawn.
   */
  excerpt: {
    heading: 'Read an excerpt',
    paragraphs: missing<string[]>(
      'book.excerpt',
      __REVIEW__ &&
        'Kris’s selection: the published Distilled from the top of printed page 1 through the end of the first paragraph on printed page 2, ending “Young people started listening to him, and they began to ask these same questions.” That sentence does not occur in the only manuscript on file (Distilled.pdf, an early ~20,000-word draft with no printed page numbers), so the passage cannot be located there. Needs the published Distilled text or final manuscript with printed page numbers. The earlier fable excerpt from the draft was withdrawn and must not be reused.',
    ),
    /**
     * TEMPORARY LINE (Kris, 2026-12-10: “Coming soon.”), replacing the earlier sample copy.
     * NOT the manuscript excerpt. The continue-reading link stays hidden while it is shown. Shown in the excerpt area in
     * every build (production included, for this iteration) while book.excerpt is missing.
     * `npm run check:launch` blocks launch while it is set. Replace before final sign-off by
     * supplying the real passage in `paragraphs` above, then set this to null.
     */
    placeholder:
      'Coming soon.' as
        | string
        | null,
    /** Shown below the excerpt only when both the excerpt and a real purchase URL exist. */
    continueLabel: 'Buy the Book to Continue Reading',
    continueNote:
      __REVIEW__ &&
      '“Buy the Book to Continue Reading” link: appears below the excerpt once a purchase URL is configured (it uses the first available retailer link). None is configured, so no link is shown.',
  },
}

export const aboutKris = {
  heading: 'About Kris',
  portrait: {
    // Selected from the five supplied photographs: natural light, direct gaze, true to life.
    src: '/Kristine Author Pic (1).jpg',
    width: 968,
    height: 1783,
    alt: 'Kris Dexheimer outdoors in soft evening light, smiling gently, with long curly silver-blond hair and sunglasses resting on her head.',
  },
  bio: draft<string[]>(
    'kris.bio',
    // Website copy: kept in production builds while showDrafts is on (status stays draft).
    [
      'Kris Dexheimer lives in a small village in the heartland of America. She grew up on a farm, earned a BA in International Relations from the University of Wisconsin–Milwaukee, later returned to school for a Master of Arts, and works as a librarian, where she hosts a book club.',
      'She is a mother and a wife. Distilled in America is the book she wrote when, in her words, she was “no longer quiet.”',
    ],
    __REVIEW__ && 'Newly written from Kris’s first-person statements in an EARLY DRAFT of Distilled; no biography was supplied. Corrected 2026-11-17: facts taken only from the “Who am I?” chapter (which Kris places in The Upside of Down), such as “musician”, were removed and are held on the Upside of Down page. Health details are left out. NONE of these facts is verified as current: the draft is several years old. Kris to confirm each one (village, farm upbringing, BA UW–Milwaukee, Master of Arts, still a librarian, still hosts the book club, mother, wife) and approve or replace the text.',
    __REVIEW__ && [
      { file: MS_FILE, location: 'Foreword: village, mom, librarian, wife, “no longer quiet”', pages: 'p. 4', printedPages: NO_PRINTED, kind: 'newly written summary' },
      { file: MS_FILE, location: 'Chapter 2: returned to school for a Master of Arts', pages: 'p. 13', printedPages: NO_PRINTED, kind: 'newly written summary' },
      { file: MS_FILE, location: 'Chapter 3: BA in International Relations, UW–Milwaukee (1992)', pages: 'p. 17', printedPages: NO_PRINTED, kind: 'newly written summary' },
      { file: MS_FILE, location: 'Chapter 4: hosts a book club at the library', pages: 'p. 21', printedPages: NO_PRINTED, kind: 'newly written summary' },
      { file: MS_FILE, location: 'Chapter 16 “Equity”: “I grew up on a farm”', pages: 'p. 68', printedPages: NO_PRINTED, kind: 'newly written summary' },
    ],
  ),
  note: {
    label: 'A Note from Kris About Distilled',
    /** Supplied by Kris on 2026-11-20. Replaces the earlier selection from the early-draft Foreword. */
    text: approved<string[]>(
      'kris.note',
      [
        'Quite a few people have said, “Distilled left me wanting more. It’s too short.” That was by design. I chose the title because Distilled is much like a shot of hard liquor. It is potent, maybe even a bit harsh. It was not written to fill up or satisfy the reader with my thoughts. Instead, my goal from the start was to encourage the reader to build a cocktail around and including the spirit presented.',
      ],
      'CLIENT 2026-11-20: personal note supplied by Kris (typographic quotes only)',
    ),
  },
  thoughts: {
    label: 'Thoughts',
    items: missing<string[]>('kris.thoughts', __REVIEW__ && 'A few short author thoughts from Kris.', false),
  },
}

/**
 * Answers supplied by Kris on 2026-11-20, in her words. Only minimal punctuation applied.
 * The other suggested questions from the brief (“Do you know where Distilled was headed before you
 * embarked?”, “What do you enjoy reading in your free time?”) have no answers and are no longer listed.
 */
const SUPPLIED_FAQ = 'CLIENT 2026-11-20: question and answer supplied by Kris'

export const faq = {
  heading: 'Questions readers ask',
  items: [
    {
      q: 'How many revisions do you do?',
      a: approved<string[]>(
        'faq.revisions',
        [
          'The scariest part of writing is allowing thoughts and words to be typeset forever in one form and time. Because I consider myself more of a rewriter than a writer, I revise until the manuscript is clawed from my grasp for print.',
        ],
        SUPPLIED_FAQ,
      ),
    },
    {
      q: 'Are you working on another book?',
      a: approved<string[]>('faq.anotherBook', ['Yes, stay tuned for updates.'], SUPPLIED_FAQ),
    },
    {
      q: 'Where do you come up with this stuff?',
      a: approved<string[]>(
        'faq.ideas',
        [
          'That question comes up so often. I used to think everyone had similar concepts and ideas swirling through their minds. This stuff comes from silence and space.',
        ],
        SUPPLIED_FAQ,
      ),
    },
    {
      q: 'Do you believe books can change society?',
      a: approved<string[]>(
        'faq.society',
        [
          'Books educate, inform, take the reader on an adventure or a journey, show horrors and delights from time gone by and time yet to come, and the reader is changed. Society is composed of those individuals. Therefore, yes, books can change society.',
        ],
        SUPPLIED_FAQ,
      ),
    },
  ],
}

/** DEFERRED (src/config/sections.ts): hidden in all builds; kept for later reactivation. */
export const bookClub = {
  heading: 'Book Club Kit',
  intro: missing<string[]>('bookClub.intro', __REVIEW__ && 'Short introduction to the Book Club Kit.'),
  resources: missing<string[]>('bookClub.resources', __REVIEW__ && 'Discussion questions or a description of the kit’s resources.'),
  download: missing<{ label: string; href: string }>(
    'bookClub.download',
    __REVIEW__ && 'Approved Book Club Kit file for public/downloads/. None exists yet.',
    false,
  ),
}

/** DEFERRED (src/config/sections.ts): hidden in all builds; kept for later reactivation. */
export const spirited = {
  eyebrow: 'The sequel to Distilled',
  heading: 'Spirited',
  description: missing<string[]>('spirited.description', __REVIEW__ && 'Approved short introduction to Spirited.'),
  /** “Early 2028” is tentative and not approved for publication. */
  timing: missing<string>('spirited.timing', __REVIEW__ && 'Publication timing. “Early 2028” was suggested but is tentative.', false),
  updatesLink: { label: 'Get updates in the newsletter', href: '#newsletter' },
}

export const newsletter = {
  heading: 'Stay in the Loop',
  /** Supplied in the 2026-12-01 instructions. The provider is still PENDING (see integrations.newsletterEndpoint). */
  intro: approved<string[]>(
    'newsletter.intro',
    ['News, excerpts and the occasional note from Kris.'],
    'BRIEF 2026-12-01: newsletter description supplied in the latest instructions; closing sentence removed per Kris (2026-12-10)',
  ),
  emailLabel: 'Email address',
  submitLabel: 'Sign up',
  /** Shown instead of the sign-up form while integrations.formsEnabled.newsletter is false (Kris, 2026-12-10). */
  mailtoLabel: 'Email Kris for Updates',
  mailtoHref: 'mailto:dexheimer.kris@gmail.com?subject=Book%20Updates',
  consent: missing<string>(
    'newsletter.consent',
    __REVIEW__ && 'Consent wording and a privacy notice link. Suggested draft: “Occasional emails from Kris. Unsubscribe anytime.”',
  ),
}

export const contact = {
  heading: 'Contact',
  intro: missing<string[]>('contact.intro', __REVIEW__ && 'Short contact invitation.', false),
  /**
   * Confirmed by Kris on 2026-11-20. Since 2026-12-01 it is the intended DELIVERY inbox for the
   * contact form service (not displayed as a separate contact block). An address alone is not a
   * submission endpoint: see integrations.contactEndpoint.
   */
  email: approved<string>('contact.email', 'dexheimer.kris@gmail.com', 'CLIENT 2026-11-20: contact email confirmed by Kris'),
  subjectOptions: ['General enquiry', 'Book enquiry', 'Other'],
  submitLabel: 'Send Message',
  /** Shown instead of the contact form while integrations.formsEnabled.contact is false (Kris, 2026-12-10). */
  mailtoLabel: 'Email Kris',
  mailtoHref: 'mailto:dexheimer.kris@gmail.com',
}

export const upsideOfDown = {
  title: 'The Upside of Down',
  author: 'Kris Dexheimer',
  path: pages.upsideOfDown.path,
  /** Set in src/config/pages.ts. Until true, the page is excluded from production builds and not linked. */
  published: pages.upsideOfDown.published,
  cover: missing<{ src: string; width: number; height: number; alt: string }>(
    'upside.cover',
    __REVIEW__ && 'Cover image for The Upside of Down.',
  ),
  description: missing<string[]>(
    'upside.description',
    __REVIEW__ && 'Short description of The Upside of Down. The client files “Newly Revised Upside of Down.docx” and “The Upside of Down non fiction pdf.pdf” were not found in the project.',
  ),
  details: missing<{ label: string; value: string }[]>(
    'upside.details',
    __REVIEW__ && 'Details of the edition to describe (format, year, ISBN). Kris to confirm which edition, since a revision is mentioned.',
    false,
  ),
  retailers: missing<Retailer[]>('upside.retailers', __REVIEW__ && 'Purchase links for The Upside of Down, if Kris wants any.', false),
  /**
   * Source material held for possible use on this page. Removed from the Distilled biography on
   * 2026-11-17 after Kris clarified that “Who am I?” is Chapter 15 of The Upside of Down.
   * Review-only reference, not proposed page copy.
   */
  heldMaterialLabel: __REVIEW__ && 'Held for this page: “Who am I?”',
  heldMaterial: draft<string[]>(
    'upside.heldMaterial',
    __REVIEW__ && [
      '“My closet on the second floor of our century old farmhouse extended back and to the left of the door perhaps six feet.”',
      '“Most call the water Librarian. Some call her Musician and Author; others name her neighbor and friend. My parents call the water daughter. To Gary she is Wife. To Ethan she is Mother. To me I am.”',
    ],
    __REVIEW__ &&
      'Exact quotations from the “Who am I?” chapter as it appears (numbered Chapter 15) inside Distilled.pdf, an early Distilled draft. Kris says this chapter is Chapter 15 of The Upside of Down; it has NOT been checked against an Upside of Down manuscript (none supplied), and the wording there may differ. Previously used for the Distilled biography (farmhouse, “Musician and Author”, “Mother”); removed from it. The chapter’s health details are deliberately not carried over. Reference only, not page copy.',
    __REVIEW__ && [
      { file: MS_FILE, location: 'Chapter 15, “Who am I?” (Upside of Down Ch. 15 per Kris)', pages: 'p. 66', printedPages: NO_PRINTED, kind: 'exact excerpt' },
      { file: MS_FILE, location: 'Chapter 15, “Who am I?” (Upside of Down Ch. 15 per Kris)', pages: 'pp. 66–67', printedPages: NO_PRINTED, kind: 'exact excerpt' },
    ],
    false,
  ),
}

export const footer = {
  publisher: 'kaha publishing',
  /**
   * Supplied transparent logo: public/Kaha_Publishing_Logo png transparent.png (2508×2508 RGBA,
   * untouched master; alpha verified 0 everywhere outside the circular badge, the badge itself,
   * including its inner cream band, fully opaque). The footer uses proportional, alpha-preserving
   * resized copies only. The logo reads “kaha”, so its alt text carries the full name.
   */
  publisherLogo: {
    src: '/images/kaha-logo-160.png',
    srcSet: '/images/kaha-logo-160.png 160w, /images/kaha-logo-240.png 240w',
    width: 2508,
    height: 2508,
    alt: 'kaha publishing',
  },
  alsoBy: 'Also by Kris',
}
