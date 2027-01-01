import { normalise } from './quote'
import type { Design } from './types'
import { designToQuery } from './url'

/**
 * The order being put together: a list of designs with quantities, kept in
 * this browser so it survives moving between the configurator and the order page.
 */
export interface OrderItem {
  design: Design
  qty: number
  /**
   * Session 31. The customer's own mark for this line: a position number from a furniture
   * schedule, a room, a plinth's place in the hang ("P-03", "Room 2.14"). It travels with the
   * order link, the drawings, the order sheet, the record and the job sheet, so the workshop can
   * label the piece and nobody has to e-mail a list of which piece goes where.
   */
  mark?: string
}

export const MARK_MAX = 24

/** A mark as it is stored: letters, digits, space and . , : + _ / # - only (session 32 added , : +, so "2:1" or "A+B" is not silently shortened), single spaces, at most 24 characters. */
export function cleanMark(raw: unknown): string {
  if (typeof raw !== 'string') return ''
  return raw
    .replace(/\s+/g, ' ')
    .replace(/[^\p{L}\p{N} .,:+_/#-]/gu, '')
    .replace(/ +/g, ' ')
    .trim()
    .slice(0, MARK_MAX)
    .trim()
}

const withMark = (item: OrderItem, mark: string): OrderItem => {
  const { mark: _old, ...rest } = item
  return mark ? { ...rest, mark } : rest
}

/** Sets or clears the mark of one line. The list is not changed in place. */
export function setMark(items: OrderItem[], index: number, raw: string): OrderItem[] {
  // While typing, a trailing space must survive: clean without the final trim, then cap.
  const typed = cleanMark(raw + (/\s$/.test(raw) && cleanMark(raw).length < MARK_MAX ? '.' : ''))
  const mark = /\s$/.test(raw) && typed.endsWith('.') ? typed.slice(0, -1) : typed
  return items.map((it, i) => (i === index ? withMark(it, mark) : it))
}

const KEY = 'showroom-order-v1'

export function loadOrder(): OrderItem[] {
  try {
    const raw = JSON.parse(window.localStorage.getItem(KEY) ?? '[]')
    if (!Array.isArray(raw)) return []
    return raw
      .filter((i) => i && typeof i === 'object' && i.design)
      .map((i) => withMark({ design: normalise(i.design), qty: Math.min(99, Math.max(1, Math.round(Number(i.qty)) || 1)) }, cleanMark(i.mark)))
  } catch {
    // Storage can be unavailable or hold junk; an empty order is the safe reading.
    return []
  }
}

export function saveOrder(items: OrderItem[]): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(items))
  } catch {
    // Without storage the order still works for this page view.
  }
}

/**
 * Adds a design, or raises the quantity if the same design is already listed. `qty` is how many
 * to add (session 27: the configurator asks for a quantity, so six of the same go in at once).
 */
export function addToOrder(items: OrderItem[], design: Design, qty = 1): OrderItem[] {
  const n = Math.min(99, Math.max(1, Math.round(qty) || 1))
  const key = designToQuery(design)
  // A marked line is one particular piece in the customer's plan: more of the same design go on an unmarked line.
  // Only the first such line grows: two unmarked lines of one design can exist once a mark was cleared.
  const at = items.findIndex((i) => !i.mark && designToQuery(i.design) === key)
  if (at >= 0) {
    return items.map((i, index) => (index === at ? { ...i, qty: Math.min(99, i.qty + n) } : i))
  }
  return [...items, { design, qty: n }]
}

/**
 * Session 39: a line opened from the order ("Change in 3D") is changed in place. Until now the
 * configurator could only add, so correcting a size left the old line next to the new one and
 * the order went out with both unless the customer noticed. The line keeps its mark and position.
 * Returns the list unchanged when the line does not exist.
 */
export function replaceLine(items: OrderItem[], index: number, design: Design, qty: number): OrderItem[] {
  if (!Number.isInteger(index) || index < 0 || index >= items.length) return items
  const n = Math.min(99, Math.max(1, Math.round(qty) || 1))
  return items.map((it, i) => (i === index ? withMark({ design, qty: n }, it.mark ?? '') : it))
}

