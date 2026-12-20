/**
 * PRICE & MATERIAL TABLE — the one file to edit when numbers change.
 *
 * Material: birch plywood BB/BB only, from the WBP Trading AB stock price list
 * of September 2026 (Björkplywood BB/BB, 2500 x 1250, "delad pkt" price per m2,
 * ex VAT, ex freight, collected in Malmö): 18 mm 362, 21 mm 419, 24 mm 472 kr/m2.
 *
 * Work (cutting, fixings, finish, assembly, packaging): NOT from a quote.
 * These rates were solved backwards so that the reference bench
 * (1200 x 350 x 450, 18 mm, clear oil) sells for 3 500 kr ex VAT at a 35 % margin.
 * That leaves about 1 900 kr of work per reference bench; the workshop's real
 * charge has to fit inside it. See docs/PRICING.md.
 *
 * Units: millimetres, SEK (ex VAT unless stated), kg.
 */

export const currency = { code: 'SEK', locale: 'sv-SE' } as const

/** Raw sheet the workshop cuts from. */
export const sheet = {
  widthMm: 1250,
  lengthMm: 2500,
}

/** Thicknesses on offer and what one full sheet costs (WBP kr/m2 x 3.125 m2). */
export const thicknesses = [
  { mm: 18, sheetPrice: 1131 },
  { mm: 21, sheetPrice: 1309 },
  { mm: 24, sheetPrice: 1475 },
] as const

/**
 * Surface finishes. `ratePerM2` is charged on both faces of every panel.
 * `color` tints the wood-grain texture; `grain` picks how strong the figure is
 * (birch is quiet). Birch BB/BB is the only sheet used, so every finish is birch.
 */
export const finishes = [
  { id: 'birch', label: 'Birch, clear oil', color: '#f3e6cc', grain: 'fine', ratePerM2: 125 },
  { id: 'white', label: 'Birch, white stain', color: '#fbf8f1', grain: 'fine', ratePerM2: 170 },
  { id: 'grey', label: 'Birch, grey stain', color: '#a9a8a4', grain: 'fine', ratePerM2: 170 },
  { id: 'black', label: 'Birch, black stain', color: '#34322f', grain: 'fine', ratePerM2: 170 },
  // Session 20: sanded, no finish applied. The customer oils or paints it. No finish charge:
  // sanding is assumed to be part of the workshop's cutting and assembly (to confirm).
  { id: 'raw', label: 'Birch, unfinished (sanded)', color: '#f7eeda', grain: 'fine', ratePerM2: 0 },
] as const

/**
 * Joinery. Not a customer choice: it is decided when the workshop order and
 * drawings are made. The first entry is what prices are calculated with.
 * Both are butt joints with no fixings visible from outside.
 */
export const joinery = [
  { id: 'domino', label: 'Festool Domino', spacingMm: 200, minPerEdge: 2, pricePerFixing: 23 },
  { id: 'screw', label: 'Concealed screws', spacingMm: 250, minPerEdge: 2, pricePerFixing: 10 },
] as const

export const costs = {
  /** Share of sheet lost to offcuts and saw kerf, added on top of net panel area. */
  wasteRate: 0.15,
  /** Workshop charge per panel cut to size. */
  cutPerPanel: 125,
  /** Assembly: fixed setup plus a charge per joined edge. */
  assemblyBase: 315,
  assemblyPerEdge: 62,
  /** Flat packaging charge per item. */
  packaging: 240,
  /** Gross margin as a share of the ex-VAT selling price. */
  margin: 0.35,
  /** Swedish VAT. */
  vatRate: 0.25,
  /** Selling prices are rounded to the nearest multiple of this. */
  roundTo: 50,
}

/** Used for the weight estimate only. */
export const densityKgPerM3 = 680

export type ThicknessMm = (typeof thicknesses)[number]['mm']
export type FinishId = (typeof finishes)[number]['id']
export type JoineryId = (typeof joinery)[number]['id']
