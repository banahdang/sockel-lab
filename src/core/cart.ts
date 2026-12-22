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
}

const KEY = 'showroom-order-v1'

export function loadOrder(): OrderItem[] {
  try {
    const raw = JSON.parse(window.localStorage.getItem(KEY) ?? '[]')
    if (!Array.isArray(raw)) return []
    return raw
      .filter((i) => i && typeof i === 'object' && i.design)
      .map((i) => ({ design: normalise(i.design), qty: Math.min(99, Math.max(1, Math.round(Number(i.qty)) || 1)) }))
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
  if (items.some((i) => designToQuery(i.design) === key)) {
    return items.map((i) => (designToQuery(i.design) === key ? { ...i, qty: Math.min(99, i.qty + n) } : i))
  }
  return [...items, { design, qty: n }]
}

/**
 * The whole order as one link (session 23), so the person who designs the pieces can hand the
 * order to the person who places it without retyping or e-mailing a list. One item is
 * `product.w.d.h.t.finish.joinery*qty`, items are joined with `~`.
 */
export function orderToLink(items: OrderItem[]): string {
  return items
    .map(({ design: d, qty }) => `${[d.product, d.width, d.depth, d.height, d.thickness, d.finish, d.joinery].join('.')}*${qty}`)
    .join('~')
}

/** Reads `items=` from a query string. Null when the link carries no order; junk items are dropped. */
export function orderFromLink(search: string): OrderItem[] | null {
  const raw = new URLSearchParams(search).get('items')
  if (!raw) return null
  const out: OrderItem[] = []
  for (const part of raw.split('~').slice(0, 40)) {
    const [spec, qty] = part.split('*')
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
    out.push({ design, qty: Math.min(99, Math.max(1, Math.round(Number(qty)) || 1)) })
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
  access: 'kerb' | 'ground' | 'upstairs'
  speed: 'usual' | 'rush'
  exactDay: boolean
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
  exactDay: false,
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
  access: ['kerb', 'ground', 'upstairs'],
  speed: ['usual', 'rush'],
  placement: ['unknown', 'surface', 'points'],
} as const
const LINK_FLAGS = ['exactDay', 'sample', 'matched'] as const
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

/** The query part of an order link: the pieces, and the choices when any differ from standard. */
export function orderLinkQuery(items: OrderItem[], c?: LinkChoices): string {
  const choices = c ? choicesToLink(c) : ''
  return `order&items=${orderToLink(items)}${choices ? `&c=${choices}` : ''}`
}

const CHOICES_KEY = 'sockel-order-choices-v1'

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

export function loadChoices(): LinkChoices {
  try {
    return choicesFromLink(`?c=${window.sessionStorage.getItem(CHOICES_KEY) ?? ''}`)
  } catch {
    return { ...defaultLinkChoices }
  }
}

export function clearChoices(): void {
  try {
    window.sessionStorage.removeItem(CHOICES_KEY)
  } catch {
    // nothing to clear
  }
}