/** An order link reads at most this many lines (`orderFromLink`), so the order page does not let a split pass it. */
export const LINK_MAX_LINES = 40

/** Whether line `index` can be split into single pieces without the order passing what a link carries. */
export function canSplitLine(items: OrderItem[], index: number): boolean {
  const it = items[index]
  return !!it && it.qty > 1 && items.length + it.qty - 1 <= LINK_MAX_LINES
}

/**
 * Session 36: one line of N becomes N lines of one, so each piece can carry its own mark (a
 * designer's furniture schedule numbers three podiums M-01, M-02, M-03). An existing mark stays
 * on the first piece only. Returns the list unchanged when the split would pass the link limit.
 */
export function splitLine(items: OrderItem[], index: number): OrderItem[] {
  if (!canSplitLine(items, index)) return items
  const it = items[index]
  const singles: OrderItem[] = Array.from({ length: it.qty }, (_, n) => (n === 0 ? { ...it, qty: 1 } : { design: it.design, qty: 1 }))
  return [...items.slice(0, index), ...singles, ...items.slice(index + 1)]
}

/**
 * Session 63 (critique 61 no. 8, critique 63 no. 6): the same piece in another height as a new line
 * right below, one piece, without a trip through the 3D view. The height is fitted to the product's
 * range and step. Returns the list unchanged when the line does not exist or the height is the same.
 */
export function addHeightVariant(items: OrderItem[], index: number, heightMm: number): OrderItem[] {
  const it = items[index]
  if (!it || !Number.isFinite(heightMm)) return items
  const design = normalise({ ...it.design, height: heightMm })
  if (design.height === it.design.height) return items
  return [...items.slice(0, index + 1), { design, qty: 1 }, ...items.slice(index + 1)]
}

/**
 * The whole order as one link (session 23), so the person who designs the pieces can hand the
 * order to the person who places it without retyping or e-mailing a list. One item is
 * `product.w.d.h.t.finish.joinery*qty`, items are joined with `~`. A line's mark (session 31)
 * follows as a third `*` part, percent-encoded: `podium.400.400.900.18.oil.domino*1*P-03`.
 */
export function orderToLink(items: OrderItem[]): string {
  return items
    .map(({ design: d, qty, mark }) => `${[d.product, d.width, d.depth, d.height, d.thickness, d.finish, d.joinery].join('.')}*${qty}${mark ? `*${encodeURIComponent(mark)}` : ''}`)
    .join('~')
}

/** Reads `items=` from a query string. Null when the link carries no order; junk items are dropped. */
export function orderFromLink(search: string): OrderItem[] | null {
  const raw = new URLSearchParams(search).get('items')
  if (!raw) return null
  const out: OrderItem[] = []
  for (const part of raw.split('~').slice(0, LINK_MAX_LINES)) {
    const [spec, qty, mark] = part.split('*')
    const f = spec.split('.')
    if (f.length !== 7 || f.slice(1, 5).some((n) => !Number.isFinite(Number(n)))) continue
    const design = normalise({
      product: f[0],
      width: Number(f[1]),
      depth: Number(f[2]),
      height: Number(f[3]),
      thickness: Number(f[4]) as Design['thickness'],
      finish: f[5] as Design['finish'],
      joinery: f[6] as Design['joinery'],
    })
    // normalise() falls back to the first product for an unknown id: keep only what was asked for.
    if (design.product !== f[0]) continue
    out.push(withMark({ design, qty: Math.min(99, Math.max(1, Math.round(Number(qty)) || 1)) }, cleanMark(mark)))
  }
  return out.length > 0 ? out : null
}

/**
 * The choices that travel with an order link (session 28). The person who plans the pieces (an
 * exhibition technician, a designer) also knows how they should arrive: collected or delivered,
 * flat-packed, how far carried in, the opening date. Until now the link carried only pieces and
 * quantities, so the person placing the order had to be briefed by e-mail on the rest. Contact
 * details, the address and free-text notes are never in the link.
 */
