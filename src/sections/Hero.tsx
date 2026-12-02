import { availableRetailers, book, hero } from '../content/site'

export function Hero() {
  // A “Buy the Book” button that leads only to unlinked retailer buttons would mislead,
  // so it appears once at least one real purchase link is configured.
  const showBuy = availableRetailers.length > 0
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="wrap hero__grid">
        <div className="hero__lead">
          <p className="kicker">{hero.kicker}</p>
          <h1 id="hero-heading" className="hero__title">
            {hero.heading}
          </h1>
          <p className="hero__headline">{hero.headline}</p>
        </div>

        <div className="hero__cover">
          <img
            src={book.cover.src}
            srcSet={book.cover.srcSet}
            sizes="(max-width: 760px) min(78vw, 340px), 460px"
            width={book.cover.width}
            height={book.cover.height}
            alt={book.cover.alt}
            fetchPriority="high"
            decoding="async"
          />
        </div>

        <div className="hero__body">
          <p className="hero__supporting">{hero.description}</p>
          {showBuy && (
            <a className="btn btn--primary" href="#buy">
              {hero.cta}
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
