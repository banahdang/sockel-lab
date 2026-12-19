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

/**
 * The date the pieces must be ready by (session 14): the earlier of the opening date and the
 * latest day the customer can receive them. Unreadable or empty dates are ignored; '' if neither is usable.
 */
export function neededBy(openingIso: string, receiveByIso: string): string {
  const ok = [openingIso, receiveByIso].filter((d) => Number.isFinite(Date.parse(`${d}T00:00:00Z`)))
  return ok.length === 0 ? '' : ok.sort()[0]
}

/**
 * Working days (Monday to Friday, public holidays not counted) after `fromIso` up to and
 * including the day before `toIso`: the days a customer has for installation between
 * receiving the pieces and the opening. 0 when the dates are unreadable or in the wrong order.
 */
export function workingDaysBetween(fromIso: string, toIso: string): number {
  const from = Date.parse(`${fromIso}T00:00:00Z`)
  const to = Date.parse(`${toIso}T00:00:00Z`)
  if (!Number.isFinite(from) || !Number.isFinite(to) || to <= from) return 0
  let days = 0
  for (let t = from + DAY_MS; t < to; t += DAY_MS) {
    const weekday = new Date(t).getUTCDay()
    if (weekday !== 0 && weekday !== 6) days += 1
  }
  return days
}