export interface LinkChoices {
  handover: 'deliver' | 'collect'
  packing: 'assembled' | 'flat'
  edges: 'eased' | 'round' | 'chamfer'
  access: 'kerb' | 'dock' | 'ground' | 'upstairs'
  speed: 'usual' | 'rush'
  /** Session 33. */
  cable: 'none' | 'base' | 'top' | 'hole'
  feet: boolean
  exactDay: boolean
  /** Session 45: the quote should state the total for collection as well as for delivery. */
  bothTotals: boolean
  sample: boolean
  matched: boolean
  placement: 'unknown' | 'surface' | 'points'
  /** YYYY-MM-DD or ''. */
  deadline: string
  receiveBy: string
}

export const defaultLinkChoices: LinkChoices = {
  handover: 'deliver',
  packing: 'assembled',
  edges: 'eased',
  access: 'kerb',
  speed: 'usual',
  cable: 'none',
  feet: false,
  exactDay: false,
  bothTotals: false,
  sample: false,
  matched: false,
  placement: 'unknown',
  deadline: '',
  receiveBy: '',
}

const LINK_ENUMS = {
  handover: ['deliver', 'collect'],
  packing: ['assembled', 'flat'],
  edges: ['eased', 'round', 'chamfer'],
  access: ['kerb', 'dock', 'ground', 'upstairs'],
  speed: ['usual', 'rush'],
  cable: ['none', 'base', 'top', 'hole'],
  placement: ['unknown', 'surface', 'points'],
} as const
const LINK_FLAGS = ['exactDay', 'sample', 'matched', 'feet', 'bothTotals'] as const
const LINK_DATES = ['deadline', 'receiveBy'] as const
const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/

/**
 * Only what differs from the standard choices, as `key.value` pairs joined with `~`
 * (e.g. `handover.collect~packing.flat~deadline.2027-03-12`). Empty when everything is standard,
 * and then the link needs no `c=` at all.
 */
export function choicesToLink(c: LinkChoices): string {
  const out: string[] = []
  for (const k of Object.keys(LINK_ENUMS) as (keyof typeof LINK_ENUMS)[]) if (c[k] !== defaultLinkChoices[k]) out.push(`${k}.${c[k]}`)
  for (const k of LINK_FLAGS) if (c[k]) out.push(`${k}.1`)
  for (const k of LINK_DATES) if (ISO_DAY.test(c[k])) out.push(`${k}.${c[k]}`)
  return out.join('~')
}

/** Reads `c=` from a query string. Unknown keys and values are ignored: the standard choice stands. */
export function choicesFromLink(search: string): LinkChoices {
  const c: LinkChoices = { ...defaultLinkChoices }
  const raw = new URLSearchParams(search).get('c')
  if (!raw) return c
  for (const part of raw.split('~').slice(0, 20)) {
    const dot = part.indexOf('.')
    if (dot < 1) continue
    const key = part.slice(0, dot)
    const value = part.slice(dot + 1)
    if (key in LINK_ENUMS) {
      const k = key as keyof typeof LINK_ENUMS
      if ((LINK_ENUMS[k] as readonly string[]).includes(value)) (c[k] as string) = value
    } else if ((LINK_FLAGS as readonly string[]).includes(key)) {
      c[key as (typeof LINK_FLAGS)[number]] = value === '1'
    } else if ((LINK_DATES as readonly string[]).includes(key) && ISO_DAY.test(value) && !Number.isNaN(Date.parse(value))) {
      c[key as (typeof LINK_DATES)[number]] = value
    }
  }
  return c
}

/**
 * What a designer knows and the buyer does not (session 41): the project the order is for, the heaviest
 * object in kg, and which pieces get a cable opening. None of it is a contact detail, so it may travel
 * in the order link as `pn`, `kg` and `cp`.
 */
