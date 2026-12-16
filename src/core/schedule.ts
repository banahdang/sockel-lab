/** Dates as YYYY-MM-DD strings, calculated in UTC so the answer does not depend on the visitor's time zone. */
const DAY_MS = 24 * 3600 * 1000

/**
 * The last day drawings can be approved for the pieces to be ready on `neededIso`,
 * given the usual production time. Returns '' for an unreadable date.
 */
export function approveBy(neededIso: string, leadTimeWeeks: number): string {
  const needed = Date.parse(`${neededIso}T00:00:00Z`)
  if (!Number.isFinite(needed)) return ''
  return new Date(needed - leadTimeWeeks * 7 * DAY_MS).toISOString().slice(0, 10)
}
