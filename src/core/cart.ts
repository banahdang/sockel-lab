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

/** Adds a design, or raises the quantity if the same design is already listed. */
export function addToOrder(items: OrderItem[], design: Design): OrderItem[] {
  const key = designToQuery(design)
  if (items.some((i) => designToQuery(i.design) === key)) {
    return items.map((i) => (designToQuery(i.design) === key ? { ...i, qty: Math.min(99, i.qty + 1) } : i))
  }
  return [...items, { design, qty: 1 }]
}
