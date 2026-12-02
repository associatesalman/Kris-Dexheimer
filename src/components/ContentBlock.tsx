import type { ReactNode } from 'react'
import { isReview, showAnnotations, showDrafts } from '../config/mode'
import type { Entry } from '../content/status'

/** Internal note for content that hasn't been supplied. Rendered only while showAnnotations is on. */
export function MissingNote({ note, compact = false }: { note: string | false; compact?: boolean }) {
  if (!isReview || !showAnnotations || !note) return null
  return (
    <div className={compact ? 'review-note review-note--compact' : 'review-note'}>
      <span className="review-note__tag">Awaiting content</span>
      <p>{note}</p>
    </div>
  )
}

/**
 * Renders an inventory entry:
 *  - approved: its content.
 *  - draft: its content, in review mode or while showDrafts is on (plain; marked “Draft for
 *    approval” only in review mode with showAnnotations on). Its status is unchanged either way.
 *  - missing: nothing on the page (an internal note only while showAnnotations is on).
 */
export function Content<T>({
  entry,
  children,
  collapseSources = false,
}: {
  entry: Entry<T>
  children: (value: T) => ReactNode
  /** Review mode: fold the source list into a disclosure so the layout reads as it will in production. */
  collapseSources?: boolean
}) {
  if (entry.status === 'approved' && entry.value !== null) return <>{children(entry.value)}</>
  if (entry.status === 'draft' && entry.value !== null && (isReview || showDrafts)) {
    if (!isReview || !showAnnotations) return <>{children(entry.value)}</>
    return (
      <div className="draft">
        <p className="draft__tag">
          Draft for Kris’s approval <span className="draft__source">{entry.note}</span>
        </p>
        {entry.provenance &&
          (() => {
            const list = (
              <ul className="draft__provenance">
                {entry.provenance.map((src, i) => (
                  <li key={i}>
                    <strong>{src.kind}</strong> · {src.file}, {src.location}, PDF {src.pages}, printed {src.printedPages}
                  </li>
                ))}
              </ul>
            )
            return collapseSources ? (
              <details className="draft__sources">
                <summary>Sources ({entry.provenance.length})</summary>
                {list}
              </details>
            ) : (
              list
            )
          })()}
        {children(entry.value)}
      </div>
    )
  }
  if (!isReview) return null
  return <MissingNote note={entry.note} />
}

/** Paragraph helper for string[] entries. */
export function Paragraphs({
  entry,
  className = 'prose',
  collapseSources = false,
}: {
  entry: Entry<string[]>
  className?: string
  collapseSources?: boolean
}) {
  return (
    <Content entry={entry} collapseSources={collapseSources}>
      {(paras) => (
        <div className={className}>
          {paras.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      )}
    </Content>
  )
}
