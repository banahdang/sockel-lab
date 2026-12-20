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

export const invoiceOptions = ['email', 'peppol', 'portal', 'post'] as const
export const placementOptions = ['unknown', 'surface', 'points'] as const

/** A finish sample before the order. Price and postage are placeholders until YJ sets them. */
export const sampleOption = { price: 'quote' as OptionPrice, priceKr: null as number | null }

export type PackingId = (typeof packingOptions)[number]['id']
export type InvoiceId = (typeof invoiceOptions)[number]
export type PlacementId = (typeof placementOptions)[number]
