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

/** What someone collecting or receiving an order needs to plan around (session 16). */
export interface HandlingSummary {
  /** Number of pieces, quantities counted. */
  pieces: number
  /** The piece with the largest footprint; ties go to the taller one. */
  largestBase: { width: number; depth: number; height: number }
  /** The tallest piece; ties go to the larger footprint. */
  tallest: { width: number; depth: number; height: number }
  /** Calculated weight of the heaviest single piece, whole kg. */
  heaviestKg: number
}

/**
 * The largest footprint, the tallest piece and the heaviest piece of an order: the three
 * figures that decide which van, which door and how many people. Null for an empty order.
 * Weights are calculated from the plywood, as everywhere else.
 */
export function handlingSummary(items: OrderItem[]): HandlingSummary | null {
  if (items.length === 0) return null
  const dims = items.map((it) => ({ width: it.design.width, depth: it.design.depth, height: it.design.height }))
  const area = (d: { width: number; depth: number }) => d.width * d.depth
  const largestBase = dims.reduce((a, b) => (area(b) > area(a) || (area(b) === area(a) && b.height > a.height) ? b : a))
  const tallest = dims.reduce((a, b) => (b.height > a.height || (b.height === a.height && area(b) > area(a)) ? b : a))
  return {
    pieces: items.reduce((n, it) => n + it.qty, 0),
    largestBase,
    tallest,
    heaviestKg: Math.max(...items.map((it) => Math.round(quote(it.design).weightKg))),
  }
}

/** One priced line of the order record (session 17). */
export interface OrderRecordLine {
  /** 1-based line number: the number a quote, a handover receipt or an invoice can refer to. */
  line: number
  qty: number
  /** Price of one piece, ex VAT, as the configurator shows it. */
  unit: number
  /** unit x qty. */
  total: number
}

/**
 * Line numbers with unit price and line total, in the order the customer sees them.
 * S-01 showed why: a price reduction on one piece and the invoice lines both need
 * "the price of piece 2", and the record only held the order total.
 */
export function orderRecordLines(items: OrderItem[]): OrderRecordLine[] {
  return items.map((it, i) => {
    const unit = quote(it.design).priceExVat
    return { line: i + 1, qty: it.qty, unit, total: unit * it.qty }
  })
}