export interface LinkNote {
  project: string
  heaviest: string
  cablePieces: string
  /** Session 61 (critique 61, no. 6): the day the quote is wanted (ISO) and whether the pieces travel again ('packaging' | 'flat'). Neither is a contact detail. */
  quoteBy?: string
  travel?: string
}
export const PROJECT_MAX = 60
export const cleanProject = (s: string | null | undefined) => (s ?? '').replace(/[<>\r\n\t]/g, ' ').replace(/\s+/g, ' ').trimStart().slice(0, PROJECT_MAX).replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g, '')
/** A calendar day that exists: 2027-02-31 is not one (Date.parse would roll it over to March). Verification 61. */
export const realDay = (iso: string | null | undefined): iso is string => !!iso && ISO_DAY.test(iso) && !Number.isNaN(Date.parse(`${iso}T00:00:00Z`)) && new Date(`${iso}T00:00:00Z`).toISOString().slice(0, 10) === iso
export function noteToLink(n: LinkNote): string {
  const q = new URLSearchParams()
  if (cleanProject(n.project).trim() !== '') q.set('pn', cleanProject(n.project).trim())
  if (/^\d{1,4}$/.test(n.heaviest)) q.set('kg', n.heaviest)
  if (cleanProject(n.cablePieces).trim() !== '') q.set('cp', n.cablePieces.replace(/[<>\r\n\t]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80))
  if (realDay(n.quoteBy)) q.set('qb', n.quoteBy)
  if (n.travel === 'packaging' || n.travel === 'flat') q.set('tr', n.travel)
  const out = q.toString()
  return out ? `&${out}` : ''
}
export function noteFromLink(search: string): LinkNote {
  const q = new URLSearchParams(search)
  const kg = q.get('kg') ?? ''
  return {
    project: cleanProject(q.get('pn')).trim(),
    heaviest: /^\d{1,4}$/.test(kg) ? kg : '',
    cablePieces: (q.get('cp') ?? '').replace(/[<>\r\n\t]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80),
    quoteBy: realDay(q.get('qb')) ? (q.get('qb') as string) : '',
    travel: ['packaging', 'flat'].includes(q.get('tr') ?? '') ? (q.get('tr') as string) : '',
  }
}
const PROJECT_KEY = 'sockel-project-v1'
export function loadProject(): string {
  try {
    return cleanProject(window.sessionStorage.getItem(PROJECT_KEY))
  } catch {
    return ''
  }
}
export function saveProject(name: string): void {
  try {
    if (name.trim() === '') window.sessionStorage.removeItem(PROJECT_KEY)
    else window.sessionStorage.setItem(PROJECT_KEY, cleanProject(name))
  } catch {
    // Without storage the name still holds for this page view.
  }
}

/** The query part of an order link: the pieces, and the choices when any differ from standard. */
export function orderLinkQuery(items: OrderItem[], c?: LinkChoices): string {
  const choices = c ? choicesToLink(c) : ''
  return `order&items=${orderToLink(items)}${choices ? `&c=${choices}` : ''}`
}

const DRAFT_KEY = 'sockel-order-draft-v1'

/**
 * Free-text answers that are not contact details (session 38): notes, the heaviest object and where it
 * stands, and the way in for the carrier. Kept for the tab, because opening a piece in 3D and coming
 * back emptied them without a word, and none of them is a required field that would stop the form.
 * Name, e-mail, phone and address are still not kept (session 36).
 */
