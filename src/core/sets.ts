import { addToOrder, type OrderItem } from './cart'
import { normalise, quote } from './quote'
import type { Design } from './types'

/**
 * Set shortcuts (trial, session 10): several plinths added to the order in one
 * step. A set costs exactly the sum of its pieces: there is no set discount,
 * because nothing yet shows that a set is cheaper to make.
 */
export interface DesignSet {
  id: 'steps' | 'three' | 'nest' | 'riserSteps'
  designs: Design[]
  priceExVat: number
}

/** Heights of the stepped set, in mm. */
export const STEP_HEIGHTS = [600, 900, 1200]

/**
 * Free space left on every side, and above, between two nested plinths, in mm (session 21).
 * A placeholder: the workshop's tolerance and the wrapping decide the real value.
 */
export const NEST_CLEARANCE_MM = 10

/** Round down to the plinth's 10 mm step. */
const down10 = (n: number) => Math.floor(n / 10) * 10

/**
 * Three plinths that store and travel inside each other: the design given is the largest, and
 * each next one fits inside the one before with NEST_CLEARANCE_MM to spare on every side and
 * under the top. Plinths are open at the base, so the smaller one slides in from below.
 * Null when it cannot be done: a plinth with an internal rib has no free inside, and the
 * smallest one must still be a size the plinth is offered in.
 */
export function nestingDesigns(design: Design): Design[] | null {
  if (design.product !== 'podium') return null
  const out: Design[] = [design]
  for (let i = 0; i < 2; i++) {
    const outer = out[i]
    // A rib crosses the inside of the larger plinth: nothing fits in it.
    if (quote(outer).assembly.notes.some((n) => n.id === 'rib')) return null
    const shrink = 2 * outer.thickness + 2 * NEST_CLEARANCE_MM
    const next = {
      ...outer,
      width: down10(outer.width - shrink),
      depth: down10(outer.depth - shrink),
      height: down10(outer.height - outer.thickness - NEST_CLEARANCE_MM),
    }
    // normalise() clamps to the offered range; if it had to change anything, the size is not on offer.
    const n = normalise(next)
    if (n.width !== next.width || n.depth !== next.depth || n.height !== next.height) return null
    out.push(n)
  }
  return out
}

/** The smallest square footprint a nesting set of three can start from, for the hint text. */
export function nestingMinOuter(thickness: number): number {
  const shrink = 2 * thickness + 2 * NEST_CLEARANCE_MM
  // smallest inner piece is 300; each step outwards adds `shrink`, rounded up to the 10 mm step.
  const up10 = (n: number) => Math.ceil(n / 10) * 10
  return up10(up10(300 + shrink) + shrink)
}

/** Heights of the riser set, in mm (session 23): three levels on one counter or shelf. */
export const RISER_STEP_HEIGHTS = [100, 150, 200]

/** The sets offered for a design: plinths (three kinds) and display risers (three heights). */
export function setsFor(design: Design): DesignSet[] {
  if (design.product === 'riser') {
    const levels = RISER_STEP_HEIGHTS.map((height) => normalise({ ...design, height }))
    return [{ id: 'riserSteps', designs: levels, priceExVat: levels.reduce((n, d) => n + quote(d).priceExVat, 0) }]
  }
  if (design.product !== 'podium') return []
  const steps = STEP_HEIGHTS.map((height) => normalise({ ...design, height }))
  const three = [design, design, design]
  const sum = (ds: Design[]) => ds.reduce((n, d) => n + quote(d).priceExVat, 0)
  const nest = nestingDesigns(design)
  return [
    { id: 'steps', designs: steps, priceExVat: sum(steps) },
    { id: 'three', designs: three, priceExVat: sum(three) },
    ...(nest ? [{ id: 'nest' as const, designs: nest, priceExVat: sum(nest) }] : []),
  ]
}

/** The lowest height the largest of a nesting set can have (session 29): each inner plinth is one thickness plus the clearance lower. */
export function nestingMinHeight(thickness: number, smallest = 300): number {
  const up10 = (n: number) => Math.ceil(n / 10) * 10
  const step = thickness + NEST_CLEARANCE_MM
  return up10(up10(smallest + step) + step)
}

/** Session 45: `qty` sets, so quantity 2 and "Three levels" gives six risers (it used to give three). */
export function addSetToOrder(items: OrderItem[], set: DesignSet, qty = 1): OrderItem[] {
  return set.designs.reduce((list, d) => addToOrder(list, d, qty), items)
}

/**
 * Calculated weight of an order in kg (session 13). Session 43: added up first and rounded once,
 * so the customer's page, the job sheet and the workshop table of the internal view say the same
 * figure (rounding each piece first gave 176 kg on one and 178 kg on the other for the same order).
 * From plywood density, not weighed; no packaging.
 */
export function orderWeightKg(items: OrderItem[]): number {
  return Math.round(items.reduce((n, it) => n + quote(it.design).weightKg * it.qty, 0))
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
