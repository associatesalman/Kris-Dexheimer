import { Content, MissingNote, Paragraphs } from '../components/ContentBlock'
import { visible } from '../components/visibility'
import { isReview, showAnnotations } from '../config/mode'
import { aboutBook as content, availableRetailers, book, goodreads, retailerOptions, temporaryRetailerHref } from '../content/site'

/*
 * Book section + excerpt, built to match the reference sample (kris-website-sample-2): cream
 * background, cover left with an offset shadow, heading / opening line / description / retailer
 * buttons right, then a simple excerpt between two thin dividers. Real content only: the sample's
 * placeholder text, reviewer line and “signed copies” note are deliberately not used.
 */

const newTab = <span className="visually-hidden"> (opens in a new tab)</span>

/**
 * Kris's selection, shown in full, followed by a link to buy the book to continue reading.
 * The link uses a real configured purchase URL (the first available retailer) and never renders without one.
 */
function Excerpt() {
  const { paragraphs, heading, placeholder, continueLabel, continueNote } = content.excerpt
  // While the passage is missing, the area shows the temporary sample line (every build) or, in
  // local development / review, at least its heading and dividers.
  if (!visible(paragraphs) && !placeholder && !isReview) return null
  const purchase = availableRetailers[0]

  return (
    <div className="excerpt">
      <h3 className="excerpt__heading">{heading}</h3>
      <Content entry={paragraphs}>
        {(paras) => (
          <div className="excerpt__text">
            {paras.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        )}
      </Content>
      {/* TEMPORARY “Coming soon.” line (content.excerpt.placeholder), until the real passage is supplied. */}
      {!visible(paragraphs) && placeholder && (
        <div className="excerpt__text">
          <p>{placeholder}</p>
        </div>
      )}
      {visible(paragraphs) && purchase ? (
        <a className="sbtn" href={purchase.href} target="_blank" rel="noopener">
          {continueLabel}
          {newTab}
        </a>
      ) : (
        <MissingNote compact note={continueNote} />
      )}
    </div>
  )
}

/**
 * Retailer buttons as in the reference picture: Amazon filled, then Barnes & Noble, Bookshop,
 * Ingram and Add to Goodreads outlined. All five are real links. A verified URL (approved in
 * src/content/site.ts) opens the retailer in a new tab; until then the button uses the TEMPORARY
 * development destination `temporaryRetailerHref` (tracked as a launch blocker, never labelled on
 * the page). With neither, the button is omitted rather than shown as a dead control.
 */
function Buy() {
  const goodreadsHref = goodreads.status === 'approved' ? goodreads.value : null
  const options = [
    ...retailerOptions.map((r) => ({ key: r.key, label: r.label, href: r.href.status === 'approved' ? r.href.value : null })),
    { key: 'goodreads', label: content.goodreadsLabel, href: goodreadsHref },
  ]
    .map((o) => ({ ...o, verified: o.href !== null, href: o.href ?? temporaryRetailerHref }))
    .filter((o): o is { key: string; label: string; verified: boolean; href: string } => o.href !== null)
  if (!options.length) return null
  const pending = options.filter((o) => !o.verified).map((o) => o.label)

  return (
    <div id="buy" className="book__buy">
      <h3 className="visually-hidden">{content.buyHeading}</h3>
      <ul className="book__buttons">
        {options.map((o, i) => (
          <li key={o.key}>
            <a
              className={i === 0 ? 'sbtn sbtn--fill' : 'sbtn'}
              href={o.href}
              {...(o.verified ? { target: '_blank', rel: 'noopener' } : {})}
            >
              {o.label}
              {o.verified && newTab}
            </a>
            {__REVIEW__ && showAnnotations && !o.verified && <span className="sbtn__status">Temporary link</span>}
          </li>
        ))}
      </ul>
      {__REVIEW__ && pending.length > 0 && (
        <MissingNote compact note={`Temporary destination ${temporaryRetailerHref} in use for: ${pending.join(', ')}. Replace with verified URLs before launch.`} />
      )}
    </div>
  )
}

export function AboutBook() {
  return (
    <section id="book" className="section book" aria-labelledby="book-heading">
      <div className="wrap">
        <div className="book__grid">
          <img
            className="book__cover"
            src={book.cover.src}
            srcSet={book.cover.srcSet}
            sizes="(max-width: 780px) min(calc(100vw - 48px), 320px), 340px"
            width={book.cover.width}
            height={book.cover.height}
            alt={book.cover.alt}
            loading="lazy"
            decoding="async"
          />

          <div className="book__main">
            <h2 id="book-heading" className="book__title">
              {content.heading}
            </h2>
            <p className="book__opening">{content.openingLine}</p>
            {/* Draft synopsis: review mode only, labelled “Draft for Kris’s approval” until approved. */}
            <Paragraphs entry={content.synopsis} className="book__desc" collapseSources />
            <Buy />
            <MissingNote compact note={content.missingDetailsSummary} />
          </div>
        </div>

        <Excerpt />
      </div>
    </section>
  )
}