export interface OrderDraft {
  notes: string
  heaviest: string
  heaviestOn: string
  accessDetails: string
  /** Session 49: narrowest door or lift in mm, as typed. '' when not given. */
  narrowest: string
  /** Session 50 (critique 50, no. 4): which days and times the customer can collect, as typed. */
  collectionTimes: string
  /** Session 46: '' (ask in the quote), 'stronger' or 'leaveOut'. */
  ifUnsuitable: string
  /** Session 53 (critique 53, no. 3): what the benches are for: '' (not decided), 'seat' or 'objects'. */
  benchUse: string
  /** Session 54 (critique 53, no. 4): the day the customer would like the quote by, as an ISO date, or ''. A wish, not a promise. */
  quoteBy: string
  /** Session 54 (critique 54, no. 8): '' (no), 'packaging' or 'flat': the pieces will travel again. */
  travel: string
}
export const emptyOrderDraft = (): OrderDraft => ({ notes: '', heaviest: '', heaviestOn: '', accessDetails: '', ifUnsuitable: '', narrowest: '', collectionTimes: '', benchUse: '', quoteBy: '', travel: '' })
export function parseOrderDraft(raw: string | null): OrderDraft {
  const out = emptyOrderDraft()
  if (!raw) return out
  try {
    const v = JSON.parse(raw) as Partial<OrderDraft> | null
    if (!v || typeof v !== 'object') return out
    for (const k of Object.keys(out) as (keyof OrderDraft)[]) if (typeof v[k] === 'string') out[k] = (v[k] as string).slice(0, k === 'notes' ? 4000 : 300)
    if (!/^\d{0,4}$/.test(out.heaviest)) out.heaviest = ''
    // Session 51 (verification 50, F7): what was typed is kept as typed (" 800 ", "80 cm", "1 200"); only markup and length are cut. The form says what it makes of it.
    out.narrowest = out.narrowest.replace(/[<>\r\n\t]/g, '').slice(0, 24)
    if (!['', 'stronger', 'leaveOut'].includes(out.ifUnsuitable)) out.ifUnsuitable = ''
    if (!['', 'seat', 'objects'].includes(out.benchUse)) out.benchUse = ''
    if (!['', 'packaging', 'flat'].includes(out.travel)) out.travel = ''
    if (!/^\d{4}-\d{2}-\d{2}$/.test(out.quoteBy) || Number.isNaN(Date.parse(`${out.quoteBy}T00:00:00Z`))) out.quoteBy = ''
  } catch {
    return emptyOrderDraft()
  }
  return out
}
export function saveOrderDraft(d: OrderDraft): void {
  try {
    if (Object.values(d).every((v) => v.trim() === '')) window.sessionStorage.removeItem(DRAFT_KEY)
    else window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify(d))
  } catch {
    // Without storage the text still holds for this page view.
  }
}
export function loadOrderDraft(): OrderDraft {
  try {
    return parseOrderDraft(window.sessionStorage.getItem(DRAFT_KEY))
  } catch {
    return emptyOrderDraft()
  }
}

const CHOICES_KEY = 'sockel-order-choices-v1'
const HOURS_KEY = 'sockel-order-hours-v1'

/**
 * The receiving hours are kept for this browser tab too (session 31, left open by the session 30
 * verification): they were lost on a reload. Like the address they are never put in an order link.
 */
export function saveReceivingHours(text: string): void {
  try {
    if (text.trim() === '') window.sessionStorage.removeItem(HOURS_KEY)
    else window.sessionStorage.setItem(HOURS_KEY, text.slice(0, 120))
  } catch {
    // Without storage the text still holds for this page view.
  }
}

export function loadReceivingHours(): string {
  try {
    return (window.sessionStorage.getItem(HOURS_KEY) ?? '').slice(0, 120)
  } catch {
    return ''
  }
}

/**
 * The choices are kept for this browser tab (session 28, found in verification): a link's `c=`
 * is dropped from the address after loading, so without this a reload, or going to the 3D view
 * and back, would silently reset collection, packing and dates to the standard ones.
 */
export function saveChoices(c: LinkChoices): void {
  try {
    window.sessionStorage.setItem(CHOICES_KEY, choicesToLink(c))
  } catch {
    // Without storage the choices still hold for this page view.
  }
}

/**
 * Session 67 (student walk, critique 67 no. 5): the Students tab says "collect near Malmö and there is no freight line",
 * but the order then opened on delivery with an address box. A link with `hand=collect` (the Students buttons) starts the
 * tab's order on collection. It never overrides choices this tab already holds, and one press on "Delivery" changes it.
 */
export function rememberCollectFromLink(search: string = typeof window === 'undefined' ? '' : window.location.search): boolean {
  if (new URLSearchParams(search).get('hand') !== 'collect') return false
  try {
    // null = this tab has not opened the order page yet (the order page stores its choices, even the standard ones, as soon as it opens).
    if (window.sessionStorage.getItem(CHOICES_KEY) !== null) return false
    saveChoices({ ...defaultLinkChoices, handover: 'collect' })
    return true
  } catch {
    return false
  }
}

