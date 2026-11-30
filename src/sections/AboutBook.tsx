import { Content, MissingNote, Paragraphs } from '../components/ContentBlock'
import { visible } from '../components/visibility'
import { isReview } from '../config/mode'
import { aboutBook as content, goodreads, retailers } from '../content/site'

/**
 * Kris's selection, shown in full, followed by a link to buy the book to continue reading.
 * The link uses a real configured purchase URL (the first retailer) and never renders without one.
 */
function Excerpt() {
  const { paragraphs, heading, continueLabel, continueNote } = content.excerpt
  if (!visible(paragraphs) && !isReview) return null
  const purchase = retailers.status === 'approved' ? retailers.value?.[0] : undefined

  return (
    <div className="excerpt">
      <h3 className="subheading">{heading}</h3>
      <Content entry={paragraphs}>
        {(paras) => (
          <div className="excerpt__text">
            {paras.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        )}
      </Content>
      {purchase ? (
        <a className="btn btn--outline excerpt__continue" href={purchase.href} target="_blank" rel="noopener">
          {continueLabel}
          <span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      ) : (
        <MissingNote compact note={continueNote} />
      )}
    </div>
  )
}

function Buy() {
  const hasLinks = visible(retailers) || visible(goodreads)
  if (!hasLinks && !isReview) return null
  return (
    <div id="buy" className="buy">
      <h3 className="subheading">{content.buyHeading}</h3>
      <Content entry={retailers}>
        {(list) => (
          <ul className="buy__links">
            {list.map((r) => (
              <li key={r.href}>
                <a className="btn btn--outline" href={r.href} target="_blank" rel="noopener">
                  {r.label}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </Content>
      <Content entry={goodreads}>
        {(href) => (
          <a className="text-link buy__goodreads" href={href} target="_blank" rel="noopener">
            Add to Goodreads<span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        )}
      </Content>
    </div>
  )
}

export function AboutBook() {
  return (
    <section id="book" className="section book" aria-labelledby="book-heading">
      <div className="wrap">
        <h2 id="book-heading" className="section-title">
          {content.heading}
        </h2>
        <div className="book__grid">
          <div className="book__main">
            <Paragraphs entry={content.synopsis} />
            <Buy />
          </div>

          <div>
            <dl className="details">
              {content.details.map((d) => (
                <div className="details__row" key={d.label}>
                  <dt>{d.label}</dt>
                  <dd>{d.value}</dd>
                </div>
              ))}
            </dl>
            <MissingNote compact note={content.missingDetailsSummary} />
          </div>
        </div>

        <Excerpt />
      </div>
    </section>
  )
}
