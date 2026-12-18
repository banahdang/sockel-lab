import { addToOrder, type OrderItem } from './cart'
import { normalise, quote } from './quote'
import type { Design } from './types'

/**
 * Set shortcuts (trial, session 10): several plinths added to the order in one
 * step. A set costs exactly the sum of its pieces: there is no set discount,
 * because nothing yet shows that a set is cheaper to make.
 */
export interface DesignSet {
  id: 'steps' | 'three'
  designs: Design[]
  priceExVat: number
}

/** Heights of the stepped set, in mm. */
export const STEP_HEIGHTS = [600, 900, 1200]

/** The sets offered for a design. Only plinths have sets for now. */
export function setsFor(design: Design): DesignSet[] {
  if (design.product !== 'podium') return []
  const steps = STEP_HEIGHTS.map((height) => normalise({ ...design, height }))
  const three = [design, design, design]
  const sum = (ds: Design[]) => ds.reduce((n, d) => n + quote(d).priceExVat, 0)
  return [
    { id: 'steps', designs: steps, priceExVat: sum(steps) },
    { id: 'three', designs: three, priceExVat: sum(three) },
  ]
}

export function addSetToOrder(items: OrderItem[], set: DesignSet): OrderItem[] {
  return set.designs.reduce((list, d) => addToOrder(list, d), items)
}

/**
 * Calculated weight of an order in kg (session 13): each piece rounded to a
 * whole kilogram first, so the total matches the per-piece figures shown to
 * the customer. From plywood density, not weighed; no packaging.
 */
export function orderWeightKg(items: OrderItem[]): number {
  return items.reduce((n, it) => n + Math.round(quote(it.design).weightKg) * it.qty, 0)
}