// Read when this module loads, before the order page reads the tab's choices.
if (typeof window !== 'undefined') rememberCollectFromLink()

export function loadChoices(): LinkChoices {
  try {
    return choicesFromLink(`?c=${window.sessionStorage.getItem(CHOICES_KEY) ?? ''}`)
  } catch {
    return { ...defaultLinkChoices }
  }
}

export function clearChoices(): void {
  try {
    window.sessionStorage.removeItem(DRAFT_KEY)
    window.sessionStorage.removeItem(HOURS_KEY)
    window.sessionStorage.removeItem(CHOICES_KEY)
    window.sessionStorage.removeItem(INVOICE_KEY)
  } catch {
    // nothing to clear
  }
}

/** Session 33 verification: which pieces get the cable opening is kept for this tab like the receiving hours, so a reload does not widen it to every piece. */
const CABLE_PIECES_KEY = 'sockel.cablePieces'
export function saveCablePieces(text: string): void {
  try {
    sessionStorage.setItem(CABLE_PIECES_KEY, text.slice(0, 80))
  } catch {
    /* storage unavailable: the field simply does not survive a reload */
  }
}
export function loadCablePieces(): string {
  try {
    return (sessionStorage.getItem(CABLE_PIECES_KEY) ?? '').slice(0, 80)
  } catch {
    return ''
  }
}

/**
 * Session 35 (found by the session 34 verification): the invoice method, what was typed for each
 * method and the organisation's name, number and reference are kept for this tab. Before, a
 * reload fell back to "PDF by email", and switching method or looking at "Private" wiped the
 * typed address. Kept in the tab only, never in an order link, and removed once the request is sent.
 */
const INVOICE_KEY = 'sockel-order-invoice-v1'
export const invoiceMethods = ['email', 'peppol', 'portal', 'post'] as const
export type InvoiceMethod = (typeof invoiceMethods)[number]
export interface InvoiceDraft {
  method: InvoiceMethod
  to: Record<InvoiceMethod, string>
  organisation: string
  orgNumber: string
  reference: string
  /** Session 42: "send the invoice to the contact e-mail", kept with the draft so a reload does not untick it. */
  same: boolean
  /** Session 53: the customer chose the method by hand; a public body's number then no longer switches it. */
  picked: boolean
  /** Session 53: the page switched to Peppol because the organisation number is a public body's. Shown with a way back. */
  auto: boolean
}
export const emptyInvoiceDraft = (): InvoiceDraft => ({ method: 'email', to: { email: '', peppol: '', portal: '', post: '' }, organisation: '', orgNumber: '', reference: '', same: true, picked: false, auto: false })

/** Reads a stored draft; anything missing or of the wrong type falls back to the empty value. */
export function parseInvoiceDraft(raw: string | null): InvoiceDraft {
  const out = emptyInvoiceDraft()
  if (!raw) return out
  try {
    const v = JSON.parse(raw) as Partial<InvoiceDraft> | null
    if (!v || typeof v !== 'object') return out
    if (invoiceMethods.includes(v.method as InvoiceMethod)) out.method = v.method as InvoiceMethod
    const text = (x: unknown, max: number) => (typeof x === 'string' ? x.slice(0, max) : '')
    for (const m of invoiceMethods) out.to[m] = text(v.to?.[m], 300)
    out.organisation = text(v.organisation, 200)
    out.orgNumber = text(v.orgNumber, 40)
    // Session 44: "same address" is the default; a draft that says otherwise, or an older one with an invoice address typed, keeps its own.
    out.same = typeof v.same === 'boolean' ? v.same : out.to.email.trim() === ''
    out.reference = text(v.reference, 120)
    out.picked = v.picked === true
    out.auto = v.auto === true && out.method === 'peppol'
  } catch {
    // unreadable: start empty
  }
  return out
}
export function saveInvoiceDraft(d: InvoiceDraft): void {
  try {
    window.sessionStorage.setItem(INVOICE_KEY, JSON.stringify(d))
  } catch {
    // Without storage the draft still holds for this page view.
  }
}
export function loadInvoiceDraft(): InvoiceDraft {
  try {
    return parseInvoiceDraft(window.sessionStorage.getItem(INVOICE_KEY))
  } catch {
    return emptyInvoiceDraft()
  }
}

