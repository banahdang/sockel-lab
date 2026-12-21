/**
 * ORDER OPTIONS — what a customer can choose or leave out on the order page (session 19).
 *
 * `price` says how the choice is priced today:
 *   'included'  no change to the price shown
 *   'quote'     the choice is recorded and its price is stated in the written quote,
 *               because the value is the workshop's or YJ's to set (not invented here)
 * When a value is agreed, put it in `priceKr` and the site can show it at once.
 */
export type OptionPrice = 'included' | 'quote'

export const packingOptions = [
  { id: 'assembled', price: 'included' as OptionPrice, priceKr: null as number | null },
  // Flat-packed pieces need screw joints instead of glued ones (see `joinery` in pricing.ts).
  { id: 'flat', price: 'quote' as OptionPrice, priceKr: null as number | null },
] as const

/**
 * Edges and corners (session 21). 'eased' is the standard: the sharp edge is broken by hand
 * sanding. The other two need a router pass on every outer edge; the price is the workshop's
 * to set, so it is stated in the quote until a value is put in `priceKr`.
 */
export const edgeOptions = [
  { id: 'eased', price: 'included' as OptionPrice, priceKr: null as number | null },
  { id: 'round', price: 'quote' as OptionPrice, priceKr: null as number | null },
  { id: 'chamfer', price: 'quote' as OptionPrice, priceKr: null as number | null },
] as const

/**
 * How far the carrier brings the pieces (session 23). 'kerb' is what a pallet delivery normally
 * means: to the loading dock or the street door. Carrying in is a carrier's extra service and
 * its price is the carrier's, so it is stated in the quote until a value is put in `priceKr`.
 */
export const accessOptions = [
  { id: 'kerb', price: 'included' as OptionPrice, priceKr: null as number | null },
  { id: 'ground', price: 'quote' as OptionPrice, priceKr: null as number | null },
  { id: 'upstairs', price: 'quote' as OptionPrice, priceKr: null as number | null },
] as const

/**
 * Production speed (session 24). 'usual' is the lead time in site.ts. 'rush' records that the
 * customer wants the pieces sooner: whether the workshop takes rush work, how much sooner and
 * at what price are the workshop's to say (questionnaire item 16), so both are stated in the
 * quote until a value is put in `priceKr`.
 */
export const speedOptions = [
  { id: 'usual', price: 'included' as OptionPrice, priceKr: null as number | null },
  { id: 'rush', price: 'quote' as OptionPrice, priceKr: null as number | null },
] as const

export const invoiceOptions = ['email', 'peppol', 'portal', 'post'] as const
export const placementOptions = ['unknown', 'surface', 'points'] as const

/** A finish sample before the order. Price and postage are placeholders until YJ sets them. */
export const sampleOption = { price: 'quote' as OptionPrice, priceKr: null as number | null }

export type SpeedId = (typeof speedOptions)[number]['id']
export type AccessId = (typeof accessOptions)[number]['id']
export type EdgeId = (typeof edgeOptions)[number]['id']
export type PackingId = (typeof packingOptions)[number]['id']
export type InvoiceId = (typeof invoiceOptions)[number]
export type PlacementId = (typeof placementOptions)[number]
