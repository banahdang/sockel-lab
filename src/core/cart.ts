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
