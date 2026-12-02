import { isReview, showDrafts } from '../config/mode'
import type { Entry } from '../content/status'

/**
 * True when an entry has content that may be shown in the current build: approved content always;
 * draft content in review mode or while showDrafts is on, provided its value survived the build.
 */
export function visible(entry: Entry<unknown>) {
  if (entry.status === 'approved') return true
  return entry.status === 'draft' && entry.value !== null && (isReview || showDrafts)
}
