/**
 * Session 67 (student walk): Swedish addresses one private person as "du", and the order page mixed
 * "du" and "ni" for a private buyer. The order texts are written for a company ("ni", "er", "era");
 * for a private buyer they pass through `duForm`, which rewrites exactly those words and nothing else.
 * Swedish verbs do not change with the person, so the sentence stays correct.
 */
const L = '(?<![\\p{L}\\d])'
const R = '(?![\\p{L}\\d])'
const re = (s: string) => new RegExp(`${L}${s}${R}`, 'gu')
/** Nouns (all "en" words) that follow the possessive "er" in the order texts: "er adress" becomes "din adress". */
const NOUNS = 'adress|beställning|kopia|e-postadress|smalaste|bokföring|referens|märkning|lastkaj|ekonomiavdelning|organisation|fakturaadress|egen|etikett|dörr'
const RULES: [RegExp, string][] = [
  [new RegExp(`${L}Er(?= (?:${NOUNS})${R})`, 'gu'), 'Din'],
  [new RegExp(`${L}er(?= (?:${NOUNS})${R})`, 'gu'), 'din'],
  [re('Era'), 'Dina'],
  [re('era'), 'dina'],
  [re('Ert'), 'Ditt'],
  [re('ert'), 'ditt'],
  [re('ni själva'), 'du själv'],
  [re('ni in möblerna själva'), 'du in möblerna själv'],
  [re('Ni'), 'Du'],
  [re('ni'), 'du'],
  // What is left of "er" is the object form: "hos er", "med er", "för er att fylla i".
  [re('er'), 'dig'],
  [re('Er'), 'Din'],
]

export function duForm(text: string): string {
  // A class or a group of friends ordering together is still several people.
  if (/Beställer ni /u.test(text)) return text
  return RULES.reduce((s, [from, to]) => s.replace(from, to), text)
}

/** The same dictionary with every text, and every text a function returns, in the "du" form. Anything that is not text passes through. */
export function duDict<T>(value: T): T {
  if (typeof value === 'string') return duForm(value) as unknown as T
  if (typeof value === 'function') return ((...args: unknown[]) => duDict((value as (...a: unknown[]) => unknown)(...args))) as unknown as T
  if (Array.isArray(value)) return value.map((v) => duDict(v)) as unknown as T
  // React elements and other special objects are left alone: only plain dictionaries are walked.
  if (value !== null && typeof value === 'object' && Object.getPrototypeOf(value) === Object.prototype && !('$$typeof' in (value as object))) {
    return new Proxy(value as object, { get: (target, key, receiver) => duDict(Reflect.get(target, key, receiver)) }) as unknown as T
  }
  return value
}