/** True when a required text is only spaces: the browser's own "required" check lets that through. */
export const blankOnly = (value: string): boolean => value !== '' && value.trim() === ''

/**
 * Session 42: name, e-mail, phone and delivery address are kept for the tab, so a trip to the 3D view
 * to change a size does not empty them. Cleared when the request is sent.
 */
export interface ContactDraft {
  name: string
  email: string
  phone: string
  address: string
  /** Session 43: the second address for the quote was the one field a reload emptied. */
  copyTo: string
  /** Session 50 (verification 49, E3): the invoice address and its tick were the fields a reload emptied. */
  invoiceAddress: string
  invoiceAddressDiffers: boolean
}
export const emptyContactDraft = (): ContactDraft => ({ name: '', email: '', phone: '', address: '', copyTo: '', invoiceAddress: '', invoiceAddressDiffers: false })
export function parseContactDraft(raw: string | null): ContactDraft {
  const out = emptyContactDraft()
  if (!raw) return out
  try {
    const v = JSON.parse(raw) as Partial<ContactDraft> | null
    if (!v || typeof v !== 'object') return out
    const text = (x: unknown, max: number) => (typeof x === 'string' ? x.slice(0, max) : '')
    out.name = text(v.name, 200)
    out.email = text(v.email, 200)
    out.phone = text(v.phone, 60)
    out.address = text(v.address, 400)
    out.copyTo = text(v.copyTo, 200)
    out.invoiceAddress = text(v.invoiceAddress, 400)
    out.invoiceAddressDiffers = v.invoiceAddressDiffers === true
  } catch {
    // An unreadable draft is an empty one.
  }
  return out
}
const CONTACT_KEY = 'sockel-contact-v1'
export function loadContactDraft(): ContactDraft {
  try {
    return parseContactDraft(window.sessionStorage.getItem(CONTACT_KEY))
  } catch {
    return emptyContactDraft()
  }
}
export function saveContactDraft(d: ContactDraft): void {
  try {
    if (d.name === '' && d.email === '' && d.phone === '' && d.address === '' && d.copyTo === '' && d.invoiceAddress === '' && !d.invoiceAddressDiffers) window.sessionStorage.removeItem(CONTACT_KEY)
    else window.sessionStorage.setItem(CONTACT_KEY, JSON.stringify(d))
  } catch {
    // Without storage the fields still hold for this page view.
  }
}

/**
 * Session 42: the last sent request is kept for the tab, so a reload of the "sent" page shows the
 * reference again instead of an empty order. Only a value with a reference of our own shape and at
 * least one line is taken back.
 */
export function parseSentReceipt<T extends { ref: string; items: unknown[] }>(raw: string | null): T | null {
  if (!raw) return null
  try {
    const v = JSON.parse(raw) as T | null
    if (!v || typeof v !== 'object') return null
    if (typeof v.ref !== 'string' || !/^SK-\d{8}-[A-Z0-9]{4}$/.test(v.ref)) return null
    if (!Array.isArray(v.items) || v.items.length === 0) return null
    return v
  } catch {
    return null
  }
}
/**
 * Session 45: the reference of the request last sent from this tab. A piece forgotten in that
 * request used to become a second order with nothing tying it to the first, so the two were
 * quoted apart with two freight lines unless the customer wrote to say so.
 */
