import { costs, sheet, thicknesses } from '../config/pricing'
import { productById } from '../products'
import type { OrderItem } from './cart'
import { quote } from './quote'

/** One row of the workshop's cutting list for a whole order. */
export interface WorkPart {
  /** Which piece the part belongs to, e.g. "Podium 400 x 400 x 1000". */
  piece: string
  name: string
  lengthMm: number
  widthMm: number
  thicknessMm: number
  qty: number
}

export interface SheetUse {
  thicknessMm: number
  /** Net area of all parts in this thickness. */
  areaM2: number
  /** Sheets if only area counted (the figure the price is built on, plus waste). */
  sheetsByArea: number
  /** Sheets after laying the parts out in rows on real sheets. */
  sheetsNested: number
  /** Share of the nested sheets that ends up in parts. */
  yield: number
  /** What the nested sheets cost to buy whole. */
  sheetCost: number
}

export interface WorkOrder {
  parts: WorkPart[]
  sheets: SheetUse[]
  pieces: number
  panels: number
  fixings: number
  weightKg: number
  /** Cost as the price calculation sees it (material by area used). */
  cost: number
  /** Cost when the nested sheets are bought whole and offcuts are thrown away. */
  costWholeSheets: number
  priceExVat: number
}

/**
 * Saw kerf and the strip trimmed off each sheet edge. Workshop-dependent:
 * these are cautious defaults, not figures from the workshop.
 */
export const nesting = { kerfMm: 4, edgeTrimMm: 10 }

/**
 * How many sheets a set of rectangles needs when cut in rows across the sheet.
 * Parts keep their length along the sheet's length, so the face grain runs the
 * same way on every part. Rows are filled first-fit, widest parts first. This is
 * a simple layout, so a careful workshop may do slightly better, never worse.
 */
export function nestSheets(parts: { lengthMm: number; widthMm: number; qty: number }[]): number {
  const usableL = sheet.lengthMm - 2 * nesting.edgeTrimMm
  const usableW = sheet.widthMm - 2 * nesting.edgeTrimMm
  const rects = parts
    .flatMap((p) => Array.from({ length: p.qty }, () => ({ l: p.lengthMm, w: p.widthMm })))
    .sort((a, b) => b.w - a.w || b.l - a.l)

  // Each sheet is a list of rows; a row has a fixed width (its first part) and a remaining length.
  const sheets: { rows: { w: number; left: number }[]; widthLeft: number }[] = []
  for (const r of rects) {
    if (r.l > usableL || r.w > usableW) throw new Error(`Part ${r.l} x ${r.w} mm does not fit on a sheet`)
    let placed = false
    for (const s of sheets) {
      const row = s.rows.find((row) => row.w >= r.w && row.left >= r.l)
      if (row) {
        row.left -= r.l + nesting.kerfMm
        placed = true
        break
      }
      if (s.widthLeft >= r.w) {
        s.rows.push({ w: r.w, left: usableL - r.l - nesting.kerfMm })
        s.widthLeft -= r.w + nesting.kerfMm
        placed = true
        break
      }
    }
    if (!placed) {
      sheets.push({
        rows: [{ w: r.w, left: usableL - r.l - nesting.kerfMm }],
        widthLeft: usableW - r.w - nesting.kerfMm,
      })
    }
  }
  return sheets.length
}

/** Everything the workshop needs for one order: parts, sheets to buy, and what that does to the cost. */
export function workOrder(items: OrderItem[]): WorkOrder {
  const parts = new Map<string, WorkPart>()
  let pieces = 0
  let panels = 0
  let fixings = 0
  let weightKg = 0
  let cost = 0
  let materialByArea = 0
  let priceExVat = 0

  for (const { design, qty } of items) {
    const q = quote(design)
    const piece = `${productById(design.product).name} ${design.width} x ${design.depth} x ${design.height}`
    pieces += qty
    panels += q.assembly.panels.length * qty
    fixings += q.fixings * qty
    weightKg += q.weightKg * qty
    cost += q.cost * qty
    materialByArea += q.lines[0].amount * qty
    priceExVat += q.priceExVat * qty
    for (const c of q.cutList) {
      const key = `${piece}|${c.name}|${c.lengthMm}|${c.widthMm}|${c.thicknessMm}`
      const existing = parts.get(key)
      if (existing) existing.qty += c.qty * qty
      else parts.set(key, { piece, ...c, qty: c.qty * qty })
    }
  }

  const sheetAreaM2 = (sheet.widthMm * sheet.lengthMm) / 1e6
  const all = [...parts.values()]
  const sheets: SheetUse[] = thicknesses
    .map((t) => {
      const mine = all.filter((p) => p.thicknessMm === t.mm)
      const areaM2 = mine.reduce((sum, p) => sum + (p.lengthMm * p.widthMm * p.qty) / 1e6, 0)
      const sheetsNested = mine.length ? nestSheets(mine) : 0
      return {
        thicknessMm: t.mm,
        areaM2,
        sheetsByArea: Math.ceil((areaM2 * (1 + costs.wasteRate)) / sheetAreaM2),
        sheetsNested,
        yield: sheetsNested ? areaM2 / (sheetsNested * sheetAreaM2) : 0,
        sheetCost: sheetsNested * t.sheetPrice,
      }
    })
    .filter((s) => s.areaM2 > 0)

  const wholeSheets = sheets.reduce((sum, s) => sum + s.sheetCost, 0)
  return {
    parts: all,
    sheets,
    pieces,
    panels,
    fixings,
    weightKg,
    cost,
    costWholeSheets: cost - materialByArea + wholeSheets,
    priceExVat,
  }
}
