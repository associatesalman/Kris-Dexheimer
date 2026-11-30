import { ConceptBar } from '../components/ConceptBar'
import { Content } from '../components/ContentBlock'
import { lightInTheDarkness as content } from '../content/site'

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const emphasisPattern = new RegExp(`(${content.emphasis.map(escape).join('|')})`)

/** Gives Kris's chosen phrases a restrained coral emphasis, without changing her wording. */
function emphasise(text: string) {
  return text.split(emphasisPattern).map((part, i) =>
    content.emphasis.includes(part) ? (
      <em key={i} className="light__em">
        {part}
      </em>
    ) : (
      part
    ),
  )
}

export function LightInTheDarkness() {
  return (
    <section className="section section--cream light" aria-labelledby="light-heading">
      <div className="wrap">
        <p className="eyebrow">{content.eyebrow}</p>
        <h2 id="light-heading" className="section-title">
          {content.heading}
        </h2>
        <div className="light__grid">
          <div className="light__motif">
            <p className="light__figure" aria-hidden="true">
              {content.figure}
            </p>
            <ConceptBar label={content.barLabel} />
            <p className="light__caption">{content.barCaption}</p>
          </div>
          <div className="light__body">
            <Content entry={content.explanation}>
              {(text) => <p className="light__passage">{emphasise(text)}</p>}
            </Content>
            <Content entry={content.closing}>{(line) => <p className="light__primary">{line}</p>}</Content>
          </div>
        </div>
      </div>
    </section>
  )
}