const LAST_REF_KEY = 'sockel-last-ref-v1'
export const isOrderRef = (s: unknown): s is string => typeof s === 'string' && /^SK-\d{8}-[A-Z0-9]{4}$/.test(s)
export function loadLastRef(): string {
  try {
    const v = window.sessionStorage.getItem(LAST_REF_KEY)
    return isOrderRef(v) ? v : ''
  } catch {
    return ''
  }
}
export function saveLastRef(ref: string | null): void {
  try {
    if (ref === null) window.sessionStorage.removeItem(LAST_REF_KEY)
    else if (isOrderRef(ref)) window.sessionStorage.setItem(LAST_REF_KEY, ref)
  } catch {
    /* no storage: the line is simply not offered */
  }
}

/** Session 50 (critique 50, no. 1): the reference of a sent request that the open one replaces. Kept for the tab. */
const REPLACES_KEY = 'sockel-replaces-v1'
export function loadReplaces(): string {
  try {
    const v = window.sessionStorage.getItem(REPLACES_KEY)
    return isOrderRef(v) ? v : ''
  } catch {
    return ''
  }
}
export function saveReplaces(ref: string | null): void {
  try {
    if (ref === null) window.sessionStorage.removeItem(REPLACES_KEY)
    else if (isOrderRef(ref)) window.sessionStorage.setItem(REPLACES_KEY, ref)
  } catch {
    /* no storage: the request is then sent as a new one */
  }
}

const SENT_KEY = 'sockel-sent-v1'
export function loadSentReceipt<T extends { ref: string; items: unknown[] }>(): T | null {
  try {
    return parseSentReceipt<T>(window.sessionStorage.getItem(SENT_KEY))
  } catch {
    return null
  }
}
export function saveSentReceipt(v: unknown | null): void {
  try {
    if (v === null) window.sessionStorage.removeItem(SENT_KEY)
    else window.sessionStorage.setItem(SENT_KEY, JSON.stringify(v))
  } catch {
    // Without storage the page still shows the receipt until it is left.
  }
}

/**
 * Session 42: an order opened from a link used to replace, without a word, what this browser had in
 * its own order. The pieces that were there are set aside and can be added back.
 */
export function setAsideOrder(own: OrderItem[], linked: OrderItem[] | null, already: OrderItem[] = []): OrderItem[] {
  if (!linked) return []
  // Session 43 (session 42 verification, D3 to D5): lines the link itself carries are not set aside
  // (adding them back would double them), and what was set aside earlier is kept, not overwritten,
  // when the same link or another one is opened before the customer has chosen.
  const key = (it: OrderItem) => JSON.stringify([it.design, it.qty, it.mark ?? ''])
  const inLink = new Set(linked.map(key))
  const out = [...already]
  const have = new Set(already.map(key))
  for (const it of own) {
    if (inLink.has(key(it)) || have.has(key(it))) continue
    have.add(key(it))
    out.push(it)
  }
  return out
}
const ASIDE_KEY = 'sockel-aside-v1'
export function loadAside(): OrderItem[] {
  try {
    const v = JSON.parse(window.sessionStorage.getItem(ASIDE_KEY) ?? '[]') as unknown
    return Array.isArray(v) ? (v as OrderItem[]).filter((it) => it && typeof it === 'object' && typeof it.qty === 'number' && !!it.design) : []
  } catch {
    return []
  }
}
export function saveAside(list: OrderItem[]): void {
  try {
    if (list.length === 0) window.sessionStorage.removeItem(ASIDE_KEY)
    else window.sessionStorage.setItem(ASIDE_KEY, JSON.stringify(list))
  } catch {
    // Without storage the pieces can be added back until the page is left.
  }
}

/** Session 48: whether the "belongs with <ref>" tick was taken off in this tab (kept per reference). */
const BELONGS_OFF_KEY = 'sockel-belongs-off-v1'
export function loadBelongs(ref: string): boolean {
  try {
    return ref === '' || window.sessionStorage.getItem(BELONGS_OFF_KEY) !== ref
  } catch {
    return true
  }
}
export function saveBelongs(ref: string, on: boolean): void {
  try {
    if (on) window.sessionStorage.removeItem(BELONGS_OFF_KEY)
    else if (ref !== '') window.sessionStorage.setItem(BELONGS_OFF_KEY, ref)
  } catch {
    /* no storage: the tick starts on */
  }
}
