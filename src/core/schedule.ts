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

/** Easter Sunday (Gregorian) as UTC milliseconds, by the anonymous Gregorian algorithm. */
function easterSunday(year: number): number {
  const a = year % 19
  const b = Math.floor(year / 100)
  const c = year % 100
  const d = Math.floor(b / 4)
  const e = b % 4
  const f = Math.floor((b + 8) / 25)
  const g = Math.floor((b - f + 1) / 3)
  const h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4)
  const k = c % 4
  const l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const month = Math.floor((h + l - 7 * m + 114) / 31)
  const day = ((h + l - 7 * m + 114) % 31) + 1
  return Date.UTC(year, month - 1, day)
}

/**
 * Swedish days without normal work that can fall on a weekday (session 15): the public holidays
 * (New Year's Day, Epiphany, Good Friday, Easter Monday, 1 May, Ascension Day, National Day,
 * Christmas Day, Boxing Day) and the three eves most workplaces close on (Midsummer Eve,
 * Christmas Eve, New Year's Eve). Returned as YYYY-MM-DD.
 */
export function swedishNonWorkingDays(year: number): string[] {
  const iso = (t: number) => new Date(t).toISOString().slice(0, 10)
  const fixed = (month: number, day: number) => iso(Date.UTC(year, month - 1, day))
  const easter = easterSunday(year)
  // Midsummer Eve is the Friday between 19 and 25 June.
  let midsummerEve = Date.UTC(year, 5, 19)
  while (new Date(midsummerEve).getUTCDay() !== 5) midsummerEve += DAY_MS
  return [
    fixed(1, 1),
    fixed(1, 6),
    iso(easter - 2 * DAY_MS),
    iso(easter + DAY_MS),
    fixed(5, 1),
    iso(easter + 39 * DAY_MS),
    fixed(6, 6),
    iso(midsummerEve),
    fixed(12, 24),
    fixed(12, 25),
    fixed(12, 26),
    fixed(12, 31),
  ]
}

/**
 * Working days (Monday to Friday, Swedish non-working days left out) after `fromIso` up to and
 * including the day before `toIso`: the days a customer has for installation between
 * receiving the pieces and the opening. 0 when the dates are unreadable or in the wrong order.
 */
export function workingDaysBetween(fromIso: string, toIso: string): number {
  const from = Date.parse(`${fromIso}T00:00:00Z`)
  const to = Date.parse(`${toIso}T00:00:00Z`)
  if (!Number.isFinite(from) || !Number.isFinite(to) || to <= from) return 0
  const off = new Set<string>()
  for (let y = new Date(from).getUTCFullYear(); y <= new Date(to).getUTCFullYear(); y += 1) {
    for (const d of swedishNonWorkingDays(y)) off.add(d)
  }
  let days = 0
  for (let t = from + DAY_MS; t < to; t += DAY_MS) {
    const weekday = new Date(t).getUTCDay()
    if (weekday !== 0 && weekday !== 6 && !off.has(new Date(t).toISOString().slice(0, 10))) days += 1
  }
  return days
}

/**
 * The first pause (workshop or supplier closure) that the span `fromIso`..`toIso` touches
 * (session 23), or null. Used to tell a customer whose production weeks cross the summer
 * closure that the usual lead time may not hold, before they have to ask.
 */
export function pauseWithin<T extends { from: string; to: string }>(fromIso: string, toIso: string, pauses: T[]): T | null {
  if (!Number.isFinite(Date.parse(`${fromIso}T00:00:00Z`)) || !Number.isFinite(Date.parse(`${toIso}T00:00:00Z`)) || toIso < fromIso) return null
  return pauses.find((p) => p.from <= toIso && p.to >= fromIso) ?? null
}

/**
 * The day the pieces would be ready if the drawings were approved on `fromIso`, at the usual
 * production time (session 24). A plain sum: pauses and the days a quote takes are not in it,
 * which is why the site words it as "about" and says what is left out. '' for an unreadable date.
 */
export function readyFrom(fromIso: string, leadTimeWeeks: number): string {
  const from = Date.parse(`${fromIso}T00:00:00Z`)
  if (!Number.isFinite(from)) return ''
  return new Date(from + leadTimeWeeks * 7 * DAY_MS).toISOString().slice(0, 10)
}

/**
 * Session 50 (verification 49, E1): the day the pieces have to leave the workshop to be at the door on
 * `receiveIso`, counting back `transitWorkingDays` working days (weekends and Swedish non-working days skipped).
 */
export function leaveBy(receiveIso: string, transitWorkingDays: number): string {
  let t = Date.parse(`${receiveIso}T00:00:00Z`)
  if (!Number.isFinite(t)) return ''
  let left = Math.max(0, Math.round(transitWorkingDays))
  const off = (ms: number) => {
    const d = new Date(ms)
    const iso = d.toISOString().slice(0, 10)
    return d.getUTCDay() === 0 || d.getUTCDay() === 6 || swedishNonWorkingDays(d.getUTCFullYear()).includes(iso)
  }
  while (left > 0) {
    t -= DAY_MS
    if (!off(t)) left -= 1
  }
  return new Date(t).toISOString().slice(0, 10)
}

/**
 * Session 53: the working day `days` calendar days before a date, stepping further back over a
 * weekend or a Swedish non-working day. Used to offer "a week before the opening" as the latest
 * day to receive the pieces.
 */
export function workingDayBefore(iso: string, days: number): string {
  let t = Date.parse(`${iso}T00:00:00Z`) - days * 86400000
  if (Number.isNaN(t)) return ''
  for (let i = 0; i < 10; i++) {
    const d = new Date(t)
    const day = d.toISOString().slice(0, 10)
    const wd = d.getUTCDay()
    if (wd !== 0 && wd !== 6 && !swedishNonWorkingDays(d.getUTCFullYear()).includes(day)) return day
    t -= 86400000
  }
  return new Date(t).toISOString().slice(0, 10)
}
