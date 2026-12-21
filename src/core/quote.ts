import { costs, densityKgPerM3, finishes, joinery, sheet, thicknesses } from '../config/pricing'
import { productById } from '../products'
import type { Assembly, CutPart, Design, Panel } from './types'

export interface Quote {
  assembly: Assembly
  cutList: CutPart[]
  areaM2: number
  sheetsNeeded: number
  weightKg: number
  fixings: number
  lines: { label: string; amount: number }[]
  cost: number
  priceExVat: number
  vat: number
  priceIncVat: number
}

/** The two long sides of a panel; the short one is the sheet thickness. */
function faceOf(p: Panel): [number, number] {
  const [a, b] = [...p.size].sort((x, y) => y - x)
  return [a, b]
}

export function cutListOf(panels: Panel[], thicknessMm: number): CutPart[] {
  const parts = new Map<string, CutPart>()
  for (const p of panels) {
    const [lengthMm, widthMm] = faceOf(p)
    const key = `${p.name}|${lengthMm}|${widthMm}`
    const existing = parts.get(key)
    if (existing) existing.qty += 1
    else parts.set(key, { name: p.name, lengthMm, widthMm, thicknessMm, qty: 1 })
  }
  return [...parts.values()]
}

const roundTo = (value: number, step: number) => Math.round(value / step) * step

/** Clamp a design to its product's ranges and steps. Used on every input, including URLs. */
export function normalise(design: Design): Design {
  const product = productById(design.product)
  const fit = (v: number, r: { min: number; max: number; default: number; step: number }) =>
    Number.isFinite(v) ? Math.min(r.max, Math.max(r.min, roundTo(v, r.step))) : r.default
  return {
    product: product.id,
    width: fit(design.width, product.ranges.width),
    depth: fit(design.depth, product.ranges.depth),
    height: fit(design.height, product.ranges.height),
    thickness: thicknesses.some((t) => t.mm === design.thickness) ? design.thickness : thicknesses[0].mm,
    finish: finishes.some((f) => f.id === design.finish) ? design.finish : finishes[0].id,
    joinery: joinery.some((j) => j.id === design.joinery) ? design.joinery : joinery[0].id,
  }
}

export function defaultDesign(productId: string): Design {
  const p = productById(productId)
  return normalise({
    product: p.id,
    width: p.ranges.width.default,
    depth: p.ranges.depth.default,
    height: p.ranges.height.default,
    thickness: thicknesses[0].mm,
    finish: finishes[0].id,
    joinery: joinery[0].id,
  })
}

/**
 * Single source of truth: design -> panels -> everything else.
 * Pure and UI-free so the server can rerun it to verify a submitted price.
 */
export function quote(input: Design): Quote {
  const design = normalise(input)
  const product = productById(design.product)
  const assembly = product.build(design, design.thickness)

  const thickness = thicknesses.find((t) => t.mm === design.thickness)!
  const finish = finishes.find((f) => f.id === design.finish)!
  const joint = joinery.find((j) => j.id === design.joinery)!

  const areaM2 = assembly.panels.reduce((sum, p) => {
    const [a, b] = faceOf(p)
    return sum + (a * b) / 1e6
  }, 0)
  const sheetAreaM2 = (sheet.widthMm * sheet.lengthMm) / 1e6
  const grossAreaM2 = areaM2 * (1 + costs.wasteRate)

  const fixings = assembly.joints.reduce(
    (sum, j) => sum + Math.max(joint.minPerEdge, Math.ceil(j.lengthMm / joint.spacingMm)),
    0,
  )

  const lines = [
    { label: `Plywood ${design.thickness} mm`, amount: grossAreaM2 * (thickness.sheetPrice / sheetAreaM2) },
    { label: `Cutting, ${assembly.panels.length} panels`, amount: assembly.panels.length * costs.cutPerPanel },
    { label: `${joint.label}, ${fixings} fixings`, amount: fixings * joint.pricePerFixing },
    { label: finish.label, amount: areaM2 * 2 * finish.ratePerM2 },
    { label: 'Assembly', amount: costs.assemblyBase + assembly.joints.length * costs.assemblyPerEdge },
    { label: 'Packaging', amount: costs.packaging },
  ]
  const cost = lines.reduce((sum, l) => sum + l.amount, 0)
  // The ex-VAT price is the one customers are quoted, so that is the rounded figure.
  const priceExVat = roundTo(cost / (1 - costs.margin), costs.roundTo)
  const priceIncVat = priceExVat * (1 + costs.vatRate)

  return {
    assembly,
    cutList: cutListOf(assembly.panels, design.thickness),
    areaM2,
    sheetsNeeded: Math.ceil(grossAreaM2 / sheetAreaM2),
    weightKg: areaM2 * (design.thickness / 1000) * densityKgPerM3,
    fixings,
    lines,
    cost,
    priceExVat,
    vat: priceIncVat - priceExVat,
    priceIncVat,
  }
}

/**
 * Where an object standing on a plinth ends up above the floor: its middle and its top.
 * Used by the configurator so a visitor can judge the plinth height against the object.
 */
export function objectPosition(plinthHeightMm: number, objectHeightMm: number): { centreMm: number; topMm: number } {
  return {
    centreMm: Math.round(plinthHeightMm + objectHeightMm / 2),
    topMm: Math.round(plinthHeightMm + objectHeightMm),
  }
}

/**
 * The lowest price a product can be ordered at (session 22): its smallest size in 18 mm,
 * unfinished. Shown as "from" on the first page so a visitor compares pieces without
 * opening each one. Price never falls when a size grows, so the minimum size is the minimum price.
 */
export function lowestPriceExVat(productId: string): number {
  const p = productById(productId)
  return quote({
    ...defaultDesign(p.id),
    width: p.ranges.width.min,
    depth: p.ranges.depth.min,
    height: p.ranges.height.min,
    thickness: thicknesses[0].mm,
    finish: 'raw',
  }).priceExVat
}
