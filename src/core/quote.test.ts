import { addSetToOrder, handlingSummary, NEST_CLEARANCE_MM, nestingDesigns, nestingMinHeight, nestingMinOuter, orderRecordLines, orderWeightKg, setsFor } from './sets'
import { describe, expect, it } from 'vitest'
import { productById, products } from '../products'
import { defaultDesign, lowestPriceExVat, normalise, objectPosition, quote } from './quote'
import { approveBy, neededBy, swedishNonWorkingDays, workingDaysBetween } from './schedule'
import { nesting, nestSheets, nestSheetsByPiece, workOrder } from './workorder'
import { designFromQuery, designToQuery } from './url'
import type { Panel } from './types'
import { blankOnly, emptyInvoiceDraft, parseInvoiceDraft } from './cart'
import { answerFromLink, answerLinkQuery, answerSummaryFromLink, pieceKinds, quoteDayWarnings, applyQuoteReply, parseQuoteNumber, quoteReplyJson, readQuoteReply, quoteReplyText, approvalSoonLimit, cleanPieces, dueDate, markPaid, reminderText, todayInSweden, recordOverview, pricedReasons, currentQuoteNumber, invoiceDraftHtml, markInvoiced, markStage, jobSheetFromRecord, markApproved, nextQuoteRevision, recordItems, cutListCsv, emptyQuoteAnswers, handoverReceiptHtml, markQuoted, quoteDraftHtml, quoteHtml, quoteMissing, quoteTotalExVat, quoteCollectTotalExVat, quoteNumber, readOrderRecord, recordProgress, sampleRef, sampleRequestText, orderRecordJson, orderSheetHtml, specSheetHtml, invoiceRowsTsv, manualReasons, requestCopyText, workInstruction, workshopCeilings, type OrderChoices } from './documents'
import { dhlZones, freightPlaceholders, zoneForAddress } from '../config/freight'
import { speedOptions } from '../config/options'
import { designObj, dimensionDrawingDxf, dimensionDrawingSvg, orderDrawingDxf, orderDrawingSvg } from './drawing'
import { canSplitLine, splitLine, LINK_MAX_LINES, cleanMark, setMark, addToOrder, choicesFromLink, choicesToLink, defaultLinkChoices, orderFromLink, orderLinkQuery, orderToLink } from './cart'
import { pauseWithin, readyFrom } from './schedule'
import { brand, sellerLine } from '../config/site'

const overlapVolume = (a: Panel, b: Panel) =>
  [0, 1, 2].reduce((v, i) => {
    const lo = Math.max(a.center[i] - a.size[i] / 2, b.center[i] - b.size[i] / 2)
    const hi = Math.min(a.center[i] + a.size[i] / 2, b.center[i] + b.size[i] / 2)
    return v * Math.max(0, hi - lo)
  }, 1)

describe('podium', () => {
  it('builds the five panels of a 500 x 500 x 900 box in 18 mm', () => {
    const q = quote(defaultDesign('podium'))
    expect(q.assembly.panels).toHaveLength(5)
    // top 0.25 + front/back 2 x (0.5 x 0.882) + sides 2 x (0.464 x 0.882)
    expect(q.areaM2).toBeCloseTo(0.25 + 0.882 + 0.818496, 5)
    expect(q.cutList.find((p) => p.name === 'Left side')).toMatchObject({ lengthMm: 882, widthMm: 464 })
  })

  it('adds a rib once a side passes 900 mm', () => {
    const q = quote({ ...defaultDesign('podium'), width: 1000 })
    expect(q.assembly.panels.some((p) => p.id === 'rib')).toBe(true)
  })
})

describe('bench', () => {
  it('adds a middle support over 1200 mm and splits the stretcher', () => {
    const short = quote(defaultDesign('bench'))
    const long = quote({ ...defaultDesign('bench'), width: 1600 })
    expect(short.assembly.panels.map((p) => p.id)).toEqual(['seat', 'end-l', 'end-r', 'str'])
    expect(long.assembly.panels.map((p) => p.id)).toContain('mid')
    expect(long.cutList.find((p) => p.name === 'Stretcher')?.qty).toBe(2)
  })
})

describe('every product, across its range', () => {
  for (const product of products) {
    it(`${product.id}: panels never intersect and stay inside the outer size`, () => {
      const { width, depth, height } = product.ranges
      for (const w of [width.min, width.default, width.max])
        for (const d of [depth.min, depth.default, depth.max])
          for (const h of [height.min, height.default, height.max])
            for (const t of [18, 21, 24] as const) {
              const { panels } = product.build({ width: w, depth: d, height: h }, t)
              for (const p of panels) {
                expect(Math.min(...p.size)).toBe(t)
                expect(Math.abs(p.center[0]) + p.size[0] / 2).toBeLessThanOrEqual(w / 2 + 1e-6)
                expect(Math.abs(p.center[2]) + p.size[2] / 2).toBeLessThanOrEqual(d / 2 + 1e-6)
                expect(p.center[1] - p.size[1] / 2).toBeGreaterThanOrEqual(-1e-6)
                expect(p.center[1] + p.size[1] / 2).toBeLessThanOrEqual(h + 1e-6)
              }
              for (let i = 0; i < panels.length; i++)
                for (let j = i + 1; j < panels.length; j++)
                  expect(overlapVolume(panels[i], panels[j])).toBeLessThan(1e-6)
            }
    })
  }
})

describe('common sizes', () => {
  it('every shortcut is a valid size that survives normalising unchanged', () => {
    for (const product of products) {
      for (const p of product.presets ?? []) {
        const d = normalise({ ...defaultDesign(product.id), ...p })
        expect([d.width, d.depth, d.height]).toEqual([p.width, p.depth, p.height])
        expect(quote(d).priceExVat).toBeGreaterThan(0)
      }
    }
  })
  it('includes each product default, so the first screen shows one shortcut selected', () => {
    for (const product of products.filter((p) => p.presets)) {
      const d = defaultDesign(product.id)
      expect(product.presets!.some((p) => p.width === d.width && p.depth === d.depth && p.height === d.height)).toBe(true)
    }
  })
})

describe('pricing', () => {
  it('adds up: lines sum to cost, VAT is 25% of the ex-VAT price', () => {
    const q = quote(defaultDesign('podium'))
    expect(q.lines.reduce((s, l) => s + l.amount, 0)).toBeCloseTo(q.cost, 6)
    expect(q.priceExVat * 1.25).toBeCloseTo(q.priceIncVat, 6)
    expect(q.priceExVat % 50).toBe(0)
  })

  it('costs more when bigger or thicker', () => {
    const base = quote(defaultDesign('podium'))
    expect(quote({ ...defaultDesign('podium'), height: 1200 }).cost).toBeGreaterThan(base.cost)
    expect(quote({ ...defaultDesign('podium'), thickness: 24 }).cost).toBeGreaterThan(base.cost)
  })
})

describe('input handling', () => {
  it('clamps out-of-range and junk values', () => {
    const d = normalise({ ...defaultDesign('bench'), width: 99999, depth: NaN, height: 351 })
    expect(d).toMatchObject({ width: 1800, depth: 350, height: 350 })
  })

  it('keeps the default joinery out of the URL', () => {
    expect(designToQuery(defaultDesign('podium'))).not.toContain('j=')
  })

  it('round-trips a design through the URL', () => {
    const d = { ...defaultDesign('bench'), width: 1500, finish: 'black' as const, joinery: 'screw' as const }
    expect(designFromQuery(designToQuery(d))).toEqual(d)
  })

  it('falls back to defaults for an unknown product or empty query', () => {
    expect(designFromQuery('?p=nope&w=abc')).toEqual(defaultDesign('podium'))
    expect(designFromQuery('')).toEqual(defaultDesign('podium'))
  })
})

describe('schedule', () => {
  it('counts the production time back from the opening date', () => {
    // Opening Saturday 13 March 2027, five weeks: approve by Saturday 6 February.
    expect(approveBy('2027-03-13', 5)).toBe('2027-02-06')
    expect(approveBy('2027-01-10', 5)).toBe('2026-12-06')
    expect(approveBy('', 5)).toBe('')
  })
})

describe('work order', () => {
  const podium = (width: number, depth: number, height: number) => ({ ...defaultDesign('podium'), width, depth, height })

  it('adds up parts, price and weight across the items of an order', () => {
    const items = [
      { design: podium(400, 400, 1000), qty: 4 },
      { design: podium(600, 600, 800), qty: 1 },
    ]
    const w = workOrder(items)
    expect(w.pieces).toBe(5)
    expect(w.panels).toBe(25)
    expect(w.priceExVat).toBe(4 * 5250 + 5800)
    expect(w.parts.find((p) => p.piece === 'Podium 400 x 400 x 1000' && p.name === 'Front')).toMatchObject({
      lengthMm: 982,
      widthMm: 400,
      qty: 4,
    })
    expect(w.sheets).toHaveLength(1)
    expect(w.sheets[0].sheetsNested).toBe(4)
    // Buying whole sheets can only cost the same or more than paying by area used.
    expect(w.costWholeSheets).toBeGreaterThan(w.cost)
  })

  it('lays parts out on real sheets, which can take more sheets than area alone suggests', () => {
    // One 2480 x 1230 usable sheet holds two 1200 x 600 parts side by side in a row, and two rows.
    expect(nestSheets([{ lengthMm: 1200, widthMm: 600, qty: 4 }])).toBe(1)
    expect(nestSheets([{ lengthMm: 1200, widthMm: 600, qty: 5 }])).toBe(2)
    // The default podium fills one sheet per piece although its area is 62 % of a sheet.
    const six = workOrder([{ design: defaultDesign('podium'), qty: 6 }])
    expect(six.sheets[0].sheetsByArea).toBe(5)
    expect(six.sheets[0].sheetsNested).toBe(6)
  })

  it('keeps the changed S-01 order on four sheets even with a wide kerf and edge trim', () => {
    // Revision B of the simulated order: one of the four 400 x 400 plinths becomes 1200 high.
    const p = (width: number, depth: number, height: number) => ({ ...defaultDesign('podium'), width, depth, height })
    const items = [
      { design: p(400, 400, 1000), qty: 3 },
      { design: p(400, 400, 1200), qty: 1 },
      { design: p(600, 600, 800), qty: 1 },
    ]
    const before = { ...nesting }
    try {
      for (const [kerfMm, edgeTrimMm] of [[4, 10], [8, 10], [4, 25], [8, 25]]) {
        Object.assign(nesting, { kerfMm, edgeTrimMm })
        const w = workOrder(items)
        expect(w.priceExVat).toBe(27300)
        expect(w.sheets[0].sheetsNested).toBe(4)
      }
    } finally {
      Object.assign(nesting, before)
    }
  })

  it('counts the extra sheet when every piece must come out of one sheet', () => {
    // Session 9: the simulated workshop cuts each plinth from a single sheet by default.
    const p = (width: number, depth: number, height: number) => ({ ...defaultDesign('podium'), width, depth, height })
    const w = workOrder([
      { design: p(400, 400, 1000), qty: 3 },
      { design: p(400, 400, 1200), qty: 1 },
      { design: p(600, 600, 800), qty: 1 },
    ])
    expect(w.sheets[0].sheetsNested).toBe(4)
    expect(w.sheets[0].sheetsPieceMatched).toBe(5)
    expect(w.parcels.reduce((n, x) => n + x.qty, 0)).toBe(5)
    // Two small parts that share a sheet either way.
    expect(nestSheetsByPiece([[{ lengthMm: 500, widthMm: 500, qty: 1 }], [{ lengthMm: 500, widthMm: 500, qty: 1 }]])).toBe(1)
  })

  it('places an object on a plinth: middle and top above the floor', () => {
    expect(objectPosition(1000, 400)).toEqual({ centreMm: 1200, topMm: 1400 })
    expect(objectPosition(900, 155)).toEqual({ centreMm: 978, topMm: 1055 })
  })

  it('prices a set as the sum of its pieces and shows what it does to the sheet count', () => {
    // Session 10 trial: set shortcuts carry no discount.
    const base = { ...defaultDesign('podium'), width: 400, depth: 400, height: 1000 }
    const [steps, three] = setsFor(base)
    expect(steps.designs.map((d) => d.height)).toEqual([600, 900, 1200])
    expect(steps.priceExVat).toBe(steps.designs.reduce((n, d) => n + quote(d).priceExVat, 0))
    expect(three.priceExVat).toBe(3 * quote(base).priceExVat)
    const order = addSetToOrder([], steps)
    expect(order).toHaveLength(3)
    expect(addSetToOrder([], three)).toEqual([{ design: base, qty: 3 }])
    // Three heights of 400 x 400: 2 sheets either way, against 3 when the three are ordered one at a time.
    const w = workOrder(order)
    expect(w.sheets[0].sheetsNested).toBe(2)
    expect(w.sheets[0].sheetsPieceMatched).toBe(2)
    expect(setsFor(defaultDesign('bench'))).toEqual([])
  })

  it('refuses a part larger than a sheet', () => {
    expect(() => nestSheets([{ lengthMm: 2600, widthMm: 300, qty: 1 }])).toThrow()
  })

  it('order weight is added up first and rounded once (session 43)', () => {
    const a = normalise({ ...defaultDesign('podium'), width: 400, depth: 400, height: 1000 })
    const b = normalise({ ...defaultDesign('podium'), width: 600, depth: 600, height: 800 })
    const wa = Math.round(quote(a).weightKg)
    expect(orderWeightKg([])).toBe(0)
    expect(orderWeightKg([{ design: a, qty: 3 }, { design: b, qty: 1 }])).toBe(Math.round(3 * quote(a).weightKg + quote(b).weightKg))
    expect(wa).toBeGreaterThan(10)
    expect(wa).toBeLessThan(40)
  })

  it('uses the earlier of opening and latest receiving day, and counts working days between them', () => {
    expect(neededBy('2027-03-13', '')).toBe('2027-03-13')
    expect(neededBy('', '2027-03-08')).toBe('2027-03-08')
    expect(neededBy('2027-03-13', '2027-03-08')).toBe('2027-03-08')
    expect(neededBy('', 'nonsense')).toBe('')
    // S-01: received Monday 8 March, opening Saturday 13 March: 9, 10, 11 and 12 March.
    expect(workingDaysBetween('2027-03-08', '2027-03-13')).toBe(4)
    // Collected Wednesday 3 March: 4, 5, 8, 9, 10, 11 and 12 March.
    expect(workingDaysBetween('2027-03-03', '2027-03-13')).toBe(7)
    expect(workingDaysBetween('2027-03-13', '2027-03-08')).toBe(0)
    expect(approveBy(neededBy('2027-03-13', '2027-03-08'), 5)).toBe('2027-02-01')
  })

  it('leaves Swedish non-working days out of the working-day count', () => {
    const days = swedishNonWorkingDays(2027)
    // Easter Sunday 2027 is 28 March: Good Friday 26 March, Easter Monday 29 March, Ascension Day 6 May.
    expect(days).toContain('2027-03-26')
    expect(days).toContain('2027-03-29')
    expect(days).toContain('2027-05-06')
    expect(days).toContain('2027-06-25') // Midsummer Eve
    // Received Wednesday 24 March, opening Wednesday 31 March: only 25 and 30 March are working days.
    expect(workingDaysBetween('2027-03-24', '2027-03-31')).toBe(2)
    // Across New Year: 28, 29, 30 December and 4, 5 January (31 Dec, 1 Jan and 6 Jan are left out).
    expect(workingDaysBetween('2026-12-27', '2027-01-07')).toBe(5)
    // S-01 is not affected.
    expect(workingDaysBetween('2027-03-08', '2027-03-13')).toBe(4)
  })

  it('sums up what a collection has to plan around: largest footprint, tallest and heaviest piece', () => {
    const podium = (width: number, depth: number, height: number) =>
      normalise({ ...defaultDesign('podium'), width, depth, height })
    expect(handlingSummary([])).toBeNull()
    // S-01: three 400 x 400 x 1000, one 400 x 400 x 1200, one 600 x 600 x 800.
    const order = [
      { design: podium(400, 400, 1000), qty: 3 },
      { design: podium(400, 400, 1200), qty: 1 },
      { design: podium(600, 600, 800), qty: 1 },
    ]
    const h = handlingSummary(order)!
    expect(h.pieces).toBe(5)
    expect(h.largestBase).toEqual({ width: 600, depth: 600, height: 800 })
    expect(h.tallest).toEqual({ width: 400, depth: 400, height: 1200 })
    expect(h.heaviestKg).toBe(Math.round(quote(order[2].design).weightKg))
    expect(h.heaviestKg).toBeGreaterThanOrEqual(Math.round(quote(order[1].design).weightKg))
  })

  it('numbers the order lines and keeps unit price and line total for the record', () => {
    const podium = (width: number, depth: number, height: number) =>
      normalise({ ...defaultDesign('podium'), width, depth, height })
    expect(orderRecordLines([])).toEqual([])
    const order = [
      { design: podium(400, 400, 1000), qty: 3 },
      { design: podium(400, 400, 1200), qty: 1 },
      { design: podium(600, 600, 800), qty: 1 },
    ]
    const lines = orderRecordLines(order)
    expect(lines.map((l) => l.line)).toEqual([1, 2, 3])
    expect(lines[0].unit).toBe(quote(order[0].design).priceExVat)
    expect(lines[0].total).toBe(lines[0].unit * 3)
    // The line totals add up to the order total the customer sees.
    const total = order.reduce((n, it) => n + quote(it.design).priceExVat * it.qty, 0)
    expect(lines.reduce((n, l) => n + l.total, 0)).toBe(total)
  })
  it('prices the second simulated order and counts its sheets, standard and matched', () => {
    // S-02 (simulated): four reference benches and six plinths in two sizes.
    const podium = (width: number, depth: number, height: number) =>
      normalise({ ...defaultDesign('podium'), width, depth, height })
    const order = [
      { design: defaultDesign('bench'), qty: 4 },
      { design: podium(400, 400, 1000), qty: 3 },
      { design: podium(500, 500, 900), qty: 3 },
    ]
    const w = workOrder(order)
    expect(w.pieces).toBe(10)
    expect(w.panels).toBe(46)
    expect(w.priceExVat).toBe(4 * 3500 + 3 * 5250 + 3 * 5700)
    expect(w.sheets[0].sheetsNested).toBe(6)
    expect(w.sheets[0].sheetsPieceMatched).toBe(8)
    expect(orderWeightKg(order)).toBe(176)
    expect(handlingSummary(order)?.heaviestKg).toBe(24)
  })
})

describe('session 19: display cube, order documents and manual reasons', () => {
  const cubeDesign = defaultDesign('cube')
  const base: OrderChoices = {
    ref: 'SK-TEST',
    customer: 'organisation',
    handover: 'collect',
    packing: 'assembled',
    invoice: 'email',
    placement: 'unknown',
    sample: false,
    matched: false,
    heaviestObjectKg: null,
    deadline: '',
    receiveBy: '',
    notes: '',
  }

  it('builds the default cube as five panels with eight joints and prices it', () => {
    const q = quote(cubeDesign)
    expect(q.assembly.panels).toHaveLength(5)
    expect(q.assembly.joints).toHaveLength(8)
    expect(q.priceExVat % 50).toBe(0)
    expect(q.priceExVat).toBeGreaterThan(0)
    // Every panel stays inside the outer box.
    for (const p of q.assembly.panels) {
      expect(Math.abs(p.center[0]) + p.size[0] / 2).toBeLessThanOrEqual(cubeDesign.width / 2 + 1e-9)
      expect(p.center[1] + p.size[1] / 2).toBeLessThanOrEqual(cubeDesign.height + 1e-9)
      expect(p.center[1] - p.size[1] / 2).toBeGreaterThanOrEqual(-1e-9)
    }
  })

  it('prices the default cube (400 x 350 x 400, 18 mm, clear oil) at 3 850 kr and the small one at 3 550 kr', () => {
    expect(quote(cubeDesign).priceExVat).toBe(3850)
    expect(quote({ ...cubeDesign, width: 300, depth: 300, height: 300 }).priceExVat).toBe(3550)
  })

  it('a standard collected order needs no person; each extra choice adds one reason', () => {
    expect(manualReasons(base, '2027-01-04', 5)).toEqual([])
    expect(manualReasons({ ...base, handover: 'deliver' }, '2027-01-04', 5)).toEqual(['freight'])
    expect(
      manualReasons(
        { ...base, packing: 'flat', matched: true, heaviestObjectKg: 60, sample: true, notes: 'x' },
        '2027-01-04',
        5,
      ),
    ).toEqual(['flatPack', 'matched', 'load', 'sample', 'notes'])
  })

  it('flags a date that leaves less than the production time', () => {
    expect(manualReasons({ ...base, deadline: '2027-02-01' }, '2027-01-04', 5)).toEqual(['tight'])
    expect(manualReasons({ ...base, deadline: '2027-03-01' }, '2027-01-04', 5)).toEqual([])
    // The earlier of the two dates decides.
    expect(manualReasons({ ...base, deadline: '2027-03-01', receiveBy: '2027-02-01' }, '2027-01-04', 5)).toEqual(['tight'])
  })

  it('writes a job sheet with pieces, parts, sheets and the chosen standard, and no prices', () => {
    const items = [{ design: { ...defaultDesign('podium'), width: 400, depth: 400, height: 1000 }, qty: 2 }]
    const text = workInstruction(items, { ...base, matched: true, packing: 'flat', heaviestObjectKg: 60, placement: 'points', deadline: '2027-04-10' })
    expect(text).toContain('SOCKEL JOB SHEET SK-TEST')
    expect(text).toContain('2 x Podium 400 x 400 x 1000 mm, 18 mm birch plywood BB/BB')
    expect(text).toContain('MATCHED')
    expect(text).toContain('FLAT-PACKED')
    expect(text).toContain('60 kg, standing on a few points')
    expect(text).toContain('2027-04-10')
    expect(text).not.toMatch(/SEK|kr/)
  })

  it('writes the cutting list as CSV whose quantities add up to the panel count', () => {
    const items = [
      { design: { ...defaultDesign('podium'), width: 400, depth: 400, height: 1000 }, qty: 2 },
      { design: cubeDesign, qty: 3 },
    ]
    const rows = cutListCsv(items).trim().split('\n')
    expect(rows[0]).toBe('piece,part,length_mm,width_mm,thickness_mm,qty,face_grain')
    const qty = rows.slice(1).reduce((n, r) => n + Number(r.split(',')[5]), 0)
    expect(qty).toBe(workOrder(items).panels)
    expect(qty).toBe(2 * 5 + 3 * 5)
  })
})

describe('session 20: drawing, unfinished, wider table, workshop ceilings', () => {
  const labels = { title: 'T <1>', front: 'Front', side: 'Side', top: 'Top', footer: 'F' }
  it('draws three views with the outer sizes of the design', () => {
    const svg = dimensionDrawingSvg({ ...defaultDesign('podium'), width: 400, depth: 300, height: 1000 }, labels)
    expect(svg.startsWith('<svg')).toBe(true)
    for (const n of ['>400<', '>300<', '>1000<', 'Front', 'Side', 'Top']) expect(svg).toContain(n)
    expect(svg).toContain('T &lt;1&gt;')
    // every panel appears once in each of the three views
    const panels = quote({ ...defaultDesign('podium'), width: 400, depth: 300, height: 1000 }).assembly.panels.length
    expect(svg.match(/<rect x=/g)!.length).toBe(panels * 3)
  })
  it('unfinished removes the finish charge and nothing else', () => {
    const oiled = quote(defaultDesign('bench'))
    const raw = quote({ ...defaultDesign('bench'), finish: 'raw' })
    expect(raw.cost).toBeCloseTo(oiled.cost - oiled.areaM2 * 2 * 125, 6)
    expect(raw.priceExVat).toBeLessThan(oiled.priceExVat)
    expect(raw.weightKg).toBe(oiled.weightKg)
  })
  it('keeps the default table as it was and adds a centre rail only to deep tops', () => {
    expect(quote(defaultDesign('table')).priceExVat).toBe(6050)
    expect(quote(defaultDesign('table')).assembly.panels.length).toBe(5)
    const deep = quote({ ...defaultDesign('table'), width: 1200, depth: 1000, height: 450 })
    expect(deep.assembly.panels.length).toBe(6)
    expect(deep.assembly.notes.map((n) => n.id)).toContain('centreRail')
    expect(normalise({ ...defaultDesign('table'), height: 300 }).height).toBe(400)
  })
  it('gives the most the workshop can be paid at each margin', () => {
    const items = [{ design: defaultDesign('bench'), qty: 4 }]
    const c = workshopCeilings(items)
    const w = workOrder(items)
    const sheets = w.sheets.reduce((n, s) => n + s.sheetCost, 0)
    expect(c[0]).toEqual({ margin: 0.35, ceilingKr: Math.round(w.priceExVat * 0.65 - sheets) })
    expect(c[2].ceilingKr).toBeGreaterThan(c[0].ceilingKr)
  })
})

describe('session 21: nesting set, edges, request copy', () => {
  const plinth = (width: number, depth: number, height: number, thickness: 18 | 21 | 24 = 18) =>
    normalise({ ...defaultDesign('podium'), width, depth, height, thickness })

  it('nests three plinths with the clearance on every side and under the top', () => {
    const set = nestingDesigns(plinth(500, 500, 900))!
    expect(set.map((d) => [d.width, d.depth, d.height])).toEqual([
      [500, 500, 900],
      [440, 440, 870],
      [380, 380, 840],
    ])
    for (let i = 0; i < 2; i++) {
      const outer = set[i]
      const inner = set[i + 1]
      expect(outer.width - 2 * outer.thickness - inner.width).toBeGreaterThanOrEqual(2 * NEST_CLEARANCE_MM)
      expect(outer.depth - 2 * outer.thickness - inner.depth).toBeGreaterThanOrEqual(2 * NEST_CLEARANCE_MM)
      expect(outer.height - outer.thickness - inner.height).toBeGreaterThanOrEqual(NEST_CLEARANCE_MM)
    }
  })

  it('offers no nesting set when the smallest would be below the range or a rib is in the way', () => {
    expect(nestingDesigns(plinth(400, 400, 900))).toBeNull()
    expect(nestingDesigns(plinth(1000, 600, 900))).toBeNull()
    expect(nestingDesigns(defaultDesign('bench'))).toBeNull()
    const min = nestingMinOuter(18)
    expect(nestingDesigns(plinth(min, min, 900))).not.toBeNull()
    expect(nestingDesigns(plinth(min - 10, min - 10, 900))).toBeNull()
    expect(setsFor(plinth(400, 400, 900)).map((s) => s.id)).toEqual(['steps', 'three'])
    const sets = setsFor(plinth(500, 500, 900))
    expect(sets.map((s) => s.id)).toEqual(['steps', 'three', 'nest'])
    expect(sets[2].priceExVat).toBe(sets[2].designs.reduce((n, d) => n + quote(d).priceExVat, 0))
  })

  const base: OrderChoices = {
    ref: 'SK-TEST', customer: 'private', handover: 'collect', packing: 'assembled', invoice: 'email', placement: 'unknown',
    sample: false, matched: false, heaviestObjectKg: null, deadline: '', receiveBy: '', notes: '',
  }

  it('treats eased edges as standard and anything else as one question for the quote', () => {
    expect(manualReasons(base, '2027-01-04', 5)).toEqual([])
    expect(manualReasons({ ...base, edges: 'eased' }, '2027-01-04', 5)).toEqual([])
    expect(manualReasons({ ...base, edges: 'round' }, '2027-01-04', 5)).toEqual(['edges'])
    const items = [{ design: plinth(300, 300, 900), qty: 1 }]
    expect(workInstruction(items, base)).toContain('Edges eased by hand sanding only')
    expect(workInstruction(items, { ...base, edges: 'round' })).toContain('ROUNDED')
    expect(workInstruction(items, { ...base, edges: 'chamfer' })).toContain('CHAMFERED')
  })

  it('writes the request copy with every non-empty section and nothing else', () => {
    const text = requestCopyText(['Copy SK-1', 'Sent today'], [{ title: 'Your request', lines: ['1 × Podium'] }, { title: 'Empty', lines: [] }], ['Keep this'])
    expect(text).toBe('Copy SK-1\nSent today\n\nYOUR REQUEST\n- 1 × Podium\n\nKeep this\n')
  })
})

describe('session 22: display riser, handover receipt, freight placeholders', () => {
  const riserDesign = defaultDesign('riser')
  const base: OrderChoices = {
    ref: 'SK-TEST', customer: 'organisation', handover: 'collect', packing: 'assembled', invoice: 'email', placement: 'unknown',
    sample: false, matched: false, heaviestObjectKg: null, deadline: '', receiveBy: '', notes: '',
  }

  it('builds the riser as a top on two ends, inside its outer size and without overlaps', () => {
    const q = quote(riserDesign)
    expect(q.assembly.panels).toHaveLength(3)
    expect(q.assembly.joints).toHaveLength(2)
    expect(q.cutList.find((p) => p.name === 'End')).toMatchObject({ qty: 2, lengthMm: 250, widthMm: 132 })
    for (const p of q.assembly.panels) {
      expect(Math.abs(p.center[0]) + p.size[0] / 2).toBeLessThanOrEqual(riserDesign.width / 2 + 1e-9)
      expect(p.center[1] + p.size[1] / 2).toBeLessThanOrEqual(riserDesign.height + 1e-9)
      expect(p.center[1] - p.size[1] / 2).toBeGreaterThanOrEqual(-1e-9)
    }
    const ps = q.assembly.panels
    for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) expect(overlapVolume(ps[i], ps[j])).toBeCloseTo(0, 6)
    expect(q.assembly.notes.map((n) => n.id)).toEqual(['riserProvisional'])
  })

  it('makes the riser the lowest-priced piece on the site', () => {
    const lowestOf = (id: string) => {
      const p = products.find((x) => x.id === id)!
      return quote({ ...defaultDesign(id), width: p.ranges.width.min, depth: p.ranges.depth.min, height: p.ranges.height.min, finish: 'raw' }).priceExVat
    }
    expect(quote(riserDesign).priceExVat).toBe(1950)
    const riserLowest = lowestOf('riser')
    expect(riserLowest).toBe(1800)
    for (const p of products) if (p.id !== 'riser') expect(lowestOf(p.id)).toBeGreaterThan(riserLowest)
    // the "from" price on the first page is that same lowest price, and no preset is cheaper
    for (const p of products) {
      expect(lowestPriceExVat(p.id)).toBe(lowestOf(p.id))
      for (const preset of p.presets ?? []) expect(quote({ ...defaultDesign(p.id), ...preset, finish: 'raw' }).priceExVat).toBeGreaterThanOrEqual(lowestPriceExVat(p.id))
    }
    expect(lowestPriceExVat('podium')).toBe(3400)
    // the design survives the URL round trip like every other product
    expect(designFromQuery(designToQuery(riserDesign))).toEqual(riserDesign)
  })

  it('fills the handover receipt from the order and leaves the unknown values blank', () => {
    const items = [{ design: defaultDesign('podium'), qty: 2 }, { design: riserDesign, qty: 1 }]
    const html = handoverReceiptHtml(items, { ...base, edges: 'round' })
    expect(html).toContain('Hämtkvitto')
    expect(html).toContain('SK-TEST · 3 st / pieces')
    expect(html).toContain('Podium 500 × 500 × 900 mm, 18 mm, Birch, clear oil')
    expect(html).toContain('Display riser 400 × 250 × 150 mm')
    expect(html).toContain('Rundade kanter')
    expect(html.match(/<td class="box">/g)).toHaveLength(2)
    expect(html).toContain('inom den tid som står i offerten')
    expect(handoverReceiptHtml(items, { ...base, handover: 'deliver' })).toContain('Leveranskvitto')
    expect(handoverReceiptHtml(items, { ...base, ref: '<b>' })).not.toContain('<b>')
  })

  it('keeps the freight placeholders ordered by price and inside the published pallet limits', () => {
    const z = freightPlaceholders.zones
    expect(z[0].palletKr).toBe(780)
    for (let i = 1; i < z.length; i++) expect(z[i].palletKr).toBeGreaterThan(z[i - 1].palletKr)
    for (const zone of z) expect(zone.halfPalletKr).toBeLessThan(zone.palletKr)
    // the tallest plinth on a pallet (144 mm) stays under the full-pallet height limit
    const tallest = Math.max(...products.map((p) => p.ranges.height.max))
    expect(tallest + 144).toBeLessThan(freightPlaceholders.pallet.maxHeightMm)
  })
})

describe('session 23: order sheet, order link, riser set, carry-in, production pause', () => {
  const labels = { title: 'T', front: 'Front', side: 'Side', top: 'Top', footer: 'f' }
  const podium = normalise({ ...defaultDesign('podium'), width: 400, depth: 400, height: 1000 })
  const bench = defaultDesign('bench')
  const base: OrderChoices = {
    ref: 'SK-X', customer: 'organisation', handover: 'collect', packing: 'assembled', invoice: 'email', placement: 'unknown',
    sample: false, matched: false, heaviestObjectKg: null, deadline: '', receiveBy: '', notes: '',
  }

  it('puts every piece of an order on one sheet at a common millimetre scale', () => {
    const one = dimensionDrawingSvg(podium, labels)
    const two = dimensionDrawingSvg(bench, labels)
    const size = (svg: string) => svg.match(/viewBox="0 0 (\d+) (\d+)"/)!.slice(1).map(Number)
    const sheet = orderDrawingSvg([{ design: podium, labels }, { design: bench, labels }], 'Sheet & title')
    const [w, h] = size(sheet)
    expect(w).toBe(Math.max(size(one)[0], size(two)[0]))
    expect(h).toBeGreaterThan(size(one)[1] + size(two)[1])
    // each piece is nested at its own millimetre size: width attribute equals its viewBox width
    expect(sheet).toContain(`width="${size(one)[0]}" height="${size(one)[1]}" viewBox="0 0 ${size(one)[0]} ${size(one)[1]}"`)
    expect(sheet.match(/<svg /g)!.length).toBe(3)
    expect(sheet).toContain('Sheet &amp; title')
  })

  it('carries a whole order in a link and drops junk', () => {
    const items = [{ design: podium, qty: 4 }, { design: bench, qty: 1 }]
    const link = orderToLink(items)
    expect(orderFromLink(`?order&items=${encodeURIComponent(link)}`)).toEqual(items)
    expect(orderFromLink('?order')).toBeNull()
    expect(orderFromLink('?order&items=nonsense~podium.x.1.2.18.oil.screw*2')).toBeNull()
    // an unknown product is dropped, not turned into a plinth; sizes are clamped; qty capped
    const out = orderFromLink(`?items=sofa.400.400.400.18.oil.${podium.joinery}*1~podium.9999.400.1000.18.${podium.finish}.${podium.joinery}*500`)!
    expect(out).toHaveLength(1)
    expect(out[0].design.width).toBe(products.find((p) => p.id === 'podium')!.ranges.width.max)
    expect(out[0].qty).toBe(99)
  })

  it('offers a riser set of three levels priced as the sum of its pieces', () => {
    const riser = defaultDesign('riser')
    const sets = setsFor(riser)
    expect(sets.map((s) => s.id)).toEqual(['riserSteps'])
    expect(sets[0].designs.map((d) => d.height)).toEqual([100, 150, 200])
    expect(sets[0].designs.every((d) => d.width === riser.width && d.depth === riser.depth)).toBe(true)
    expect(sets[0].priceExVat).toBe(sets[0].designs.reduce((n, d) => n + quote(d).priceExVat, 0))
    expect(setsFor(defaultDesign('bench'))).toEqual([])
  })

  it('treats carry-in as a question for the quote only when the order is delivered', () => {
    expect(manualReasons({ ...base, handover: 'deliver', access: 'kerb' }, '2027-01-10', 5)).toEqual(['freight'])
    expect(manualReasons({ ...base, handover: 'deliver', access: 'upstairs' }, '2027-01-10', 5)).toEqual(['freight', 'carryIn'])
    expect(manualReasons({ ...base, handover: 'collect', access: 'upstairs' }, '2027-01-10', 5)).toEqual([])
    expect(workInstruction([{ design: podium, qty: 1 }], { ...base, handover: 'deliver', access: 'ground' })).toContain('CARRY-IN requested: indoors on the ground floor')
    expect(workInstruction([{ design: podium, qty: 1 }], { ...base, handover: 'deliver' })).not.toContain('CARRY-IN')
  })

  it('flags an order whose weeks cross a production pause', () => {
    const pauses = brand.productionPauses
    expect(pauses.every((p) => p.confirmed === false)).toBe(true) // placeholder until the workshop writes its weeks
    expect(pauseWithin('2027-06-01', '2027-07-12', pauses)).toBe(pauses[0])
    expect(pauseWithin('2027-06-01', '2027-07-11', pauses)).toBeNull()
    expect(pauseWithin('2027-08-09', '2027-09-30', pauses)).toBeNull()
    expect(pauseWithin('2027-09-01', '2027-06-01', pauses)).toBeNull()
    expect(pauseWithin('', '2027-08-01', pauses)).toBeNull()
    expect(manualReasons({ ...base, deadline: '2027-08-20' }, '2027-06-01', 5, pauses)).toEqual(['pause'])
    expect(manualReasons({ ...base, deadline: '2027-06-20' }, '2027-05-01', 5, pauses)).toEqual([])
  })
})

describe('session 23: drawing footer fits', () => {
  it('makes a narrow piece wide enough for its footer line', () => {
    const d = normalise({ ...defaultDesign('podium'), width: 300, depth: 300, height: 1200 })
    const footer = 'Outer sizes in mm. 18 mm birch plywood BB/BB, Birch, white stain. Made from your design on the site, not a workshop drawing.'
    const svg = dimensionDrawingSvg(d, { title: 'T', front: 'F', side: 'S', top: 'T', footer })
    const [w, h] = svg.match(/viewBox="0 0 (\d+) (\d+)"/)!.slice(1).map(Number)
    const fs = Math.max(300 + 300, 1200 + 300) / 40
    expect(w).toBeGreaterThanOrEqual(Math.floor(8 * fs + footer.length * fs * 0.4))
    expect(h).toBeGreaterThan(1200)
  })
})

describe('session 24: carrier zone, rush, exact day, ready date', () => {
  const base24 = {
    ref: 'SK-T', customer: 'organisation' as const, handover: 'deliver' as const, packing: 'assembled' as const,
    invoice: 'email' as const, placement: 'unknown' as const, sample: false, matched: false,
    heaviestObjectKg: null, deadline: '', receiveBy: '', notes: '',
  }
  const podium24 = defaultDesign('podium')

  it('reads the Swedish postcode from a free-text address and gives the DHL zone', () => {
    expect(zoneForAddress('Galleri X\nKungsgatan 31\n411 05 Göteborg')).toEqual({ postcode: '411 05', zone: 3, row: 'near' })
    expect(zoneForAddress('Storgatan 12, SE-90326 Umeå')).toEqual({ postcode: '903 26', zone: 12, row: 'z12' })
    expect(zoneForAddress('Frihamnsgatan 66, 115 56 Stockholm')?.zone).toBe(1)
    expect(zoneForAddress('Box 12345, 211 20 Malmö')?.zone).toBe(2)
    expect(zoneForAddress('Sundsvall 852 30')?.zone).toBe(11)
    expect(zoneForAddress('Gothersgade 5, 1123 København')).toBeNull()
    expect(zoneForAddress('Storgatan 1, Lund')).toBeNull()
    expect(zoneForAddress('')).toBeNull()
  })

  it('puts every postcode area of the published table in exactly one zone (48 and 49 are not in it)', () => {
    for (let area = 10; area <= 98; area += 1) {
      const hits = dhlZones.filter((z) => z.ranges.some(([a, b]) => area >= a && area <= b))
      expect(hits.length, `area ${area}`).toBe(area === 48 || area === 49 ? 0 : 1)
    }
    expect(zoneForAddress('990 00 Nowhere')).toBeNull()
  })

  it('turns rush and an exact delivery day into questions for the quote', () => {
    expect(manualReasons({ ...base24, speed: 'rush' }, '2027-01-10', 5)).toEqual(['freight', 'rush'])
    expect(manualReasons({ ...base24, exactDay: true, receiveBy: '2027-04-21' }, '2027-01-10', 5)).toEqual(['freight', 'fixedDay'])
    expect(manualReasons({ ...base24, exactDay: true }, '2027-01-10', 5)).toEqual(['freight'])
    expect(manualReasons({ ...base24, handover: 'collect', exactDay: true, receiveBy: '2027-04-21' }, '2027-01-10', 5)).toEqual([])
    expect(speedOptions.every((s) => s.priceKr === null)).toBe(true) // no rush price is invented
  })

  it('writes zone, fixed day and rush on the job sheet', () => {
    const sheet = workInstruction([{ design: podium24, qty: 1 }], { ...base24, address: 'Frihamnsgatan 66\n115 56 Stockholm', exactDay: true, receiveBy: '2027-04-21', speed: 'rush' })
    expect(sheet).toContain('DELIVERY POSTCODE 115 56: DHL price zone 1 of 12')
    expect(sheet).toContain('FIXED DAY requested: the delivery must arrive on 2027-04-21 exactly')
    expect(sheet).toContain('RUSH requested')
    const plain = workInstruction([{ design: podium24, qty: 1 }], { ...base24, handover: 'collect' })
    expect(plain).not.toContain('DELIVERY POSTCODE')
    expect(plain).not.toContain('RUSH')
    expect(workInstruction([{ design: podium24, qty: 1 }], base24)).toContain('DELIVERY POSTCODE not found')
  })

  it('gives the ready date as a plain sum of weeks', () => {
    expect(readyFrom('2026-12-21', 5)).toBe('2027-01-25')
    expect(readyFrom('nonsense', 5)).toBe('')
  })
})

describe('session 25: DXF drawing for CAD, terms placeholders', () => {
  const labels = { title: 'Sockel · Podium 400 × 400 × 1000 mm', front: 'Framifrån', side: 'Från sidan', top: 'Ovanifrån', footer: 'Yttermått i mm' }
  const podium = normalise({ ...defaultDesign('podium'), width: 400, depth: 400, height: 1000 })

  it('writes a plain ASCII DXF at 1:1 with four lines per panel in each of three views', () => {
    const dxf = dimensionDrawingDxf(podium, labels)
    expect(/^[\x0a\x20-\x7e]*$/.test(dxf)).toBe(true)
    expect(dxf.startsWith('0\nSECTION\n2\nHEADER')).toBe(true)
    expect(dxf.trimEnd().endsWith('0\nEOF')).toBe(true)
    const panels = quote(podium).assembly.panels.length
    expect(dxf.split('\n8\nSOCKEL-OUTLINE\n').length - 1).toBe(panels * 12)
    // The outer sizes appear as dimension figures, and Swedish letters as DXF escapes.
    expect(dxf).toContain('\n1\n400\n')
    expect(dxf).toContain('\n1\n1000')
    expect(dxf).toContain('Framifr\\U+00E5n')
    expect(dxf).toContain('400 x 400 x 1000 mm')
  })

  it('keeps the front view at full size: its outline spans exactly the width and the height', () => {
    const dxf = dimensionDrawingDxf(podium, labels)
    const groups = dxf.split('\n0\nLINE\n').slice(1).filter((g) => g.startsWith('8\nSOCKEL-OUTLINE'))
    const xs: number[] = []
    const ys: number[] = []
    for (const g of groups.slice(0, 4 * 3)) {
      const v = g.split('\n')
      xs.push(Number(v[3]), Number(v[7]))
      ys.push(Number(v[5]), Number(v[9]))
    }
    expect(Math.max(...xs) - Math.min(...xs)).toBeGreaterThan(0)
    const all = groups.map((g) => g.split('\n')).map((v) => [Number(v[3]), Number(v[5]), Number(v[7]), Number(v[9])])
    const frontMaxY = Math.max(...all.map((a) => Math.max(a[1], a[3])))
    const frontMinYOfFront = frontMaxY - 1000
    expect(all.some((a) => Math.abs(a[1] - frontMinYOfFront) < 0.01 || Math.abs(a[3] - frontMinYOfFront) < 0.01)).toBe(true)
    expect(Math.min(...all.map((a) => Math.min(a[0], a[2])))).toBe(0)
  })

  it('puts every line of an order in one DXF, side by side', () => {
    const bench = defaultDesign('bench')
    const dxf = orderDrawingDxf([
      { design: podium, labels: { ...labels, title: 'Line 1 · 4 × Podium' } },
      { design: bench, labels: { ...labels, title: 'Line 2 · 1 × Bench' } },
    ])
    expect(dxf.match(/\n0\nEOF/g)?.length).toBe(1)
    expect(dxf).toContain('Line 1 \\U+00B7 4 x Podium')
    expect(dxf).toContain('Line 2 \\U+00B7 1 x Bench')
    const panels = quote(podium).assembly.panels.length + quote(bench).assembly.panels.length
    expect(dxf.split('\n8\nSOCKEL-OUTLINE\n').length - 1).toBe(panels * 12)
  })

  it('leaves payment days and tolerance empty until YJ and the workshop set them', () => {
    expect(brand.paymentDays).toBeNull()
    expect(brand.toleranceMm).toBeNull()
  })
})

describe('specification sheet (session 26)', () => {
  const d = normalise({ ...defaultDesign('podium'), width: 300, depth: 300, height: 900, thickness: 18, finish: 'raw' })
  const q = quote(d)
  const svg = dimensionDrawingSvg(d, { title: 'Sockel · Podium 300 × 300 × 900 mm', front: 'Front', side: 'Side', top: 'Top', footer: 'Outer sizes in mm.' })
  const html = specSheetHtml(svg, {
    heading: 'Sockel · Specification',
    title: 'Podium 300 × 300 × 900 mm',
    rows: [
      ['Outer sizes', '300 × 300 × 900 mm'],
      ['Estimated price excl. VAT', `${q.priceExVat} kr`],
      ['Estimated price incl. 25% VAT', `${q.priceIncVat} kr`],
    ],
    notes: ['Not a quote & not an order <yet>.'],
    linkLabel: 'Open or change this design:',
    link: `https://example.test/?${designToQuery(d)}`,
    dated: 'Made on the site on 22 December 2026.',
  })
  it('is one self-contained page with the drawing, both prices and the link back', () => {
    expect(html.startsWith('<!doctype html>')).toBe(true)
    expect(html).toContain('<svg')
    expect(html).not.toContain('<?xml')
    expect(html).toContain(`${q.priceExVat} kr`)
    expect(html).toContain(`${q.priceIncVat} kr`)
    expect(q.priceIncVat).toBeCloseTo(q.priceExVat * 1.25)
    expect(html).toContain('p=podium&amp;w=300&amp;d=300&amp;h=900')
    expect(html).not.toMatch(/<script|src=|@import|url\(/)
  })
  it('escapes the wording it is given', () => {
    expect(html).toContain('Not a quote &amp; not an order &lt;yet&gt;.')
  })
})

describe('session 27: quantity, order sheet, seller details, order record', () => {
  const riser = normalise({ ...defaultDesign('riser'), finish: 'raw' })
  const cube = defaultDesign('cube')
  const choices: OrderChoices = {
    ref: 'SK-TEST',
    customer: 'organisation',
    handover: 'deliver',
    packing: 'assembled',
    address: 'Storgatan 1, 211 34 Malmö',
    invoice: 'email',
    placement: 'unknown',
    sample: false,
    matched: false,
    heaviestObjectKg: null,
    deadline: '',
    receiveBy: '',
    notes: '',
  }

  it('adds several of one design at once and keeps the quantity between 1 and 99', () => {
    const six = addToOrder([], riser, 6)
    expect(six).toEqual([{ design: riser, qty: 6 }])
    expect(addToOrder(six, riser, 2)[0].qty).toBe(8)
    expect(addToOrder(six, riser, 500)[0].qty).toBe(99)
    expect(addToOrder([], riser, 0)[0].qty).toBe(1)
    expect(addToOrder([], riser)[0].qty).toBe(1)
  })

  it('gives no seller line until all five details are set, and never a half one', () => {
    expect(sellerLine()).toBeNull()
    expect(sellerLine({ name: 'X AB', orgNumber: null, address: 'a', phone: 'p', email: 'e' })).toBeNull()
    expect(sellerLine({ name: 'X AB', orgNumber: '1', address: 'a', phone: 'p', email: 'e' })).toBe('X AB, 1, a, p, e')
  })

  it('makes the order sheet one self-contained page with every line, the totals and the sections', () => {
    const html = orderSheetHtml('<?xml version="1.0"?><svg><text>drawing</text></svg>', {
      heading: 'Sockel · Order sheet',
      title: '7 pieces',
      columns: ['Piece', 'Qty', 'Unit price', 'Line price'],
      lines: [
        { name: 'Display riser 400 × 250 × 150 mm', detail: '18 mm', qty: 6, unit: '1 850 kr', amount: '11 100 kr' },
        { name: 'Cube <b>', detail: 'd', qty: 1, unit: '3 850 kr', amount: '3 850 kr' },
      ],
      totals: [['Subtotal excl. VAT', '14 950 kr']],
      sections: [
        { title: 'Terms', lines: ['Payment: stated in the quote'] },
        { title: 'Empty', lines: [] },
      ],
      notes: ['It is not a quote and not an order.'],
      linkLabel: 'Open:',
      link: 'https://example.test/?order&items=a*6',
      dated: 'Made today.',
    })
    expect(html).toContain('1. Display riser 400 × 250 × 150 mm')
    expect(html).toContain('<td class="n">6</td>')
    expect(html).toContain('11 100 kr')
    expect(html).toContain('Cube &lt;b&gt;')
    expect(html).toContain('<h3>Terms</h3>')
    expect(html).not.toContain('Empty')
    expect(html).toContain('<svg><text>drawing</text></svg>')
    expect(html).toContain('href="https://example.test/?order&amp;items=a*6"')
    expect(html).not.toContain('<script')
    expect(html).not.toMatch(/src=/)
  })

  it('writes the order record with prices that add up, the zone instead of the address, and the open questions', () => {
    const items = [
      { design: riser, qty: 6 },
      { design: cube, qty: 1 },
    ]
    const reasons = manualReasons(choices, '2026-12-22', brand.leadTimeWeeks)
    const rec = JSON.parse(orderRecordJson(items, choices, reasons, '2026-12-22T14:00:00.000Z'))
    expect(rec.schema).toBe('sockel-order/1')
    expect(rec.ref).toBe('SK-TEST')
    expect(rec.lines).toHaveLength(2)
    expect(rec.lines[0]).toMatchObject({ line: 1, product: 'riser', qty: 6, unitExVatKr: quote(riser).priceExVat })
    expect(rec.lines[0].lineExVatKr + rec.lines[1].lineExVatKr).toBe(rec.totalExVatKr)
    expect(rec.choices.address).toBeUndefined()
    expect(JSON.stringify(rec)).not.toContain('Storgatan')
    expect(rec.carrierZone).toMatchObject({ postcode: '211 34' })
    expect(rec.openQuestions).toEqual(reasons)
    expect(rec.standardOrder).toBe(reasons.length === 0)
    expect(rec.workshop.pieces).toBe(7)
    expect(rec.workshop.sheets.length).toBeGreaterThan(0)
  })
})

describe('session 28', () => {
  const podium = defaultDesign('podium')
  it('carries the choices in the order link, only where they differ from standard', () => {
    expect(choicesToLink(defaultLinkChoices)).toBe('')
    expect(orderLinkQuery([{ design: podium, qty: 2 }], defaultLinkChoices)).not.toContain('&c=')
    const c = { ...defaultLinkChoices, handover: 'collect' as const, packing: 'flat' as const, sample: true, deadline: '2027-03-12', receiveBy: '2027-03-08' }
    const part = choicesToLink(c)
    expect(part).toBe('handover.collect~packing.flat~sample.1~deadline.2027-03-12~receiveBy.2027-03-08')
    const query = `?${orderLinkQuery([{ design: podium, qty: 2 }], c)}`
    expect(choicesFromLink(query)).toEqual(c)
    expect(orderFromLink(query)).toEqual([{ design: podium, qty: 2 }])
    // the link holds nothing but ids, flags and dates
    expect(query).not.toMatch(/@|notes|address/)
    // what a browser tab keeps is the same string, so it reads back the same way
    expect(choicesFromLink(`?c=${part}`)).toEqual(c)
  })

  it('ignores junk in the choices of a link', () => {
    expect(choicesFromLink('?order')).toEqual(defaultLinkChoices)
    expect(choicesFromLink('?c=handover.teleport~packing~edges.round~deadline.tomorrow~receiveBy.2027-99-99~notes.hello~sample.yes')).toEqual({
      ...defaultLinkChoices,
      edges: 'round',
    })
  })

  it('gives the order record a status and the dates a later step fills in', () => {
    const choices: OrderChoices = {
      ref: 'SK-20261222-AB12',
      customer: 'organisation',
      handover: 'collect',
      packing: 'assembled',
      invoice: 'email',
      placement: 'unknown',
      sample: false,
      matched: false,
      heaviestObjectKg: null,
      deadline: '2027-03-12',
      receiveBy: '',
      notes: '',
    }
    const sent = JSON.parse(orderRecordJson([{ design: podium, qty: 1 }], choices, [], '2026-12-22T20:00:00.000Z'))
    expect(sent.status).toBe('received')
    expect(sent.dates).toMatchObject({ received: '2026-12-22T20:00:00.000Z', opening: '2027-03-12', receiveBy: null, quoted: null, paid: null })
    const draft = JSON.parse(orderRecordJson([{ design: podium, qty: 1 }], { ...choices, ref: '(not sent yet)' }, [], '2026-12-22T20:00:00.000Z'))
    expect(draft.status).toBe('draft')
    expect(draft.dates.received).toBeNull()
  })

  it('prints a long order sheet with one drawing per line and rows that do not split', () => {
    const labels = {
      heading: 'Sockel · Order sheet',
      title: '12 pieces',
      columns: ['Piece', 'Qty', 'Unit', 'Line'] as [string, string, string, string],
      lines: Array.from({ length: 12 }, (_, i) => ({ name: `Plinth ${i}`, detail: '18 mm', qty: 1, unit: '1 kr', amount: '1 kr' })),
      totals: [['Total', '12 kr']] as [string, string][],
      sections: [],
      notes: [],
      linkLabel: 'Open',
      link: 'https://example.invalid/?order',
      dated: 'today',
    }
    const html = orderSheetHtml(Array.from({ length: 12 }, () => '<?xml version="1.0"?><svg viewBox="0 0 1 1"></svg>'), labels)
    expect(html.match(/<svg /g)!.length).toBe(12)
    expect(html).not.toContain('<?xml')
    expect(html).toContain('thead{display:table-header-group}')
    expect(html).toContain('svg{break-inside:avoid')
  })

  it('never offers a size finer than the step the copy states (10 mm)', () => {
    for (const p of products) for (const r of [p.ranges.width, p.ranges.depth, p.ranges.height]) expect(r.step).toBe(10)
    expect(normalise({ ...podium, width: 403 }).width).toBe(400)
  })

  // Session 29
  const sentChoices: OrderChoices = {
    ref: 'SK-20261223-AB12',
    customer: 'organisation',
    handover: 'deliver',
    packing: 'flat',
    invoice: 'email',
    placement: 'unknown',
    sample: false,
    matched: false,
    heaviestObjectKg: null,
    deadline: '2027-04-20',
    receiveBy: '',
    notes: '',
    address: 'Storgatan 1, 211 34 Malmö',
  }
  const plinth = defaultDesign('podium')

  it('reads an order record back and refuses one whose sums were edited', () => {
    const text = orderRecordJson([{ design: plinth, qty: 3 }], sentChoices, ['freight', 'flatPack'], '2026-12-23T02:00:00.000Z')
    const r = readOrderRecord(text)
    if ('error' in r) throw new Error(r.error)
    expect(r.ref).toBe('SK-20261223-AB12')
    expect(r.totalExVatKr).toBe(quote(plinth).priceExVat * 3)
    expect(recordProgress(r)).toMatchObject({ next: 'quoted' })
    expect(recordProgress(r).stages[0]).toEqual({ id: 'received', date: '2026-12-23T02:00:00.000Z' })
    expect(readOrderRecord(text.replace(`"totalExVatKr": ${r.totalExVatKr}`, '"totalExVatKr": 1'))).toHaveProperty('error')
    expect(readOrderRecord(JSON.stringify({ ...r, lines: [null] }))).toEqual({ error: 'A line in the record is empty.' })
    expect(readOrderRecord('hello')).toEqual({ error: 'Not JSON.' })
    expect(readOrderRecord('{"schema":"other"}')).toHaveProperty('error')
  })

  it('numbers a quote from the order reference and gives a never-sent record no number', () => {
    expect(quoteNumber('SK-20261223-AB12')).toBe('SK-20261223-AB12-Q1')
    expect(quoteNumber('SK-20261223-AB12', 2)).toBe('SK-20261223-AB12-Q2')
    expect(quoteNumber('(not sent yet)')).toBeNull()
    expect(quoteNumber('SK-20261223-AB12', 0)).toBeNull()
  })

  it('drafts a quote with the known figures filled in and a blank for every open question', () => {
    const open = readOrderRecord(orderRecordJson([{ design: plinth, qty: 3 }], sentChoices, ['freight', 'flatPack'], '2026-12-23T02:00:00.000Z'))
    if ('error' in open) throw new Error(open.error)
    const html = quoteDraftHtml(open, { vatRate: 0.25, seller: null, todayIso: '2026-12-23' })
    expect(html).toContain('Quote SK-20261223-AB12-Q1')
    expect(html).toContain('DRAFT, not sent')
    expect(html).toContain('Freight to the delivery address')
    expect(html).toContain('Flat packing (workshop)')
    expect(html).toContain('not registered yet')
    // freight and flat packing are unknown, so no total may be printed
    expect(html).not.toContain('Total incl. VAT</strong></td><td class="n"><strong>' + (quote(plinth).priceExVat * 3 * 1.25).toLocaleString('sv-SE'))
    expect(html).not.toContain('<script')
    expect(html).not.toContain('Storgatan')
    const std = readOrderRecord(orderRecordJson([{ design: plinth, qty: 1 }], { ...sentChoices, handover: 'collect', packing: 'assembled' }, [], '2026-12-23T02:00:00.000Z'))
    if ('error' in std) throw new Error(std.error)
    const done = quoteDraftHtml(std, { vatRate: 0.25, seller: 'Sockel, 000000-0000, Gatan 1, 040-0, a@example.invalid', todayIso: '2026-12-23' })
    const inc = Math.round(quote(plinth).priceExVat * 1.25).toLocaleString('sv-SE').replace(/\u00a0|\u202f/g, ' ')
    expect(done).toContain(`<strong>${inc} kr</strong>`)
    expect(done).toContain('Standard choices only')
    expect(done).toContain('Collected by the customer')
  })

  it('refuses a customer quote while any blank is open, and fills every one when none is (session 30)', () => {
    const open = readOrderRecord(orderRecordJson([{ design: plinth, qty: 3 }], { ...sentChoices, receivingHours: 'Weekdays 10-18' }, ['freight', 'load'], '2026-12-23T02:00:00.000Z'))
    if ('error' in open) throw new Error(open.error)
    const names = { product: (id: string) => `P:${id}`, finish: (id: string) => `F:${id}` }
    const opts = { vatRate: 0.25, seller: null, todayIso: '2026-12-23', lang: 'sv' as const, names }
    const blank = emptyQuoteAnswers()
    // nothing typed: customer, freight, load, two dates, payment days and the deviation are all open
    expect(quoteMissing(open, blank)).toHaveLength(7)
    expect(quoteHtml(open, blank, opts)).toEqual({ missing: quoteMissing(open, blank) })
    const filled = { ...blank, customer: 'Butiken AB\nStorgatan 1', amounts: { freight: 1200 }, words: { load: 'Inget lastvärde lämnas före provning.' }, readyDate: '2027-02-01', validUntil: '2027-01-15', paymentDays: 30, toleranceMm: 2 }
    // a negative price or a missing answer in words is still a blank
    expect(quoteMissing(open, { ...filled, amounts: { freight: -1 } })).toHaveLength(1)
    expect(quoteMissing(open, { ...filled, words: { load: '  ' } })).toHaveLength(1)
    expect(quoteMissing(open, filled)).toEqual([])
    const pieces = quote(plinth).priceExVat * 3
    expect(quoteTotalExVat(open, filled)).toBe(pieces + 1200)
    const html = quoteHtml(open, filled, opts)
    if (typeof html !== 'string') throw new Error('expected a file')
    const kr = (n: number) => `${Math.round(n).toLocaleString('sv-SE').replace(/\u00a0|\u202f/g, ' ')} kr`
    expect(html).toContain('Offert SK-20261223-AB12-Q1')
    expect(html).toContain('PROV: säljaren är inte registrerad')
    expect(html).toContain(`<strong>${kr((pieces + 1200) * 1.25)}</strong>`)
    expect(html).toContain('30 dagar netto')
    expect(html).toContain('Weekdays 10-18')
    expect(html).toContain('P:podium')
    expect(html).toContain('Storgatan 1')
    expect(html).not.toContain('__________')
    expect(html).not.toContain('<script')
    // a date already past is a blank, and the customer's own dates are printed back
    expect(quoteMissing(open, { ...filled, readyDate: '2020-01-02', validUntil: '2020-01-01' }, '2026-12-23')).toHaveLength(2)
    // session 57 (verification 56, X1): valid until on or after the ready day is a blank of its own
    expect(quoteMissing(open, { ...filled, readyDate: '2027-01-05', validUntil: '2027-01-28' }, '2026-12-23').join(' ')).toContain('Valid until must be before the ready date')
    expect(quoteMissing(open, { ...filled, readyDate: '2027-01-28', validUntil: '2027-01-28' }, '2026-12-23')).toHaveLength(1)
    expect(quoteMissing(open, { ...filled, readyDate: '2027-02-12', validUntil: '2027-01-20' }, '2026-12-23')).toHaveLength(0)
    const dated = quoteHtml({ ...open, choices: { ...open.choices, deadline: '2027-03-01', receiveBy: '2027-02-20', exactDay: true } }, filled, { ...opts, lang: 'en' })
    expect(dated).toContain('Opening or date you need the pieces: 2027-03-01')
    expect(dated).toContain('Delivery booked for exactly: 2027-02-20')
    // freight at 0 kr reads "included", and a registered seller removes the specimen mark
    const en = quoteHtml(open, { ...filled, amounts: { freight: 0 } }, { ...opts, lang: 'en', seller: 'Sockel, 000000-0000, Gatan 1, 040-0, a@example.invalid' })
    if (typeof en !== 'string') throw new Error('expected a file')
    expect(en).toContain('<td class="n">included</td>')
    expect(en).not.toContain('SPECIMEN')
    // a private buyer needs the payment in words and the withdrawal answer instead of days
    const priv = readOrderRecord(orderRecordJson([{ design: plinth, qty: 1 }], { ...sentChoices, customer: 'private', handover: 'collect' }, [], '2026-12-23T02:00:00.000Z'))
    if ('error' in priv) throw new Error(priv.error)
    expect(quoteMissing(priv, { ...filled, paymentDays: null })).toEqual(['How the private buyer pays', 'Right of withdrawal'])
    // a record that was never sent has no number and gets no quote
    const draft = readOrderRecord(orderRecordJson([{ design: plinth, qty: 1 }], { ...sentChoices, ref: '(not sent yet)' }, [], '2026-12-23T02:00:00.000Z'))
    if ('error' in draft) throw new Error(draft.error)
    expect(quoteMissing(draft, filled)[0]).toContain('never sent')
  })

  it('marks a record as quoted without changing the one it was given, and the result reads back (session 30)', () => {
    const r = readOrderRecord(orderRecordJson([{ design: plinth, qty: 2 }], sentChoices, ['freight'], '2026-12-23T02:00:00.000Z'))
    if ('error' in r) throw new Error(r.error)
    const q = markQuoted(r, '2026-12-24')
    expect(r.dates.quoted ?? null).toBeNull()
    expect(q.status).toBe('quoted')
    const back = readOrderRecord(JSON.stringify(q))
    if ('error' in back) throw new Error(back.error)
    expect(recordProgress(back).next).toBe('approved')
  })

  it('writes the receiving hours into the work instruction only for a delivery (session 30)', () => {
    const items = [{ design: plinth, qty: 1 }]
    expect(workInstruction(items, { ...sentChoices, handover: 'deliver', receivingHours: 'Tue-Sat 11-17' })).toContain('RECEIVING HOURS given by the customer: Tue-Sat 11-17')
    expect(workInstruction(items, { ...sentChoices, handover: 'collect', receivingHours: 'Tue-Sat 11-17' })).not.toContain('RECEIVING HOURS')
    expect(workInstruction(items, { ...sentChoices, handover: 'deliver' })).not.toContain('RECEIVING HOURS')
  })

  it('states the lowest height a nesting set can start from, and that height really nests', () => {
    for (const t of [18, 21, 24] as const) {
      const h = nestingMinHeight(t)
      const side = nestingMinOuter(t)
      expect(nestingDesigns({ ...plinth, thickness: t, width: side, depth: side, height: h })).not.toBeNull()
      expect(nestingDesigns({ ...plinth, thickness: t, width: side, depth: side, height: h - 10 })).toBeNull()
    }
    expect(nestingMinHeight(18)).toBe(360)
  })

  it('gives a sample request its own reference and a copy that promises no price', () => {
    expect(sampleRef('2026-12-23', 'ab12xy')).toBe('SP-20261223-AB12')
    const text = sampleRequestText('SP-20261223-AB12', ['Birch, white stain'], { head: 'Sample request', finishes: 'Finishes', next: 'Price in our reply.' })
    expect(text).toContain('Sample request SP-20261223-AB12')
    expect(text).toContain('- Birch, white stain')
    expect(text).not.toMatch(/\d+ kr/)
  })

  it('carries a customer mark per line through the link, the record and the job sheet (session 31)', () => {
    expect(cleanMark('  P-03 <b>/ Rum 2.14</b> ~*&  ')).toBe('P-03 b/ Rum 2.14/b')
    expect(cleanMark('x'.repeat(40))).toHaveLength(24)
    expect(cleanMark(7)).toBe('')
    const two = setMark(setMark([{ design: plinth, qty: 1 }, { design: plinth, qty: 2 }], 0, 'P-03'), 1, 'Rum 2.14 ')
    expect(two[0].mark).toBe('P-03')
    // a space typed at the end stays while typing, and clearing removes the key
    expect(two[1].mark).toBe('Rum 2.14 ')
    expect('mark' in setMark(two, 0, '')[0]).toBe(false)
    const link = orderToLink(two)
    expect(link).toContain('*1*P-03~')
    expect(link).toContain('*2*Rum%202.14')
    const back = orderFromLink(`?order&items=${link}`)!
    expect(back.map((i) => i.mark)).toEqual(['P-03', 'Rum 2.14'])
    // an unmarked link reads exactly as before, and junk in the mark is cleaned, never executed or kept
    expect(orderFromLink(`?items=${orderToLink([{ design: plinth, qty: 4 }])}`)).toEqual([{ design: normalise(plinth), qty: 4 }])
    expect(orderFromLink(`?items=${orderToLink([{ design: plinth, qty: 1 }])}*${encodeURIComponent('<script>')}`)![0].mark).toBe('script')
    // adding the same design again does not pile onto a marked line
    expect(addToOrder(back, plinth, 3)).toHaveLength(3)
    const rec = readOrderRecord(orderRecordJson(back, sentChoices, [], '2026-12-23T02:00:00.000Z'))
    if ('error' in rec) throw new Error(rec.error)
    expect(rec.lines.map((l) => l.mark)).toEqual(['P-03', 'Rum 2.14'])
    expect(workInstruction(back, sentChoices)).toContain("CUSTOMER'S MARK: P-03")
    expect(workInstruction([{ design: plinth, qty: 1 }], sentChoices)).not.toContain('MARK')
  })

  it('records an approval only for the quote in force, and makes the job sheet from the approved record (session 31)', () => {
    const items = [{ design: plinth, qty: 3, mark: 'P-01' }]
    const received = readOrderRecord(orderRecordJson(items, { ...sentChoices, handover: 'deliver', receivingHours: 'Tue-Sat 11-17' }, ['freight'], '2026-12-23T02:00:00.000Z'))
    if ('error' in received) throw new Error(received.error)
    expect(nextQuoteRevision(received)).toBe(1)
    expect(currentQuoteNumber(received)).toBeNull()
    expect(markApproved(received, '2026-12-28', `${received.ref}-Q1`)).toEqual({ error: 'No quote has gone out for this record yet.' })
    expect(jobSheetFromRecord(received)).toHaveProperty('error')
    const q1 = markQuoted(received, '2026-12-24')
    expect(q1.quoteRevision).toBe(1)
    expect(nextQuoteRevision(q1)).toBe(2)
    const q2 = markQuoted(q1, '2026-12-27', nextQuoteRevision(q1)!)
    expect(currentQuoteNumber(q2)).toBe(`${received.ref}-Q2`)
    // the customer answered the replaced quote, a day before the quote, a future day, no day
    expect(markApproved(q2, '2026-12-28', `${received.ref}-Q1`)).toHaveProperty('error')
    expect(markApproved(q2, '2026-12-26', `${received.ref}-Q2`)).toHaveProperty('error')
    expect(markApproved(q2, '2026-12-30', `${received.ref}-Q2`, '2026-12-29')).toHaveProperty('error')
    expect(markApproved(q2, '', `${received.ref}-Q2`)).toHaveProperty('error')
    const ok = markApproved(q2, '2026-12-28', ` ${received.ref.toLowerCase()}-q2 `, '2026-12-29')
    if ('error' in ok) throw new Error(ok.error)
    expect(ok.status).toBe('approved')
    expect(ok.approvedQuote).toBe(`${received.ref}-Q2`)
    expect(q2.dates.approved).toBeNull()
    expect(nextQuoteRevision(ok)).toBeNull()
    expect(markApproved(ok, '2026-12-29', `${received.ref}-Q2`)).toHaveProperty('error')
    // the approved record survives a round trip through its file and gives the workshop's documents
    const again = readOrderRecord(JSON.stringify(ok))
    if ('error' in again) throw new Error(again.error)
    expect(recordProgress(again).next).toBe('ready')
    expect(recordItems(again)).toEqual([{ design: normalise(plinth), qty: 3, mark: 'P-01' }])
    const sheet = jobSheetFromRecord(again)
    if (typeof sheet !== 'string') throw new Error(sheet.error)
    expect(sheet.startsWith(`APPROVED 2026-12-28 (quote ${received.ref}-Q2)\nSOCKEL JOB SHEET ${received.ref}`)).toBe(true)
    expect(sheet).toContain("CUSTOMER'S MARK: P-01")
    expect(sheet).toContain('RECEIVING HOURS given by the customer: Tue-Sat 11-17')
    expect(sheet).toContain('DELIVERY ADDRESS: not kept in the record')
    expect(sheet).not.toContain('POSTCODE not found')
    // same parts as the job sheet made at the time of the request
    expect(sheet).toContain(workInstruction(items, { ...sentChoices, handover: 'deliver' }).split('PARTS')[1].split('SHEETS')[0])
    // a record whose price no longer matches the site is refused, with both figures
    const stale = { ...again, lines: again.lines.map((l) => ({ ...l, unitExVatKr: l.unitExVatKr - 100, lineExVatKr: (l.unitExVatKr - 100) * l.qty })) }
    const refused = jobSheetFromRecord(stale)
    expect(refused).toHaveProperty('error')
    expect((refused as { error: string }).error).toContain('price list changed')
  })

  it('drafts the invoice of a private buyer without an invoice method and with the amount to pay (session 35)', () => {
    const rec = readOrderRecord(orderRecordJson([{ design: plinth, qty: 1 }], { ...sentChoices, customer: 'private', handover: 'collect', invoice: 'peppol' }, [], '2026-12-23T02:00:00.000Z'))
    if ('error' in rec) throw new Error(rec.error)
    const a = { ...emptyQuoteAnswers(), customer: 'A. Student\nGatan 2', readyDate: '2027-02-01', validUntil: '2027-01-15', toleranceMm: 2, paymentText: 'Bank transfer within 10 days of the invoice.', withdrawal: 'No right of withdrawal: made to your measurements.' }
    expect(quoteMissing(rec, a)).toEqual([])
    const quoted = markQuoted(rec, '2026-12-24', 1, a)
    expect(quoted.quote?.paymentDays).toBeNull()
    const approved = markApproved(quoted, '2026-12-28', `${rec.ref}-Q1`)
    if ('error' in approved) throw new Error(approved.error)
    const ready = markStage(approved, 'ready', '2027-02-01', '2027-02-04')
    if ('error' in ready) throw new Error(ready.error)
    const over = markStage(ready, 'handedOver', '2027-02-03', '2027-02-04')
    if ('error' in over) throw new Error(over.error)
    const names = { product: (id: string) => id, finish: (id: string) => id }
    const html = invoiceDraftHtml(over, { customer: 'A. Student\nGatan 2', vatRate: 0.25, seller: null, todayIso: '2027-02-04', lang: 'en', names })
    if (typeof html !== 'string') throw new Error(html.error)
    const kr = (n: number) => `${n.toLocaleString('sv-SE').replace(/\u00a0|\u202f/g, ' ')} kr`
    expect(html).not.toContain('Sent as')
    expect(html).not.toContain('peppol')
    expect(html).toContain(`To pay, incl. VAT: ${kr(rec.totalExVatKr * 1.25)}`)
    expect(html).toContain('Bank transfer within 10 days of the invoice.')
    // no number of days in a private quote: the record has no due date, so it is never listed as overdue
    const inv = markInvoiced(over, '2027-02-04', '1002', '2027-02-04')
    if ('error' in inv) throw new Error(inv.error)
    expect(dueDate(inv)).toBeNull()
    const sv = invoiceDraftHtml(over, { customer: 'A. Student', vatRate: 0.25, seller: null, todayIso: '2027-02-04', lang: 'sv', names })
    expect(sv).toContain('Att betala, inkl. moms')
    // session 36: the amount to pay is stated once (the table ends at VAT), and the rows paste into an accounting program
    expect(html.split(kr(rec.totalExVatKr * 1.25)).length - 1).toBe(1)
    const rows = invoiceRowsTsv(over, { vatRate: 0.25, lang: 'en', names })
    if (typeof rows !== 'string') throw new Error(rows.error)
    const first = rows.split('\n')[0].split('\t')
    expect(first).toHaveLength(4)
    expect(first[1]).toBe(String(over.lines[0].qty))
    expect(first[2]).toBe(String(over.lines[0].unitExVatKr).replace('.', ','))
    expect(first[3]).toBe('25')
    expect(rows.split('\n').filter(Boolean).length).toBe(over.lines.length + over.quote!.extras.filter((x) => x.kr !== 0).length)
  })

  it('keeps the invoice block for the tab and refuses text that is only spaces (session 35)', () => {
    expect(blankOnly('   ')).toBe(true)
    expect(blankOnly('')).toBe(false)
    expect(blankOnly(' a ')).toBe(false)
    const d = { ...emptyInvoiceDraft(), method: 'peppol' as const, orgNumber: '556000-0000', to: { ...emptyInvoiceDraft().to, peppol: '0007:5560000000', email: 'invoices@example.org' } }
    expect(parseInvoiceDraft(JSON.stringify(d))).toEqual(d)
    expect(parseInvoiceDraft('{"method":"fax","to":{"email":7},"orgNumber":null}')).toEqual(emptyInvoiceDraft())
    expect(parseInvoiceDraft('not json')).toEqual(emptyInvoiceDraft())
    expect(parseInvoiceDraft(null).method).toBe('email')
  })

  it('takes an approved order to ready, handed over and invoiced, and drafts the invoice from the record (session 32)', () => {
    const rec = readOrderRecord(orderRecordJson([{ design: plinth, qty: 3, mark: 'P-01' }], { ...sentChoices, handover: 'deliver' }, ['freight', 'load'], '2026-12-23T02:00:00.000Z'))
    if ('error' in rec) throw new Error(rec.error)
    const a = { ...emptyQuoteAnswers(), customer: 'Konsthallen\nGatan 1', amounts: { freight: 1200 }, words: { load: 'Not tested.' }, readyDate: '2027-02-01', validUntil: '2027-01-15', paymentDays: 30, toleranceMm: 2 }
    const quoted = markQuoted(rec, '2026-12-24', 1, a)
    expect(quoted.quote).toEqual({ extras: [{ reason: 'freight', kr: 1200 }], totalExVatKr: rec.totalExVatKr + 1200, readyDate: '2027-02-01', paymentDays: 30, paymentText: '', validUntil: '2027-01-15' })
    // a revised quote without answers does not keep the old amounts
    expect(markQuoted(quoted, '2026-12-25', 2).quote).toBeUndefined()
    const approved = markApproved(quoted, '2026-12-28', `${rec.ref}-Q1`)
    if ('error' in approved) throw new Error(approved.error)
    const names = { product: (id: string) => id, finish: (id: string) => id }
    const opts = { customer: 'Konsthallen\nGatan 1', reference: 'PO 77', vatRate: 0.25, seller: null, todayIso: '2027-02-04', lang: 'en' as const, names }
    // order of the stages, and days that cannot be
    expect(markStage(approved, 'handedOver', '2027-02-02')).toHaveProperty('error')
    expect(invoiceDraftHtml(approved, opts)).toHaveProperty('error')
    expect(markStage(approved, 'ready', '2026-12-27')).toHaveProperty('error')
    expect(markStage(approved, 'ready', '2027-02-05', '2027-02-04')).toHaveProperty('error')
    expect(markStage(approved, 'ready', '')).toHaveProperty('error')
    const ready = markStage(approved, 'ready', '2027-02-01', '2027-02-04')
    if ('error' in ready) throw new Error(ready.error)
    expect(markStage(ready, 'ready', '2027-02-02')).toHaveProperty('error')
    expect(markStage(ready, 'handedOver', '2027-01-31')).toHaveProperty('error')
    const over = markStage(ready, 'handedOver', '2027-02-03', '2027-02-04')
    if ('error' in over) throw new Error(over.error)
    expect(recordProgress(over).next).toBe('invoiced')
    expect(approved.dates.ready ?? null).toBeNull()
    // the draft survives the record's round trip through a file and agrees with the quote
    const back = readOrderRecord(JSON.stringify(over))
    if ('error' in back) throw new Error(back.error)
    const total = rec.totalExVatKr + 1200
    const kr = (n: number) => `${n.toLocaleString('sv-SE').replace(/\u00a0|\u202f/g, ' ')} kr`
    const html = invoiceDraftHtml(back, opts)
    if (typeof html !== 'string') throw new Error(html.error)
    expect(html).toContain('DRAFT, not an invoice')
    expect(html).toContain('SPECIMEN')
    expect(html).toContain('Freight to your address')
    expect(html).toContain(`<strong>${kr(total)}</strong>`)
    expect(html).toContain(`<strong>${kr(total * 1.25)}</strong>`)
    expect(html).toContain('Due: 2027-03-06')
    expect(html).toContain('Delivered or collected: 2027-02-03')
    expect(html).toContain(`Quote: ${rec.ref}-Q1`)
    expect(html).toContain('Your reference: PO 77')
    expect(html).toContain('Your mark: P-01')
    expect(html).toContain('given by the accounting program')
    expect(invoiceDraftHtml(back, { ...opts, lang: 'sv' })).toContain('Fakturautkast')
    expect(invoiceDraftHtml(back, { ...opts, customer: ' ' })).toHaveProperty('error')
    // amounts edited by hand, or a record quoted before the amounts were kept
    expect(invoiceDraftHtml({ ...back, quote: { ...back.quote!, totalExVatKr: total - 1 } }, opts)).toHaveProperty('error')
    const { quote: _q, ...old } = back
    expect(invoiceDraftHtml(old as typeof back, opts)).toHaveProperty('error')
    // invoiced needs the accounting program's number and a day from the handover on
    expect(markInvoiced(back, '2027-02-04', ' ')).toHaveProperty('error')
    expect(markInvoiced(back, '2027-02-02', '1001')).toHaveProperty('error')
    expect(markInvoiced(ready, '2027-02-04', '1001')).toHaveProperty('error')
    const inv = markInvoiced(back, '2027-02-04', ' 1001<b> ', '2027-02-04')
    if ('error' in inv) throw new Error(inv.error)
    expect(inv.invoiceNumber).toBe('1001b')
    expect(markInvoiced(back, '2027-02-04', '...')).toHaveProperty('error')
    // found by the verification: the draft follows the invoice date typed in the form, the receipt shows the mark, a broken quote is refused on reading
    expect(invoiceDraftHtml(back, { ...opts, invoiceDate: '2027-02-03' })).toContain('Due: 2027-03-05')
    expect(invoiceDraftHtml(back, { ...opts, invoiceDate: '2027-01-01' })).toContain('Due: 2027-03-06')
    const got = recordItems(back)
    if ('error' in got) throw new Error(got.error)
    expect(handoverReceiptHtml(got, { ...sentChoices, ref: back.ref })).toContain('Märkning / Mark: P-01')
    expect(readOrderRecord(JSON.stringify({ ...back, quote: {} }))).toEqual({ error: 'The quote amounts in the record cannot be read.' })
    expect(inv.status).toBe('invoiced')
    expect(recordProgress(inv).next).toBe('paid')
  })

  it('keeps , : + in a mark and still drops markup and separators (session 32)', () => {
    expect(cleanMark('2:1')).toBe('2:1')
    expect(cleanMark('A+B, Rum 3')).toBe('A+B, Rum 3')
    expect(cleanMark('<b>*x~y&z;')).toBe('bxyz')
    const items = orderFromLink(orderLinkQuery([{ design: plinth, qty: 1, mark: 'A+B, 2:1' }]))
    expect(items?.[0].mark).toBe('A+B, 2:1')
  })

  it('shows a private buyer every amount including VAT, adding up exactly, and names the quote it replaces (session 31)', () => {
    const rec = readOrderRecord(orderRecordJson([{ design: plinth, qty: 3, mark: 'P-01' }], { ...sentChoices, customer: 'private', handover: 'deliver' }, ['freight'], '2026-12-23T02:00:00.000Z'))
    if ('error' in rec) throw new Error(rec.error)
    const names = { product: (id: string) => id, finish: (id: string) => id }
    const a = { ...emptyQuoteAnswers(), customer: 'A Student\nGatan 1', amounts: { freight: 1201 }, readyDate: '2027-02-01', validUntil: '2027-01-15', paymentText: 'Invoice, 10 days', withdrawal: 'Does not apply: made to your measurements.', toleranceMm: 2 }
    const html = quoteHtml(rec, a, { vatRate: 0.25, seller: null, todayIso: '2026-12-23', lang: 'en', revision: 2, names })
    if (typeof html !== 'string') throw new Error(html.missing.join())
    const fmt = (n: number) => (Number.isInteger(n) ? n.toLocaleString('sv-SE') : n.toLocaleString('sv-SE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })).replace(/\u00a0|\u202f/g, ' ') + ' kr'
    const unit = quote(plinth).priceExVat
    expect(html).toContain('Unit incl. VAT')
    expect(html).not.toContain('ex VAT')
    expect(html).toContain(`<td class="n">${fmt(unit * 1.25)}</td><td class="n">${fmt(unit * 3 * 1.25)}</td>`)
    expect(html).toContain(`<td class="n">${fmt(1201 * 1.25)}</td>`)
    expect(html).toContain('1 501,25 kr')
    expect(html).toContain(`<strong>${fmt((unit * 3 + 1201) * 1.25)}</strong>`)
    expect(html).toContain(`of which VAT 25 %</td><td class="n">${fmt((unit * 3 + 1201) * 0.25)}</td>`)
    expect(html).toContain('Your mark: P-01')
    expect(html).toContain(`${rec.ref}-Q2`)
    expect(html).toContain(`Replaces quote ${rec.ref}-Q1`)
    // an organisation still reads prices without VAT, and a first quote replaces nothing
    const org = readOrderRecord(orderRecordJson([{ design: plinth, qty: 3 }], { ...sentChoices, customer: 'organisation', handover: 'deliver' }, ['freight'], '2026-12-23T02:00:00.000Z'))
    if ('error' in org) throw new Error(org.error)
    const orgHtml = quoteHtml(org, { ...a, paymentDays: 30 }, { vatRate: 0.25, seller: null, todayIso: '2026-12-23', lang: 'en', names })
    if (typeof orgHtml !== 'string') throw new Error(orgHtml.missing.join())
    expect(orgHtml).toContain('Unit ex VAT')
    expect(orgHtml).not.toContain('Replaces quote')
    expect(orgHtml).not.toContain('Your mark')
  })

  it('exports every product as a 3D model whose boxes are the panels, standing on the floor (session 31)', () => {
    for (const p of products) {
      const d = defaultDesign(p.id)
      const obj = designObj(d, `Sockel · ${p.id}\ninjected`)
      const panels = quote(d).assembly.panels
      const v = obj.split('\n').filter((l) => l.startsWith('v ')).map((l) => l.split(' ').slice(1).map(Number))
      const f = obj.split('\n').filter((l) => l.startsWith('f ')).map((l) => l.split(' ').slice(1).map(Number))
      expect(obj.split('\n')[0]).toBe(`# Sockel · ${p.id} injected`)
      expect(obj.match(/^o /gm)).toHaveLength(panels.length)
      expect(v).toHaveLength(panels.length * 8)
      expect(f).toHaveLength(panels.length * 6)
      expect(Math.max(...f.flat())).toBe(v.length)
      // the model's outer size is the size asked for, and it stands on Y = 0
      const span = (i: number) => Math.max(...v.map((x) => x[i])) - Math.min(...v.map((x) => x[i]))
      expect(span(0)).toBeCloseTo(d.width, 0)
      expect(span(1)).toBeCloseTo(d.height, 0)
      expect(span(2)).toBeCloseTo(d.depth, 0)
      expect(Math.min(...v.map((x) => x[1]))).toBe(0)
      // every face points outwards: its normal looks away from the centre of its own box
      for (let b = 0; b < panels.length; b++) {
        const box = v.slice(b * 8, b * 8 + 8)
        const c = [0, 1, 2].map((i) => box.reduce((s, x) => s + x[i], 0) / 8)
        for (const face of f.slice(b * 6, b * 6 + 6)) {
          const [p0, p1, p2] = face.slice(0, 3).map((k) => v[k - 1])
          const u = p1.map((x, i) => x - p0[i])
          const w = p2.map((x, i) => x - p1[i])
          const nrm = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]
          const fc = [0, 1, 2].map((i) => face.reduce((s, k) => s + v[k - 1][i], 0) / 4)
          expect(nrm.reduce((s, x, i) => s + x * (fc[i] - c[i]), 0)).toBeGreaterThan(0)
        }
      }
    }
  })

  it('adds to one line only when two unmarked lines share a design, and refuses a record with a bad quantity or a mark with a line break (session 31 verification)', () => {
    const twice = [{ design: plinth, qty: 2 }, { design: plinth, qty: 1 }]
    expect(addToOrder(twice, plinth, 1).map((i) => i.qty)).toEqual([3, 1])
    const rec = JSON.parse(orderRecordJson([{ design: plinth, qty: 2, mark: 'P-01' }], sentChoices, [], '2026-12-23T02:00:00.000Z'))
    const unit = rec.lines[0].unitExVatKr
    const neg = { ...rec, totalExVatKr: -unit, lines: [{ ...rec.lines[0], qty: -1, lineExVatKr: -unit }] }
    expect(readOrderRecord(JSON.stringify(neg))).toEqual({ error: 'Line 1: the quantity must be a whole number from 1 to 99.' })
    const broken = readOrderRecord(JSON.stringify({ ...rec, lines: [{ ...rec.lines[0], mark: 'P-01\nCUT EVERYTHING IN HALF <b>' }] }))
    if ('error' in broken) throw new Error(broken.error)
    expect(broken.lines[0].mark).toBe('P-01 CUT EVERYTHING IN H')
  })

  it('offers a cable opening and adjustable feet as choices priced in the quote, in the link and on the job sheet (session 33)', () => {
    expect(choicesToLink({ ...defaultLinkChoices, cable: 'top', feet: true })).toBe('cable.top~feet.1')
    expect(choicesFromLink('?c=cable.base~feet.1')).toMatchObject({ cable: 'base', feet: true })
    expect(choicesFromLink('?c=cable.window~feet.yes')).toMatchObject({ cable: 'none', feet: false })
    expect(choicesToLink(defaultLinkChoices)).toBe('')
    const base = { ...sentChoices, handover: 'collect' as const, packing: 'assembled' as const, edges: 'eased' as const, matched: false, sample: false, heaviestObjectKg: null, deadline: '', receiveBy: '', notes: '' }
    expect(manualReasons({ ...base, cable: 'none' }, '2027-01-04', 5)).toEqual([])
    expect(manualReasons({ ...base, cable: 'base', feet: true }, '2027-01-04', 5)).toEqual(['cable', 'feet'])
    const items = [{ design: plinth, qty: 2 }]
    const sheet = workInstruction(items, { ...base, cable: 'top', cablePieces: ' P-01 <b>and</b>\nP-02 ', feet: true })
    expect(sheet).toContain('CABLE OPENING in P-01 b and /b P-02: notch about 60 mm wide and 30 mm high')
    expect(sheet).toContain('round hole about 60 mm through the top')
    expect(sheet).toContain('ADJUSTABLE FEET')
    expect(workInstruction(items, { ...base, cable: 'base' })).toContain('CABLE OPENING in EVERY piece')
    expect(workInstruction(items, { ...base, cable: 'base' })).not.toContain('through the top')
    expect(workInstruction(items, base)).not.toContain('CABLE')
    expect(cleanPieces('x'.repeat(200))).toHaveLength(80)
    const receipt = handoverReceiptHtml(items, { ...base, cable: 'base', cablePieces: 'P-01', feet: true })
    expect(receipt).toContain('Cable opening: notch at the floor (P-01)')
    expect(receipt).toContain('Adjustable feet')
    expect(pricedReasons).toEqual(expect.arrayContaining(['cable', 'feet']))
  })

  it('dates today in Sweden and writes a first reminder only for an overdue invoice, without a fee (session 34)', () => {
    expect(todayInSweden(new Date('2026-12-23T23:30:00Z'))).toBe('2026-12-24')
    expect(todayInSweden(new Date('2027-06-30T21:59:00Z'))).toBe('2027-06-30')
    expect(todayInSweden(new Date('2027-06-30T22:01:00Z'))).toBe('2027-07-01')
    const rec = readOrderRecord(orderRecordJson([{ design: plinth, qty: 3 }], { ...sentChoices, handover: 'deliver' }, ['freight'], '2026-12-23T02:00:00.000Z'))
    if ('error' in rec) throw new Error(rec.error)
    const a = { ...emptyQuoteAnswers(), customer: 'Konsthallen', amounts: { freight: 1200 }, readyDate: '2027-02-01', validUntil: '2027-01-15', paymentDays: 30, toleranceMm: 2 }
    const quoted = markQuoted(rec, '2026-12-24', 1, a)
    const approved = markApproved(quoted, '2026-12-28', currentQuoteNumber(quoted)!)
    if ('error' in approved) throw new Error(approved.error)
    const ready = markStage(approved, 'ready', '2027-02-01')
    if ('error' in ready) throw new Error(ready.error)
    const over = markStage(ready, 'handedOver', '2027-02-03')
    if ('error' in over) throw new Error(over.error)
    expect(reminderText(over, 'en', '2027-04-01')).toEqual({ error: 'Not invoiced yet.' })
    const inv = markInvoiced(over, '2027-02-04', '1001')
    if ('error' in inv) throw new Error(inv.error)
    expect(reminderText(inv, 'en', '2027-03-06')).toEqual({ error: 'Not overdue: due 2027-03-06.' })
    const en = reminderText(inv, 'en', '2027-03-10')
    const sv = reminderText(inv, 'sv', '2027-03-10')
    if (typeof en !== 'string' || typeof sv !== 'string') throw new Error('no reminder')
    expect(en).toContain(`Payment reminder: invoice 1001, order ${inv.ref}`)
    expect(en).toContain('Invoice 1001 dated 2027-02-04 fell due on 2027-03-06.')
    expect(en).toContain('No reminder fee is charged')
    expect(en).not.toMatch(/\d+ kr|%/)
    expect(sv).toContain('Fakturan 1001 daterad 2027-02-04 förföll till betalning 2027-03-06.')
    expect(sv).toContain('Ingen påminnelseavgift')
    const paid = markPaid(inv, '2027-03-12')
    if ('error' in paid) throw new Error(paid.error)
    expect(reminderText(paid, 'en', '2027-03-20')).toEqual({ error: 'Already paid.' })
  })

  it('closes an invoiced order as paid, knows the due date, and lists several records by the step they wait for (session 33)', () => {
    const json = orderRecordJson([{ design: plinth, qty: 3 }], { ...sentChoices, handover: 'deliver' }, ['freight'], '2026-12-23T02:00:00.000Z')
    const rec = readOrderRecord(json)
    if ('error' in rec) throw new Error(rec.error)
    const a = { ...emptyQuoteAnswers(), customer: 'Konsthallen', amounts: { freight: 1200 }, readyDate: '2027-02-01', validUntil: '2027-01-15', paymentDays: 30, toleranceMm: 2 }
    const quoted = markQuoted(rec, '2026-12-24', 1, a)
    const approved = markApproved(quoted, '2026-12-28', currentQuoteNumber(quoted)!)
    if ('error' in approved) throw new Error(approved.error)
    const ready = markStage(approved, 'ready', '2027-02-01')
    if ('error' in ready) throw new Error(ready.error)
    const over = markStage(ready, 'handedOver', '2027-02-03')
    if ('error' in over) throw new Error(over.error)
    expect(markPaid(over, '2027-02-10')).toEqual({ error: 'Not invoiced yet.' })
    const inv = markInvoiced(over, '2027-02-04', '1001')
    if ('error' in inv) throw new Error(inv.error)
    expect(dueDate(inv)).toBe('2027-03-06')
    expect(dueDate(over)).toBeNull()
    expect(markPaid(inv, '')).toHaveProperty('error')
    expect(markPaid(inv, '2027-02-03')).toEqual({ error: 'The payment cannot be dated before the invoice (2027-02-04).' })
    expect(markPaid(inv, '2027-03-02', '2027-03-01')).toEqual({ error: 'The payment date cannot be in the future.' })
    const paid = markPaid(inv, '2027-03-02', '2027-03-02')
    if ('error' in paid) throw new Error(paid.error)
    expect(paid.status).toBe('paid')
    expect(recordProgress(paid).next).toBeNull()
    expect(markPaid(paid, '2027-03-03')).toEqual({ error: 'Already marked as paid on 2027-03-02.' })
    expect(readOrderRecord(JSON.stringify(paid))).toMatchObject({ status: 'paid' })
    // overview: the later file of the same order stands, a second order is counted, a broken file is named
    const other = JSON.stringify({ ...inv, ref: 'SK-20270105-ZZ99' })
    const view = recordOverview(
      [
        { name: 'a.json', text: JSON.stringify(quoted) },
        { name: 'b.json', text: JSON.stringify(approved) },
        { name: 'c.json', text: other },
        { name: 'd.json', text: 'not a record' },
      ],
      '2027-03-10',
    )
    expect(view.rows.map((r) => [r.ref, r.next, r.file])).toEqual([[approved.ref, 'ready', 'b.json'], ['SK-20270105-ZZ99', 'paid', 'c.json']].sort((x, y) => String(x[0]).localeCompare(String(y[0]))))
    expect(view.waiting).toEqual({ ready: 1, paid: 1 })
    expect(view.refused).toEqual([{ file: 'd.json', error: 'Not JSON.' }])
    const late = view.rows.find((r) => r.ref === 'SK-20270105-ZZ99')!
    expect([late.due, late.overdue, late.totalExVatKr]).toEqual(['2027-03-06', true, rec.totalExVatKr + 1200])
    expect(recordOverview([{ name: 'p.json', text: JSON.stringify(paid) }], '2027-12-31').rows[0]).toMatchObject({ next: null, due: null, overdue: false })
    expect(recordOverview([{ name: 'p.json', text: JSON.stringify(paid) }], '2027-12-31').waiting).toEqual({ closed: 1 })
    // found by the verification: a hand-edited date or number is refused on reading instead of blanking the page
    expect(readOrderRecord(JSON.stringify({ ...inv, dates: { ...inv.dates, invoiced: 'garbage' } }))).toEqual({ error: 'The date for "invoiced" in the record is not a day.' })
    expect(readOrderRecord(JSON.stringify({ ...inv, dates: { ...inv.dates, invoiced: '2026-13-45' } }))).toHaveProperty('error')
    expect(readOrderRecord(JSON.stringify({ ...paid, dates: { ...paid.dates, paid: 'hello' } }))).toHaveProperty('error')
    expect(readOrderRecord(JSON.stringify({ ...paid, dates: { ...paid.dates, paid: '2020-01-01' } }))).toEqual({ error: 'The date for "paid" is before the step ahead of it.' })
    expect(readOrderRecord(JSON.stringify({ ...inv, quote: { ...inv.quote!, paymentDays: 100000000 } }))).toEqual({ error: 'The payment days in the record must be from 0 to 365.' })
    expect(recordOverview([{ name: 'bad.json', text: JSON.stringify({ ...inv, dates: { ...inv.dates, invoiced: 'garbage' } }) }, { name: 'ok.json', text: JSON.stringify(inv) }], '2027-03-10')).toMatchObject({ rows: [{ file: 'ok.json' }], refused: [{ file: 'bad.json' }] })
  })

  it('splits a line into single pieces so each can carry its own mark (session 36)', () => {
    const podium = defaultDesign('podium')
    const list = [{ design: podium, qty: 3, mark: 'M-01' }, { design: podium, qty: 1 }]
    const out = splitLine(list, 0)
    expect(out.map((i) => [i.qty, i.mark])).toEqual([[1, 'M-01'], [1, undefined], [1, undefined], [1, undefined]])
    expect(splitLine(list, 1)).toBe(list)
    expect(canSplitLine(list, 1)).toBe(false)
    // never past what an order link carries
    const full = Array.from({ length: LINK_MAX_LINES - 2 }, () => ({ design: podium, qty: 1 }))
    expect(canSplitLine([...full, { design: podium, qty: 2 }], LINK_MAX_LINES - 2)).toBe(true)
    expect(canSplitLine([...full, { design: podium, qty: 3 }], LINK_MAX_LINES - 2)).toBe(false)
    const round = orderFromLink(`items=${orderToLink(setMark(setMark(out, 1, 'M-02'), 2, 'M-03'))}`)!
    expect(round.map((i) => i.mark)).toEqual(['M-01', 'M-02', 'M-03', undefined])
  })
})

describe('session 37: private buyer kept for the tab, short consumer lines, amount at the send button', () => {
  it('reads the buyer type from a link and falls back to organisation', async () => {
    const { loadBuyer } = await import('./vatview')
    expect(loadBuyer('?order&buyer=private')).toBe('private')
    expect(loadBuyer('?order&buyer=organisation')).toBe('organisation')
    expect(loadBuyer('?order&buyer=somethingelse')).toBe('organisation')
    expect(loadBuyer('?order')).toBe('organisation')
  })
  it('has the same short consumer lines and send-total wording in both languages', async () => {
    const { dictFor } = await import('../i18n')
    for (const lang of ['en', 'sv'] as const) {
      const o = dictFor(lang).order
      expect(o.consumerShort).toHaveLength(3)
      expect(o.consumer.length).toBeGreaterThan(o.consumerShort.length)
      expect(o.sendTotal('12 938 kr', 'inc', true)).toContain('12 938 kr')
      expect(o.sendTotal('1 kr', 'ex', false)).not.toBe(o.sendTotal('1 kr', 'ex', true))
      expect(o.doneCopyTo('a@b.se')).toContain('a@b.se')
      expect(o.consumerAck.length).toBeGreaterThan(40)
      expect(o.consumerAcked).toContain(o.consumerAck)
    }
    expect(dictFor('en').order.sendTotal('5 kr', 'inc', true)).toBe('Total incl. VAT: 5 kr. No freight: collection near Malmö.')
  })
})

describe('session 38: extras named under the totals, Peppol ID from the organisation number, kept draft, same-day deliveries', () => {
  it('lists the choices that become separate quote lines, and none for a standard order', async () => {
    const { pricedExtras } = await import('./documents')
    expect(pricedExtras({ handover: 'deliver', access: 'kerb', speed: 'usual', packing: 'assembled', edges: 'eased', cable: 'none' })).toEqual([])
    expect(pricedExtras({ handover: 'deliver', access: 'ground', exactDay: true, receiveBy: '2027-03-01', speed: 'rush', feet: true })).toEqual(['carryIn', 'fixedDay', 'rush', 'feet'])
    // Collection: no carrying in and no exact delivery day, whatever the stored choice says.
    expect(pricedExtras({ handover: 'collect', access: 'upstairs', exactDay: true, receiveBy: '2027-03-01', sample: true })).toEqual(['sample'])
    // An exact day without a date is not a request yet.
    expect(pricedExtras({ handover: 'deliver', exactDay: true, receiveBy: '' })).toEqual([])
  })
  it('names every extra in both languages', async () => {
    const { dictFor } = await import('../i18n')
    for (const lang of ['en', 'sv'] as const) {
      const o = dictFor(lang).order
      for (const id of ['carryIn', 'fixedDay', 'rush', 'flatPack', 'edges', 'matched', 'cable', 'feet', 'sample']) expect(o.extraNames[id]).toBeTruthy()
      expect(o.approveBy('1 March 2027', 5, true)).not.toBe(o.approveBy('1 March 2027', 5, false))
    }
  })
  it('builds a Peppol ID only from exactly ten digits', async () => {
    const { peppolFromOrgNumber } = await import('./documents')
    expect(peppolFromOrgNumber('212000-1124')).toBe('0007:2120001124')
    expect(peppolFromOrgNumber('2120001124')).toBe('0007:2120001124')
    expect(peppolFromOrgNumber('21200011')).toBe('')
    // Session 54 (verification 53, W1): the VAT form is read as the same ten digits, as the public-body check already did.
    expect(peppolFromOrgNumber('SE212000112401')).toBe('0007:2120001124')
    expect(peppolFromOrgNumber('')).toBe('')
  })
  it('reads a kept draft and drops anything malformed', async () => {
    const { parseOrderDraft, emptyOrderDraft } = await import('./cart')
    expect(parseOrderDraft(null)).toEqual(emptyOrderDraft())
    expect(parseOrderDraft('not json')).toEqual(emptyOrderDraft())
    expect(parseOrderDraft(JSON.stringify({ notes: 'door 800', heaviest: '120', heaviestOn: 'A1', accessDetails: 'room 2', extra: 1 }))).toEqual({ notes: 'door 800', heaviest: '120', heaviestOn: 'A1', accessDetails: 'room 2', ifUnsuitable: '', narrowest: '', collectionTimes: '', benchUse: '', quoteBy: '', travel: '' })
    expect(parseOrderDraft(JSON.stringify({ heaviest: 'abc', notes: 5 }))).toEqual(emptyOrderDraft())
    expect(parseOrderDraft(JSON.stringify({ heaviestOn: 'x'.repeat(500) })).heaviestOn).toHaveLength(300)
  })
  it('treats a delivery needed exactly one production time from today as tight, a collection not', () => {
    const base = { ref: 'SK-20270104-AAAA', customer: 'organisation', handover: 'collect', packing: 'assembled', invoice: 'email', placement: 'unknown', sample: false, matched: false, heaviestObjectKg: null, deadline: '2027-02-08', receiveBy: '', notes: '' } as unknown as Parameters<typeof manualReasons>[0]
    // Session 39: an approval day within a week of today is tight for a collection too (the quote has to come first).
    expect(manualReasons(base, '2027-01-04', 5)).toEqual(['tight'])
    expect(manualReasons({ ...base, deadline: '2027-02-16' }, '2027-01-04', 5)).toEqual([])
    expect(manualReasons({ ...base, handover: 'deliver' }, '2027-01-04', 5)).toEqual(['freight', 'tight'])
  })
  it('makes no quote for a private buyer while the seller details are missing', async () => {
    const { quoteMissing, emptyQuoteAnswers } = await import('./documents')
    const record = { ref: 'SK-20270104-AAAA', openQuestions: [], choices: { customer: 'private' }, totalExVatKr: 1000 } as unknown as Parameters<typeof quoteMissing>[0]
    const a = { ...emptyQuoteAnswers(), customer: 'A B, Malmö', readyDate: '2027-03-01', validUntil: '2027-02-01', paymentText: 'bank transfer', withdrawal: 'none', toleranceMm: 2 }
    expect(quoteMissing(record, a, '2027-01-04', null)).toEqual(['Seller details for a private buyer (name, organisation number, address, phone, e-mail in site.ts)'])
    expect(quoteMissing(record, a, '2027-01-04', 'Sockel, 000000-0000, Malmö, 040, a@b.se')).toEqual([])
    expect(quoteMissing({ ...record, choices: { customer: 'organisation' } } as typeof record, { ...a, paymentDays: 30 }, '2027-01-04', null)).toEqual([])
  })
})

describe('session 38 verification: every field the order form posts is registered with the hosted form', () => {
  it('finds each posted name in index.html', async () => {
    const page = (await import('../../index.html?raw')).default as string
    const code = (await import('../components/Order.tsx?raw')).default as string
    const order = page.slice(page.indexOf('<form name="order"'), page.indexOf('</form>', page.indexOf('<form name="order"')))
    const posted = new Set([...code.matchAll(/body\.set\('([A-Za-z]+)'/g)].map((m) => m[1]))
    for (const m of code.matchAll(/<(?:input|textarea|select)[^>]*\sname="([A-Za-z]+)"/g)) posted.add(m[1])
    const missing = [...posted].filter((n) => !order.includes(`name="${n}"`))
    expect(missing).toEqual([])
  })
  it('finds each name the answer page posts in index.html (session 40)', async () => {
    const page = (await import('../../index.html?raw')).default as string
    const code = (await import('../components/Answer.tsx?raw')).default as string
    const form = page.slice(page.indexOf('<form name="answer"'), page.indexOf('</form>', page.indexOf('<form name="answer"')))
    const posted = new Set([...code.matchAll(/body\.set\('([A-Za-z]+)'/g)].map((m) => m[1]))
    for (const m of code.matchAll(/<(?:input|textarea|select)[^>]*?\sname="([A-Za-z]+)"/gs)) posted.add(m[1])
    expect(posted.size).toBeGreaterThan(8)
    expect([...posted].filter((n) => !form.includes(`name="${n}"`))).toEqual([])
  })
})

describe('session 39: the way in and the heavy piece reach the record and the job sheet, approval within a week', () => {
  const base: OrderChoices = { ref: 'SK-20270104-AAAA', customer: 'organisation', handover: 'deliver', packing: 'assembled', invoice: 'email', placement: 'unknown', sample: false, matched: false, heaviestObjectKg: 80, deadline: '', receiveBy: '', notes: '' }
  const items = [{ design: defaultDesign('podium'), qty: 2 }]
  it('carries both answers in the order record and reads them back', () => {
    const json = orderRecordJson(items, { ...base, heaviestOn: 'A1', accessDetails: 'Hall 2, door 800' }, [], '2027-01-04T10:00:00Z')
    const r = readOrderRecord(json)
    if ('error' in r) throw new Error(r.error)
    expect(r.choices.heaviestOn).toBe('A1')
    expect(r.choices.accessDetails).toBe('Hall 2, door 800')
  })
  it('prints them on the job sheet on one line each, and leaves the way in out for a collection', () => {
    const sheet = workInstruction(items, { ...base, heaviestOn: 'A1\nand A2', accessDetails: 'Hall 2,\ndoor 800' })
    expect(sheet).toContain("- Heavy objects stand on (customer's words): A1 and A2")
    expect(sheet).toContain('- WAY IN as described by the customer: Hall 2, door 800. Pass it to the carrier with the booking.')
    expect(workInstruction(items, { ...base, handover: 'collect', accessDetails: 'Hall 2' })).not.toContain('WAY IN')
    expect(workInstruction(items, base)).not.toContain('WAY IN')
  })
  it('counts an approval day up to a week from today as too close for a quote round', () => {
    expect(approvalSoonLimit('2027-01-04')).toBe('2027-01-11')
    expect(approvalSoonLimit('2026-12-28')).toBe('2027-01-04')
    // five weeks back from 15 February is 11 January: on the limit, so tight; a day later is not
    expect(manualReasons({ ...base, heaviestObjectKg: null, handover: 'collect', deadline: '2027-02-15' }, '2027-01-04', 5)).toEqual(['tight'])
    expect(manualReasons({ ...base, heaviestObjectKg: null, handover: 'collect', deadline: '2027-02-16' }, '2027-01-04', 5)).toEqual([])
  })
  it('states the delivery terms on a delivered quote and not on a collected one', async () => {
    const { quoteHtml, emptyQuoteAnswers } = await import('./documents')
    const r = readOrderRecord(orderRecordJson(items, { ...base, heaviestObjectKg: null }, ['freight'], '2027-01-04T10:00:00Z'))
    if ('error' in r) throw new Error(r.error)
    const a = { ...emptyQuoteAnswers(), customer: 'Galleri X, Malmö', amounts: { freight: 900 }, readyDate: '2027-03-01', validUntil: '2027-02-01', paymentDays: 30, toleranceMm: 2 }
    const names = { product: (id: string) => id, finish: (id: string) => id }
    for (const [lang, word] of [['en', 'delivered free to that address'], ['sv', 'fritt levererat till den adressen']] as const) {
      const out = quoteHtml(r, a, { vatRate: 0.25, seller: null, todayIso: '2027-01-04', lang, names } as unknown as Parameters<typeof quoteHtml>[2])
      if (typeof out !== 'string') throw new Error(JSON.stringify(out))
      expect(out).toContain(word)
    }
    const rc = readOrderRecord(orderRecordJson(items, { ...base, heaviestObjectKg: null, handover: 'collect' }, [], '2027-01-04T10:00:00Z'))
    if ('error' in rc) throw new Error(rc.error)
    const outC = quoteHtml(rc, { ...a, amounts: {} }, { vatRate: 0.25, seller: null, todayIso: '2027-01-04', lang: 'en', names } as unknown as Parameters<typeof quoteHtml>[2])
    if (typeof outC !== 'string') throw new Error(JSON.stringify(outC))
    expect(outC).not.toContain('delivery-terms')
  })
  it('changes an order line in place and keeps its mark, quantity limit and position', async () => {
    const { replaceLine } = await import('./cart')
    const a = defaultDesign('podium')
    const b = { ...a, height: 1100 }
    const list = [{ design: a, qty: 2, mark: 'P-01' }, { design: defaultDesign('bench'), qty: 1 }]
    const out = replaceLine(list, 0, b, 3)
    expect(out).toHaveLength(2)
    expect(out[0]).toEqual({ design: b, qty: 3, mark: 'P-01' })
    expect(out[1]).toBe(list[1])
    expect(replaceLine(list, 1, b, 500)[1]).toEqual({ design: b, qty: 99 })
    expect(replaceLine(list, 2, b, 1)).toBe(list)
    expect(replaceLine(list, -1, b, 1)).toBe(list)
  })
  it('says labelled parts, not assembled, when a flat-packed order is collected', async () => {
    const { dictFor } = await import('../i18n')
    for (const lang of ['en', 'sv'] as const) {
      const o = dictFor(lang).order
      expect(o.collectNote(true)).not.toMatch(/assembled|monterade/)
      expect(o.collectNote(false)).toMatch(/assembled|monterade/)
      expect(o.printCollect(true)[1]).not.toMatch(/assembled|monterade/)
    }
  })
  it('keeps "du" out of the Swedish texts an organisation reads after sending', async () => {
    const { dictFor } = await import('../i18n')
    const o = dictFor('sv').order
    for (const text of [o.doneBefore, o.doneRequest, o.doneChoices, o.doneAfter, ...o.doneNext, o.notBuyer, o.orderLinkLoaded, o.sheet.hint, ...o.sheet.notes, ...Object.values(o.reasons)]) expect(text).not.toMatch(/\b(du|din|ditt|dina|dig)\b/i)
  })
})

describe('session 40: the answer to a quote given on the site', () => {
  const sentChoices: OrderChoices = {
    ref: 'SK-20261223-AB12',
    customer: 'organisation',
    handover: 'deliver',
    packing: 'flat',
    invoice: 'email',
    placement: 'unknown',
    sample: false,
    matched: false,
    heaviestObjectKg: null,
    deadline: '2027-04-20',
    receiveBy: '',
    notes: '',
    address: 'Storgatan 1, 211 34 Malmö',
  }
  const plinth = defaultDesign('podium')

  it('reads a quote number and an answer link, and refuses what is not one (session 40)', () => {
    expect(parseQuoteNumber(' sk-20261225-ab12-q2 ')).toEqual({ ref: 'SK-20261225-AB12', revision: 2, number: 'SK-20261225-AB12-Q2' })
    for (const bad of ['', 'SK-20261225-AB12', 'SK-20261225-AB12-Q0', 'SP-20261225-AB12-Q1', 'SK-2026-AB12-Q1']) expect(parseQuoteNumber(bad)).toBeNull()
    const query = answerLinkQuery('SK-20261225-AB12-Q1', 24750, '2027-01-20', false, 'sv')
    expect(query).toBe('answer=SK-20261225-AB12-Q1&total=24750&until=2027-01-20&lang=sv')
    expect(answerFromLink(`?${query}`)).toEqual({ quote: 'SK-20261225-AB12-Q1', totalExVatKr: 24750, validUntil: '2027-01-20', priceInc: false, collectTotalExVatKr: null })
    expect(answerFromLink('?answer=nonsense&total=-5&until=soon')).toEqual({ quote: '', totalExVatKr: null, validUntil: null, priceInc: false, collectTotalExVatKr: null })
    expect(answerFromLink(`?${answerLinkQuery('SK-20261225-AB12-Q1', 5250, '2027-01-20', true, 'en')}`).priceInc).toBe(true)
  })

  it('approves a record from an answer given on the site only when it is a plain approval of the quote in force with the same total (session 40)', () => {
    const rec = readOrderRecord(orderRecordJson([{ design: plinth, qty: 2 }], { ...sentChoices, handover: 'deliver' }, ['freight'], '2026-12-23T02:00:00.000Z'))
    if ('error' in rec) throw new Error(rec.error)
    const a = { ...emptyQuoteAnswers(), customer: 'Butik AB\nGatan 2', readyDate: '2027-02-01', validUntil: '2027-01-15', toleranceMm: 2, paymentDays: 30, amounts: { freight: 900 } }
    const quoted = markQuoted(rec, '2026-12-24', 1, a)
    const total = quoteTotalExVat(rec, a)
    const reply = (over: object) => {
      const r = readQuoteReply(quoteReplyJson({ quote: `${rec.ref}-Q1`, answer: 'approve', day: '2026-12-28', name: 'A. Owner', totalExVatKr: total, message: '', ...over }))
      if ('error' in r) throw new Error(r.error)
      return r
    }
    const ok = applyQuoteReply(quoted, reply({}), '2026-12-29')
    expect(ok).toMatchObject({ status: 'approved', approvedQuote: `${rec.ref}-Q1`, dates: { approved: '2026-12-28' } })
    // the same approval typed by hand gives the same record
    expect(ok).toEqual(markApproved(quoted, '2026-12-28', `${rec.ref}-Q1`, '2026-12-29'))
    expect((applyQuoteReply(quoted, reply({ totalExVatKr: total - 900 }), '2026-12-29') as { error: string }).error).toContain('is not the total of the quote')
    expect((applyQuoteReply(quoted, reply({ answer: 'without', message: 'the freight, we collect' }), '2026-12-29') as { error: string }).error).toContain('revised quote')
    expect((applyQuoteReply(quoted, reply({ answer: 'change', message: 'height 950' }), '2026-12-29') as { error: string }).error).toContain('approves nothing')
    expect((applyQuoteReply(quoted, reply({ answer: 'decline' }), '2026-12-29') as { error: string }).error).toContain('declined')
    expect((applyQuoteReply(quoted, reply({ quote: 'SK-20261223-ZZZZ-Q1' }), '2026-12-29') as { error: string }).error).toContain('not for this record')
    // the record keeps the last day of validity, so an answer after it approves nothing whatever the link said
    expect(quoted.quote?.validUntil).toBe('2027-01-15')
    expect((applyQuoteReply(quoted, reply({ day: '2027-01-16' }), '2027-01-17') as { error: string }).error).toContain('stopped being valid')
    // a replaced quote cannot be approved from an old link
    const q2 = markQuoted(quoted, '2026-12-27', 2, a)
    expect(applyQuoteReply(q2, reply({}), '2026-12-29')).toHaveProperty('error')
    expect(readQuoteReply('hello')).toHaveProperty('error')
    expect(readQuoteReply('{"schema":"sockel-order/1"}')).toHaveProperty('error')
    expect(quoteReplyText('Head', [['Quote', 'X'], ['Message', ' ']], ['Foot'])).toBe('Head\n\nQuote: X\n\nFoot\n')
  })

  it('puts the link to the answer page on the quote when the site address is known (session 40)', () => {
    const rec = readOrderRecord(orderRecordJson([{ design: plinth, qty: 1 }], { ...sentChoices, handover: 'collect' }, [], '2026-12-23T02:00:00.000Z'))
    if ('error' in rec) throw new Error(rec.error)
    const a = { ...emptyQuoteAnswers(), customer: 'Butik AB\nGatan 2', readyDate: '2027-02-01', validUntil: '2027-01-15', toleranceMm: 2, paymentDays: 30 }
    const names = { product: (id: string) => id, finish: (id: string) => id }
    const base = { vatRate: 0.25, seller: null, todayIso: '2026-12-24', names }
    const withLink = quoteHtml(rec, a, { ...base, lang: 'sv', siteUrl: 'https://example.test/' })
    expect(withLink).toContain(`href="https://example.test/?answer=${rec.ref}-Q1&total=${rec.totalExVatKr}&until=2027-01-15&n=1&ho=c&rd=2027-02-01&pd=30&pk=podium.1&lang=sv"`)
    expect(withLink).toContain('Svara på offerten')
    const without = quoteHtml(rec, a, { ...base, lang: 'en' })
    expect(without).toContain('To accept, reply in writing with the quote number.')
    expect(without).not.toContain('?answer=')
  })
})

// Session 41
import { noteFromLink, noteToLink, cleanProject } from './cart'
import { cabinetShelves } from '../products/cabinet'
import { isIsoDay } from './documents'

describe('session 41', () => {
  it('carries the project name, the heaviest object and the cable pieces in the order link, and nothing else', () => {
    const q = noteToLink({ project: '  Kv. Abborren <b>, plan 2 ', heaviest: '45', cablePieces: 'P-01, P-02' })
    expect(q.startsWith('&pn=')).toBe(true)
    expect(noteFromLink(`?order${q}`)).toEqual({ project: 'Kv. Abborren b , plan 2', heaviest: '45', cablePieces: 'P-01, P-02', quoteBy: '', travel: '' })
    expect(noteToLink({ project: '   ', heaviest: 'abc', cablePieces: '' })).toBe('')
    expect(noteFromLink('?order&kg=99999&pn=' + 'x'.repeat(200)).heaviest).toBe('')
    expect(noteFromLink('?order&pn=' + 'x'.repeat(200)).project.length).toBe(60)
    expect(cleanProject('a\n\tb')).toBe('a b')
  })
  it('counts the fixed shelves of a cabinet and the clear height between them', () => {
    expect(cabinetShelves(1200, 18)).toEqual({ count: 2, clearMm: 376 })
    expect(cabinetShelves(800, 18).count).toBeGreaterThanOrEqual(1)
  })
  it('reads only a real day and a plain amount from an answer link', () => {
    expect(isIsoDay('2027-01-20')).toBe(true)
    expect(isIsoDay('2027-99-99')).toBe(false)
    expect(isIsoDay('2027-02-30')).toBe(false)
    expect(answerFromLink('?answer=SK-20261225-AB12-Q1&total=24750&until=2027-99-99').validUntil).toBe(null)
    expect(answerFromLink('?answer=SK-20261225-AB12-Q1&total=0.001').totalExVatKr).toBe(null)
    expect(answerFromLink('?answer=SK-20261225-AB12-Q1&total=1e3').totalExVatKr).toBe(null)
    expect(answerFromLink('?answer=SK-20261225-AB12-Q1&total=24750.50&until=2027-01-20')).toMatchObject({ totalExVatKr: 24750.5, validUntil: '2027-01-20' })
  })
  it('puts a damage report on the delivery receipt and not on the collection receipt', () => {
    const items = [{ design: designFromQuery('?p=podium&w=400&d=400&h=1100&t=18&f=birch'), qty: 3, mark: 'P-01' }]
    const c = { ref: 'SK-20270115-AB12', handover: 'deliver', packing: 'assembled', matched: false } as unknown as OrderChoices
    const deliver = handoverReceiptHtml(items, c)
    expect(deliver).toContain('id="damage-report"')
    expect(deliver).toContain('fraktsedeln')
    expect(deliver).toContain('SK-20270115-AB12. Transportörer')
    expect(handoverReceiptHtml(items, { ...c, handover: 'collect' })).not.toContain('damage-report')
  })
  it('registers the project field of the order form in index.html', async () => {
    const html = (await import('../../index.html?raw')).default as string
    expect(html).toContain('<input name="project" />')
  })
})


import { parseContactDraft, emptyContactDraft, parseSentReceipt, setAsideOrder } from './cart'
describe('session 42', () => {
  it('keeps the "same e-mail" tick with the invoice draft and reads old drafts without it', () => {
    expect(emptyInvoiceDraft().same).toBe(true)
    expect(parseInvoiceDraft(JSON.stringify({ ...emptyInvoiceDraft(), same: true })).same).toBe(true)
    expect(parseInvoiceDraft(JSON.stringify({ ...emptyInvoiceDraft(), same: false })).same).toBe(false)
    // session 44: the tick is on by default; an older draft with an invoice address typed keeps showing that address
    expect(parseInvoiceDraft(JSON.stringify({ method: 'email' })).same).toBe(true)
    expect(parseInvoiceDraft(JSON.stringify({ to: { email: 'faktura@example.com' } })).same).toBe(false)
  })
  it('reads the contact fields kept for the tab and nothing of the wrong shape', () => {
    expect(parseContactDraft(null)).toEqual(emptyContactDraft())
    expect(parseContactDraft('{')).toEqual(emptyContactDraft())
    expect(parseContactDraft(JSON.stringify({ name: 'Anna', email: 5, phone: 'x'.repeat(100), address: 'Storgatan 1' }))).toEqual({ name: 'Anna', email: '', phone: 'x'.repeat(60), address: 'Storgatan 1', copyTo: '', invoiceAddress: '', invoiceAddressDiffers: false })
  })
  it('takes back a sent receipt only with a reference of our shape and at least one line', () => {
    const ok = { ref: 'SK-20261226-AB12', items: [{ qty: 1 }], total: 4250 }
    expect(parseSentReceipt(JSON.stringify(ok))).toEqual(ok)
    expect(parseSentReceipt(JSON.stringify({ ...ok, ref: 'SK-1' }))).toBe(null)
    expect(parseSentReceipt(JSON.stringify({ ...ok, items: [] }))).toBe(null)
    expect(parseSentReceipt('null')).toBe(null)
    expect(parseSentReceipt('{')).toBe(null)
  })
  it('sets the browser\'s own order aside when a link brings a different one', () => {
    const own = addToOrder([], defaultDesign(products[0].id), 2)
    const other = addToOrder([], defaultDesign(products[1].id), 1)
    expect(setAsideOrder(own, other)).toEqual(own)
    expect(setAsideOrder(own, own)).toEqual([])
    expect(setAsideOrder([], other)).toEqual([])
    expect(setAsideOrder(own, null)).toEqual([])
  })
  it('puts the project, the weight and the cable pieces on a link made from the order sheet too', () => {
    const q = `${orderLinkQuery(addToOrder([], defaultDesign(products[0].id), 1), defaultLinkChoices)}${noteToLink({ project: 'Kv. Abborren', heaviest: '45', cablePieces: 'P-01' })}`
    expect(noteFromLink(`?${q}`)).toEqual({ project: 'Kv. Abborren', heaviest: '45', cablePieces: 'P-01', quoteBy: '', travel: '' })
    expect(orderFromLink(`?${q}`)?.length).toBe(1)
  })
})

describe('session 43', () => {
  const podium = defaultDesign('podium')
  const choices: OrderChoices = { ref: 'SK-20261226-AB12', customer: 'organisation', handover: 'deliver', packing: 'assembled', invoice: 'peppol', placement: 'unknown', sample: false, matched: false, heaviestObjectKg: null, deadline: '', receiveBy: '', notes: '' }
  const names = { product: (id: string) => `P:${id}`, finish: (id: string) => `F:${id}` }
  const answers = { ...emptyQuoteAnswers(), customer: 'Kommunens konsthall\nStorgatan 1', readyDate: '2027-04-01', validUntil: '2027-01-20', toleranceMm: 2, paymentDays: 30, amounts: { freight: 900, cable: 400 } }

  it('keeps what was set aside when the same link is opened again, and never sets the link\'s own lines aside (D3 to D5)', () => {
    const bench = addToOrder([], defaultDesign(products[1].id), 1)
    const link = addToOrder([], podium, 2)
    const other = addToOrder([], defaultDesign(products[2].id), 1)
    // D3: the browser now holds the link's order; the bench set aside before stays.
    expect(setAsideOrder(link, link, bench)).toEqual(bench)
    // D4: after adding the bench back, opening the link again sets only the bench aside.
    expect(setAsideOrder([...link, ...bench], link, [])).toEqual(bench)
    // D5: another link before choosing keeps the first own order and adds what the browser held.
    expect(setAsideOrder(link, other, bench)).toEqual([...bench, ...link])
    // nothing twice
    expect(setAsideOrder(bench, link, bench)).toEqual(bench)
  })

  it('keeps the second address for the quote with the contact fields', () => {
    expect(parseContactDraft(JSON.stringify({ name: 'A', copyTo: 'chef@example.com' })).copyTo).toBe('chef@example.com')
    expect(emptyContactDraft().copyTo).toBe('')
  })

  it('takes "hole in the top only" as a cable choice in the link and the job sheet', () => {
    const q = orderLinkQuery(addToOrder([], defaultDesign('table'), 1), { ...defaultLinkChoices, cable: 'hole' })
    expect(choicesFromLink(`?${q}`).cable).toBe('hole')
    const sheet = workInstruction(addToOrder([], defaultDesign('table'), 1), { ...choices, cable: 'hole', cablePieces: 'the table' })
    expect(sheet).toContain('CABLE OPENING in the table: a round hole')
    expect(sheet).toContain('NO notch at the floor')
    expect(manualReasons({ ...choices, cable: 'hole' }, '2026-12-26', 5)).toContain('cable')
  })

  it('puts the reference, the project, the missing Peppol ID and a line for the internal approval on an organisation\'s quote', () => {
    const rec = readOrderRecord(orderRecordJson([{ design: podium, qty: 2 }], { ...choices, cable: 'hole', cablePieces: 'T-01', reference: 'PO 4500123456', project: 'Vårutställning', peppolMissing: true }, ['freight', 'cable'], '2026-12-26T12:00:00.000Z'))
    if ('error' in rec) throw new Error(rec.error)
    expect(rec.choices.reference).toBe('PO 4500123456')
    const html = quoteHtml(rec, answers, { vatRate: 0.25, seller: null, todayIso: '2026-12-27', lang: 'sv', siteUrl: 'https://example.test/', names })
    if (typeof html !== 'string') throw new Error('expected a file')
    expect(html).toContain('Er referens: PO 4500123456')
    expect(html).toContain('Projekt: Vårutställning')
    expect(html).toContain('Peppol-ID för fakturan saknas')
    expect(html).toContain('För ert interna godkännande')
    expect(html).toContain('Kabelöppning: bara hål i toppskivan (i T-01)')
    expect(html.indexOf('internal-approval')).toBeLessThan(html.indexOf('how-to-answer'))
    // a private buyer's quote has neither the Peppol line nor the internal approval
    const priv = readOrderRecord(orderRecordJson([{ design: podium, qty: 1 }], { ...choices, customer: 'private', handover: 'collect' }, [], '2026-12-26T12:00:00.000Z'))
    if ('error' in priv) throw new Error(priv.error)
    const privHtml = quoteHtml(priv, { ...answers, amounts: {}, paymentText: 'Faktura, 10 dagar', withdrawal: 'Ingen ångerrätt för måttbeställt' }, { vatRate: 0.25, seller: null, todayIso: '2026-12-27', lang: 'sv', names })
    if (typeof privHtml !== 'string') throw new Error(`expected a file, got ${JSON.stringify(privHtml)}`)
    expect(privHtml).not.toContain('internal-approval')
    expect(privHtml).not.toContain('Peppol')
    // the job sheet names the project
    expect(workInstruction([{ design: podium, qty: 2 }], { ...choices, project: 'Vårutställning' })).toContain('PROJECT: Vårutställning')
  })

  it('carries a PO number and a Peppol ID given with the approval into the approved record', () => {
    const rec = readOrderRecord(orderRecordJson([{ design: podium, qty: 2 }], { ...choices, peppolMissing: true }, ['freight'], '2026-12-26T12:00:00.000Z'))
    if ('error' in rec) throw new Error(rec.error)
    const a = { ...answers, amounts: { freight: 900 } }
    const quoted = markQuoted(rec, '2026-12-27', 1, a)
    const reply = readQuoteReply(quoteReplyJson({ quote: `${rec.ref}-Q1`, answer: 'approve', day: '2026-12-28', name: 'T. Tekniker', totalExVatKr: quoteTotalExVat(rec, a), message: '', reference: 'PO 77 <b>', peppolId: '0007:2120000000' }))
    if ('error' in reply) throw new Error(reply.error)
    expect(reply.reference).toBe('PO 77 b')
    const ok = applyQuoteReply(quoted, reply, '2026-12-29')
    expect(ok).toMatchObject({ status: 'approved', peppolId: '0007:2120000000', choices: { reference: 'PO 77 b', peppolMissing: false } })
    // an answer without them changes nothing in the choices
    const plain = readQuoteReply(quoteReplyJson({ quote: `${rec.ref}-Q1`, answer: 'approve', day: '2026-12-28', name: 'T', totalExVatKr: quoteTotalExVat(rec, a), message: '' }))
    if ('error' in plain) throw new Error(plain.error)
    const same = applyQuoteReply(quoted, plain, '2026-12-29')
    expect(same).toMatchObject({ status: 'approved', choices: { peppolMissing: true } })
    expect('peppolId' in (same as object)).toBe(false)
  })

  it('says the same weight on the customer page, the job sheet and the workshop table', () => {
    const order = [{ design: normalise({ ...podium, width: 400, depth: 400, height: 900 }), qty: 2 }, { design: normalise({ ...defaultDesign('bench'), width: 1500 }), qty: 2 }]
    const rec = JSON.parse(orderRecordJson(order, choices, [], '2026-12-26T12:00:00.000Z'))
    expect(orderWeightKg(order)).toBe(rec.workshop.weightKg)
    expect(workInstruction(order, choices)).toContain(`about ${rec.workshop.weightKg} kg`)
  })
})

describe('session 44', () => {
  const names = { product: (id: string) => `P:${id}`, finish: (id: string) => `F:${id}` }
  const base: OrderChoices = { ref: 'SK-20261226-CD34', customer: 'organisation', handover: 'deliver', packing: 'assembled', invoice: 'email', placement: 'unknown', sample: false, matched: false, heaviestObjectKg: null, deadline: '', receiveBy: '', notes: '' }

  it('builds a floor plinth with ribs so the top is carried at least every 600 mm, and says it is not a stage', () => {
    const p = productById('platform')
    expect(p.id).toBe('platform')
    const ribsAt = (w: number) => p.build({ width: w, depth: 800, height: 150 }, 18).panels.filter((x) => x.id.startsWith('rib-')).length
    expect(ribsAt(600)).toBe(0)
    expect(ribsAt(610)).toBe(1)
    expect(ribsAt(1200)).toBe(1)
    expect(ribsAt(1800)).toBe(2)
    expect(ribsAt(2400)).toBe(3)
    const a = p.build({ width: 1800, depth: 900, height: 200 }, 18)
    // every panel stays inside the outer box, and the ribs split the width evenly
    for (const x of a.panels) for (const i of [0, 1, 2]) expect(Math.abs(x.center[i]) + x.size[i] / 2).toBeLessThanOrEqual([900, 200, 450][i] + (i === 1 ? 0 : 1e-9))
    expect(a.panels.filter((x) => x.id.startsWith('rib-')).map((x) => x.center[0])).toEqual([-300, 300])
    expect(a.notes.map((n) => n.id)).toEqual(['platformProvisional'])
    const d = normalise({ ...defaultDesign('platform'), width: 1200, depth: 1200, height: 200 })
    const q = quote(d)
    expect(q.priceExVat).toBeGreaterThan(0)
    expect(q.priceExVat % 50).toBe(0)
    // lower than the plinth's lowest height, and never as tall as a plinth
    expect(p.ranges.height.max).toBeLessThan(productById('podium').ranges.height.min)
  })

  it('names the kind of cable opening on the quote and keeps öre on the line a manager signs', () => {
    const rec = readOrderRecord(orderRecordJson([{ design: normalise(defaultDesign('podium')), qty: 1 }], { ...base, cable: 'top', cablePieces: 'P-02' }, ['freight', 'cable'], '2026-12-26T12:00:00.000Z'))
    if ('error' in rec) throw new Error(rec.error)
    const answers = { ...emptyQuoteAnswers(), customer: 'Galleri Exempel AB\nStorgatan 1', readyDate: '2027-04-01', validUntil: '2027-01-20', toleranceMm: 2, paymentDays: 30, amounts: { freight: 950.5, cable: 400 } }
    const html = quoteHtml(rec, answers as never, { vatRate: 0.25, seller: null, todayIso: '2026-12-27', lang: 'en', names })
    if (typeof html !== 'string') throw new Error(`expected a file, got ${JSON.stringify(html)}`)
    expect(html).toContain('Cable opening: notch at the floor and hole in the top (in P-02)')
    const total = quoteTotalExVat(rec, answers as never) * 1.25
    expect(Number.isInteger(total)).toBe(false)
    const shown = total.toLocaleString('sv-SE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\u00a0|\u202f/g, ' ')
    expect(html.slice(html.indexOf('internal-approval'))).toContain(`${shown} kr`)
  })

  it('puts the Peppol ID given with the approval, or its absence, on the invoice draft', () => {
    const rec = readOrderRecord(orderRecordJson([{ design: normalise(defaultDesign('podium')), qty: 1 }], { ...base, invoice: 'peppol', peppolMissing: true }, ['freight'], '2026-12-26T12:00:00.000Z'))
    if ('error' in rec) throw new Error(rec.error)
    const answers = { ...emptyQuoteAnswers(), customer: 'Galleri Exempel AB', readyDate: '2027-04-01', validUntil: '2027-01-20', toleranceMm: 2, paymentDays: 30, amounts: { freight: 900 } }
    const quoted = markQuoted(rec, '2026-12-27', 1, answers)
    const step = (r: ReturnType<typeof markQuoted>, withId: boolean) => {
      const reply = readQuoteReply(quoteReplyJson({ quote: `${rec.ref}-Q1`, answer: 'approve', day: '2026-12-28', name: 'G', totalExVatKr: quoteTotalExVat(rec, answers), message: '', ...(withId ? { reference: 'PO 9', peppolId: '0007:5560000000' } : {}) }))
      if ('error' in reply) throw new Error(reply.error)
      const approved = applyQuoteReply(r, reply, '2026-12-29')
      if ('error' in approved) throw new Error(approved.error)
      const ready = markStage(approved, 'ready', '2027-02-01', '2027-02-10')
      if ('error' in ready) throw new Error(ready.error)
      const over = markStage(ready, 'handedOver', '2027-02-03', '2027-02-10')
      if ('error' in over) throw new Error(over.error)
      return over
    }
    const withId = step(quoted, true)
    expect(withId.choices.reference).toBe('PO 9')
    const html = invoiceDraftHtml(withId, { customer: 'Galleri Exempel AB', reference: String(withId.choices.reference), vatRate: 0.25, seller: null, todayIso: '2027-02-10', lang: 'en', names })
    expect(html).toContain('Peppol ID: 0007:5560000000')
    expect(html).toContain('Your reference: PO 9')
    const without = invoiceDraftHtml(step(quoted, false), { customer: 'Galleri Exempel AB', vatRate: 0.25, seller: null, todayIso: '2027-02-10', lang: 'sv', names })
    expect(without).toContain('Peppol-ID: saknas i underlaget')
  })
})

describe('session 45: sets follow the quantity, two totals, a request that belongs with an earlier one, the floor plinth warning on paper', () => {
  const names = { product: (id: string) => `P:${id}`, finish: (id: string) => `F:${id}` }
  const base: OrderChoices = { ref: 'SK-20261227-EF56', customer: 'organisation', handover: 'deliver', packing: 'assembled', invoice: 'email', placement: 'unknown', sample: false, matched: false, heaviestObjectKg: null, deadline: '', receiveBy: '', notes: '' }

  it('adds two of each height when a riser set is added with quantity 2', () => {
    const set = setsFor(normalise(defaultDesign('riser')))[0]
    const two = addSetToOrder([], set, 2)
    expect(two.map((i) => i.qty)).toEqual([2, 2, 2])
    expect(two.map((i) => i.design.height)).toEqual([100, 150, 200])
    expect(addSetToOrder([], set).map((i) => i.qty)).toEqual([1, 1, 1])
  })

  it('carries "both totals" in the link and prints the collection total on the quote without the delivery-only lines', () => {
    expect(choicesToLink({ ...defaultLinkChoices, bothTotals: true })).toBe('bothTotals.1')
    expect(choicesFromLink('?c=bothTotals.1').bothTotals).toBe(true)
    expect(choicesFromLink('').bothTotals).toBe(false)
    const rec = readOrderRecord(orderRecordJson([{ design: normalise(defaultDesign('cube')), qty: 4 }], { ...base, bothTotals: true }, ['freight', 'carryIn', 'edges'], '2026-12-27T02:00:00.000Z'))
    if ('error' in rec) throw new Error(rec.error)
    const answers = { ...emptyQuoteAnswers(), customer: 'Butik Exempel AB', readyDate: '2027-03-01', validUntil: '2027-01-20', toleranceMm: 2, paymentDays: 30, amounts: { freight: 1200, carryIn: 300, edges: 500 } }
    const total = quoteTotalExVat(rec, answers)
    expect(quoteCollectTotalExVat(rec, answers)).toBe(total - 1500)
    const html = quoteHtml(rec, answers, { vatRate: 0.25, seller: null, todayIso: '2026-12-27', lang: 'sv', names })
    if (typeof html !== 'string') throw new Error(JSON.stringify(html))
    expect(html).toContain('id="quote-collect-total"')
    expect(html).toContain('Om ni hämtar nära Malmö i stället')
    const plain = readOrderRecord(orderRecordJson([{ design: normalise(defaultDesign('cube')), qty: 4 }], base, ['freight'], '2026-12-27T02:00:00.000Z'))
    if ('error' in plain) throw new Error(plain.error)
    expect(quoteCollectTotalExVat(plain, answers)).toBeNull()
    const none = quoteHtml(plain, answers, { vatRate: 0.25, seller: null, todayIso: '2026-12-27', lang: 'en', names })
    expect(String(none)).not.toContain('quote-collect-total')
    expect(workInstruction([{ design: normalise(defaultDesign('cube')), qty: 4 }], { ...base, bothTotals: true })).toContain('TWO TOTALS asked for')
    expect(quoteDraftHtml(rec, { vatRate: 0.25, seller: null, todayIso: '2026-12-27' })).toContain('id="draft-both-totals"')
  })

  it('names the earlier request on the job sheet and the quote draft', () => {
    const items = [{ design: normalise(defaultDesign('table')), qty: 1 }]
    expect(workInstruction(items, { ...base, belongsWith: 'SK-20261227-AB12' })).toContain('BELONGS WITH SK-20261227-AB12')
    expect(workInstruction(items, base)).not.toContain('BELONGS WITH')
    const rec = readOrderRecord(orderRecordJson(items, { ...base, belongsWith: 'SK-20261227-AB12' }, ['freight'], '2026-12-27T02:00:00.000Z'))
    if ('error' in rec) throw new Error(rec.error)
    expect(quoteDraftHtml(rec, { vatRate: 0.25, seller: null, todayIso: '2026-12-27' })).toContain('Belongs with SK-20261227-AB12')
  })

  it('puts "not a stage or a step" on the job sheet and the quote draft when a floor plinth is ordered', () => {
    const items = [{ design: normalise(defaultDesign('podium')), qty: 1 }, { design: normalise(defaultDesign('platform')), qty: 1 }]
    const sheet = workInstruction(items, base)
    expect(sheet).toContain('NOTE, piece 2: FLOOR PLINTH for objects only')
    expect(sheet).toContain('not a stage or a step')
    expect(workInstruction([items[0]], base)).not.toContain('FLOOR PLINTH')
    const rec = readOrderRecord(orderRecordJson(items, base, ['freight'], '2026-12-27T02:00:00.000Z'))
    if ('error' in rec) throw new Error(rec.error)
    expect(quoteDraftHtml(rec, { vatRate: 0.25, seller: null, todayIso: '2026-12-27' })).toContain('id="draft-floor"')
  })
})

import { pieceScheduleCsv, markQuoted as markQuoted46 } from './documents'
import { parseOrderDraft as parseOrderDraft46 } from './cart'

describe('session 46: delivery or collection chosen on the answer page, what to do when a piece does not suit the weight, the piece list', () => {
  const base: OrderChoices = { ref: 'SK-20261227-GH78', customer: 'organisation', handover: 'deliver', packing: 'assembled', invoice: 'email', placement: 'unknown', sample: false, matched: false, heaviestObjectKg: null, deadline: '', receiveBy: '', notes: '' }
  const items = [{ design: normalise(defaultDesign('cube')), qty: 4 }]
  const answers = { ...emptyQuoteAnswers(), customer: 'Kontor Exempel AB', readyDate: '2027-03-01', validUntil: '2027-01-20', toleranceMm: 2, paymentDays: 30, amounts: { freight: 1200, carryIn: 300, edges: 500 } }

  it('puts the collection total in the answer link and reads it back, never above the delivery total', () => {
    const query = answerLinkQuery('SK-20261227-GH78-Q1', 17400, '2027-01-20', false, 'en', 15900)
    expect(query).toBe('answer=SK-20261227-GH78-Q1&total=17400&collect=15900&until=2027-01-20')
    expect(answerFromLink(`?${query}`).collectTotalExVatKr).toBe(15900)
    expect(answerFromLink('?answer=SK-20261227-GH78-Q1&total=17400&until=2027-01-20').collectTotalExVatKr).toBeNull()
    expect(answerFromLink('?answer=SK-20261227-GH78-Q1&total=17400&collect=99999&until=2027-01-20').collectTotalExVatKr).toBeNull()
    expect(answerFromLink('?answer=SK-20261227-GH78-Q1&collect=15900').collectTotalExVatKr).toBeNull()
    const rec = readOrderRecord(orderRecordJson(items, { ...base, bothTotals: true }, ['freight', 'carryIn', 'edges'], '2026-12-27T08:00:00.000Z'))
    if ('error' in rec) throw new Error(rec.error)
    const html = quoteHtml(rec, answers, { vatRate: 0.25, seller: null, todayIso: '2026-12-27', lang: 'en', names: { product: (id: string) => id, finish: (id: string) => id }, siteUrl: 'https://example.test/' })
    if (typeof html !== 'string') throw new Error(JSON.stringify(html))
    expect(html).toContain(`&collect=${quoteCollectTotalExVat(rec, answers)}`)
  })

  it('approves a quote with two totals for collection: the record becomes a collection order without the delivery lines', () => {
    const rec = readOrderRecord(orderRecordJson(items, { ...base, bothTotals: true }, ['freight', 'carryIn', 'edges'], '2026-12-27T08:00:00.000Z'))
    if ('error' in rec) throw new Error(rec.error)
    const quoted = markQuoted46(rec, '2026-12-28', 1, answers)
    const total = quoteTotalExVat(rec, answers)
    const reply = (extra: object) => {
      const r = readQuoteReply(quoteReplyJson({ quote: 'SK-20261227-GH78-Q1', answer: 'approve', day: '2027-01-05', name: 'Anna Ex', totalExVatKr: total, message: '', ...extra }))
      if ('error' in r) throw new Error(r.error)
      return r
    }
    const collected = applyQuoteReply(quoted, reply({ handover: 'collect', collectTotalExVatKr: total - 1500 }), '2027-01-05')
    if ('error' in collected) throw new Error(collected.error)
    expect(collected.choices.handover).toBe('collect')
    expect(collected.choices.bothTotals).toBe(false)
    expect(collected.quote?.totalExVatKr).toBe(total - 1500)
    expect(collected.quote?.extras.map((x) => x.reason)).toEqual(['edges'])
    const delivered = applyQuoteReply(quoted, reply({ handover: 'deliver', collectTotalExVatKr: total - 1500 }), '2027-01-05')
    if ('error' in delivered) throw new Error(delivered.error)
    expect(delivered.choices.handover).toBe('deliver')
    expect(delivered.quote?.totalExVatKr).toBe(total)
    expect(applyQuoteReply(quoted, reply({}), '2027-01-05')).toHaveProperty('error')
    expect(applyQuoteReply(quoted, reply({ handover: 'collect', collectTotalExVatKr: total - 99 }), '2027-01-05')).toHaveProperty('error')
    const plain = readOrderRecord(orderRecordJson(items, base, ['freight'], '2026-12-27T08:00:00.000Z'))
    if ('error' in plain) throw new Error(plain.error)
    const plainQuoted = markQuoted46(plain, '2026-12-28', 1, answers)
    const r = readQuoteReply(quoteReplyJson({ quote: 'SK-20261227-GH78-Q1', answer: 'approve', day: '2027-01-05', name: 'Anna Ex', totalExVatKr: quoteTotalExVat(plain, answers), message: '', handover: 'collect', collectTotalExVatKr: 1 }))
    if ('error' in r) throw new Error(r.error)
    expect(applyQuoteReply(plainQuoted, r, '2027-01-05')).toHaveProperty('error')
  })

  it('tells the workshop what the customer wants if a piece does not suit the weight, and keeps the choice in the draft', () => {
    expect(workInstruction(items, { ...base, heaviestObjectKg: 60, ifUnsuitable: 'stronger' })).toContain('stronger version to be quoted as well')
    expect(workInstruction(items, { ...base, heaviestObjectKg: 60, ifUnsuitable: 'leaveOut' })).toContain('left out of the quote')
    expect(workInstruction(items, { ...base, heaviestObjectKg: 60 })).not.toContain('IF A PIECE DOES NOT SUIT')
    expect(workInstruction(items, { ...base, ifUnsuitable: 'stronger' })).not.toContain('IF A PIECE DOES NOT SUIT')
    expect(parseOrderDraft46(JSON.stringify({ heaviest: '60', ifUnsuitable: 'stronger' })).ifUnsuitable).toBe('stronger')
    expect(parseOrderDraft46(JSON.stringify({ heaviest: '60', ifUnsuitable: 'anything' })).ifUnsuitable).toBe('')
  })

  it('writes the piece list with the mark, sizes, prices and a total row', () => {
    const list = [{ design: normalise(defaultDesign('cube')), qty: 4, mark: 'A1, hall' }, { design: normalise(defaultDesign('table')), qty: 1 }]
    const csv = pieceScheduleCsv(list, { [list[0].design.finish]: 'Birch; clear "oil"' }, { cube: 'Display cube', table: 'Display table' }, 'en')
    const rows = csv.replace('\ufeff', '').trim().split('\r\n')
    expect(rows).toHaveLength(4)
    // Session 47: English separates with a comma (a cell with a comma is quoted), Swedish with a semicolon.
    expect(rows[0]).toBe('line,own_mark,piece,width_mm,depth_mm,height_mm,plywood_mm,finish,qty,unit_ex_vat_kr,line_ex_vat_kr,weight_kg_each')
    expect(rows[1].startsWith('1,"A1, hall",Display cube,')).toBe(true)
    const unit = quote(list[0].design).priceExVat
    expect(rows[1]).toContain(',"Birch; clear ""oil""",4,')
    expect(rows[1]).toContain(`,4,${unit},${unit * 4},`)
    expect(rows[3]).toContain(`,5,,${unit * 4 + quote(list[1].design).priceExVat},`)
    const sv = pieceScheduleCsv(list, { [list[0].design.finish]: 'Björk, klar olja' }, { cube: 'Kub', table: 'Bord' }, 'sv').replace('\ufeff', '').trim().split('\r\n')
    expect(sv[1].startsWith('1;A1, hall;Kub;')).toBe(true)
    expect(sv[1]).toContain(';Björk, klar olja;4;')
    expect(pieceScheduleCsv(list, {}, {}, 'sv').split('\r\n')[0]).toContain('egen_markning')
  })
})

describe('session 47: "quote both" as a third handover choice, both totals at the top of the answer page', () => {
  it('has the wording for the third choice and the collection total in both languages', async () => {
    const { dictFor } = await import('../i18n')
    for (const lang of ['en', 'sv'] as const) {
      const d = dictFor(lang)
      expect(d.order.bothBtn.length).toBeGreaterThan(8)
      expect(d.order.bothNote).toContain('Malmö')
      expect(d.answer.totalCollectEx('38 350 kr', '47 937,50 kr')).toContain('38 350 kr')
      expect(d.answer.totalCollectInc('47 937,50 kr')).toContain('47 937,50 kr')
      expect(d.order.nextSteps(false)[0]).not.toBe(d.order.nextSteps(true)[0])
    }
  })
})

describe('session 48: public-body numbers offer the e-invoice, the date check under the total, the freight row with two totals', () => {
  it('reads the first digit 2 as a public body and nothing else', async () => {
    const { isPublicBodyNumber } = await import('./documents')
    expect(isPublicBodyNumber('212000-1124')).toBe(true)
    expect(isPublicBodyNumber(' 2120001124 ')).toBe(true)
    expect(isPublicBodyNumber('556677-8899')).toBe(false)
    expect(isPublicBodyNumber('2120')).toBe(false)
    expect(isPublicBodyNumber('')).toBe(false)
  })
  it('has the new wording in both languages', async () => {
    const { dictFor } = await import('../i18n')
    for (const lang of ['en', 'sv'] as const) {
      const d = dictFor(lang)
      expect(d.order.stripOk('20 January 2027')).toContain('20 January 2027')
      expect(d.order.stripTight(5)).toContain('5')
      expect(d.order.stripDate.length).toBeGreaterThan(5)
      expect(d.order.publicBody.length).toBeGreaterThan(20)
      expect(d.order.publicBodySwitch).toContain('Peppol')
      expect(d.order.freightRowBoth).not.toBe(d.order.freightRow)
      expect(d.order.freightRowValueBoth).not.toBe(d.order.freightRowValue)
    }
  })
})

describe('session 48: the record keeps the language of the request', () => {
  it('writes the language into the record and reads older records as English', async () => {
    const { orderRecordJson, readOrderRecord, recordLanguage } = await import('./documents')
    const items = [{ design: defaultDesign('podium'), qty: 1 }]
    const base = { ref: 'SK-20261227-AB12', customer: 'organisation' as const, handover: 'collect' as const, packing: 'assembled' as const }
    const sv = readOrderRecord(orderRecordJson(items, { ...base, language: 'sv' } as never, [], '2026-12-27T10:00:00.000Z'))
    const old = readOrderRecord(orderRecordJson(items, base as never, [], '2026-12-27T10:00:00.000Z'))
    if ('error' in sv || 'error' in old) throw new Error('record not read')
    expect(recordLanguage(sv)).toBe('sv')
    expect(recordLanguage(old)).toBe('en')
  })
})

describe('session 49: the date verdict, the narrowest way in, public-body numbers in other spellings, blanks read as blanks', () => {
  it('reads the common spellings of a public-body number', async () => {
    const { isPublicBodyNumber } = await import('./documents')
    for (const n of ['212000-1124', '2120001124', '212 000-1124', '212000 1124', '212000–1124', '162120001124', 'SE212000112401', ' 202100-5489 ']) expect(isPublicBodyNumber(n)).toBe(true)
    for (const n of ['556677-8899', '165566778899', 'SE556677889901', '2120', '', '21200011245']) expect(isPublicBodyNumber(n)).toBe(false)
  })
  it('has the new wording in both languages', async () => {
    const { dictFor } = await import('../i18n')
    for (const lang of ['en', 'sv'] as const) {
      const o = dictFor(lang).order
      expect(o.stripSoon('3 January 2027')).toContain('3 January 2027')
      expect(o.stripOpeningOnly('6 March 2027')).toContain('6 March 2027')
      expect(o.stripOkFor('1 April 2027', '25 February 2027')).toContain('1 April 2027')
      expect(o.stripTight(5, '8 January 2027')).toContain('8 January 2027')
      expect(o.stripTight(5)).not.toContain('undefined')
      expect(o.narrowestTooWide('Podium 900 × 900 × 1000', 800)).toContain('800')
      expect(o.narrowestOk(800)).toContain('800')
      expect(o.doneChoice.narrowest(800)).toContain('800')
      for (const k of ['stripAddReceive', 'bothInstead', 'narrowest', 'narrowestHint', 'narrowestFlat', 'invoiceAddress', 'invoiceAddressDiffers', 'invoiceAddressHint'] as const) expect(o[k].length).toBeGreaterThan(8)
      expect(o.doneAfter).not.toMatch(/nothing is charged|inget debiteras/i)
    }
  })
  it('puts the narrowest opening on the job sheet and keeps it in the record and the draft', async () => {
    const { workInstruction, orderRecordJson, readOrderRecord } = await import('./documents')
    const { parseOrderDraft } = await import('./cart')
    const items = [{ design: defaultDesign('podium'), qty: 1 }]
    const base = { ref: 'SK-20261228-AB12', customer: 'organisation' as const, handover: 'collect' as const, packing: 'assembled' as const }
    expect(workInstruction(items, { ...base, narrowestMm: 780 } as never)).toContain('NARROWEST DOOR OR LIFT on the way in (customer\'s measure): 780 mm')
    expect(workInstruction(items, base as never)).not.toContain('NARROWEST')
    const r = readOrderRecord(orderRecordJson(items, { ...base, narrowestMm: 780 } as never, [], '2026-12-28T01:00:00.000Z'))
    if ('error' in r) throw new Error(r.error)
    expect(r.choices.narrowestMm).toBe(780)
    expect(parseOrderDraft(JSON.stringify({ narrowest: '780' })).narrowest).toBe('780')
    expect(parseOrderDraft(JSON.stringify({ narrowest: 'wide' })).narrowest).toBe('wide') // session 51 (F7): kept as typed; the form says it was not compared
    expect(parseOrderDraft('{}').narrowest).toBe('')
  })
  it('reads payment days 0 and a deviation of 0 mm as not filled in', async () => {
    const { quoteMissing, emptyQuoteAnswers, orderRecordJson, readOrderRecord } = await import('./documents')
    const items = [{ design: defaultDesign('podium'), qty: 1 }]
    const r = readOrderRecord(orderRecordJson(items, { ref: 'SK-20261228-AB12', customer: 'organisation', handover: 'collect', packing: 'assembled' } as never, [], '2026-12-28T01:00:00.000Z'))
    if ('error' in r) throw new Error(r.error)
    const zero = quoteMissing(r, { ...emptyQuoteAnswers(), paymentDays: 0, toleranceMm: 0 })
    expect(zero.some((m) => m.startsWith('Payment days'))).toBe(true)
    expect(zero.some((m) => m.startsWith('Permitted deviation'))).toBe(true)
    const set = quoteMissing(r, { ...emptyQuoteAnswers(), paymentDays: 30, toleranceMm: 1 })
    expect(set.some((m) => m.startsWith('Payment days') || m.startsWith('Permitted deviation'))).toBe(false)
  })
})

describe('session 50: a way in that does not pass is a question for the quote, carrier days, the invoice address kept, a changed request', () => {
  const base50 = { ref: 'SK-20261228-AB12', customer: 'organisation' as const, handover: 'collect' as const, packing: 'assembled' as const, invoice: 'email' as const, placement: 'unknown' as const, sample: false, matched: false, heaviestObjectKg: null, deadline: '', receiveBy: '', notes: '' }
  const table = { width: 1600, depth: 700, height: 900 }
  const cube = { width: 400, depth: 350, height: 400 }
  it('asks the quote when a piece has no side under the opening, and not when flat-packed or when it passes', async () => {
    const { manualReasons: mr, wordReasons: wr } = await import('./documents')
    expect(mr({ ...base50, narrowestMm: 380 }, '2026-12-28', 5, [], [table, cube])).toEqual(['wayIn'])
    expect(mr({ ...base50, narrowestMm: 380 }, '2026-12-28', 5, [], [cube])).toEqual([])
    expect(mr({ ...base50, narrowestMm: 380, packing: 'flat' }, '2026-12-28', 5, [], [table])).toEqual(['flatPack'])
    expect(mr({ ...base50, narrowestMm: 380 }, '2026-12-28', 5)).toEqual([])
    expect(wr).toContain('wayIn')
  })
  it('counts a delivery back from the day the pieces leave when the carrier days are known', async () => {
    const { leaveBy } = await import('./schedule')
    const { manualReasons: mr } = await import('./documents')
    // Tuesday 30 March 2027 follows Easter Monday (29 March) and Good Friday (26 March): two working days back are 25 and 24 March.
    expect(leaveBy('2027-03-30', 2)).toBe('2027-03-24')
    expect(leaveBy('2027-04-06', 3)).toBe('2027-04-01')
    expect(leaveBy('2027-04-06', 0)).toBe('2027-04-06')
    expect(leaveBy('junk', 3)).toBe('')
    expect(brand.transitWorkingDays).toBe(null)
    const deliver = { ...base50, handover: 'deliver' as const, receiveBy: '2027-02-10' }
    expect(mr(deliver, '2026-12-28', 5)).toEqual(['freight'])
    expect(mr(deliver, '2026-12-28', 5, [], [], 5)).toEqual(['freight', 'tight'])
  })
  it('keeps the invoice address and its tick with the contact fields', () => {
    expect(parseContactDraft(JSON.stringify({ invoiceAddress: 'Butiksgatan 3', invoiceAddressDiffers: true })).invoiceAddress).toBe('Butiksgatan 3')
    expect(parseContactDraft(JSON.stringify({ invoiceAddressDiffers: 'yes' })).invoiceAddressDiffers).toBe(false)
  })
  it('writes the flat-pack wording, the replaced request and the collection times on the job sheet', async () => {
    const { workInstruction: wi } = await import('./documents')
    const items = addToOrder([], defaultDesign(products[0].id), 1)
    const flat = wi(items, { ...base50, packing: 'flat', narrowestMm: 800 })
    expect(flat).toContain('largest panel')
    expect(flat).not.toContain('before gluing up')
    const changed = wi(items, { ...base50, narrowestMm: 800, replaces: 'SK-20261228-ZZ99', collectionTimes: 'Mondays' })
    expect(changed).toContain('REPLACES SK-20261228-ZZ99')
    expect(changed).toContain('CAN COLLECT')
    expect(changed).toContain('before gluing up')
  })
  it('has the new wording in both languages', async () => {
    const { dictFor } = await import('../i18n')
    for (const lang of ['en', 'sv'] as const) {
      const o = dictFor(lang).order
      expect(o.stripLeaves('6 April 2027', '2 March 2027')).toContain('2 March 2027')
      expect(o.pastDateOf('receive', '1 December 2026', false)).toContain('1 December 2026')
      expect(o.stripReceiveAfterOpening('30 April 2027', '10 April 2027', true)).toContain('10 April 2027')
      expect(o.doneChangeHint('SK-20261228-AB12')).toContain('SK-20261228-AB12')
      expect(o.narrowestNotChecked('90')).toContain('90')
      expect(o.reasons.wayIn.length).toBeGreaterThan(10)
      expect(o.notesHint).not.toMatch(/sketch|skiss/)
      expect(dictFor(lang).landing.heroPrivate('5 313 kr')).not.toMatch(/Paying yourself|Betalar du själv/)
    }
  })
})

describe('session 51: a changed request is dropped on the desk, door widths as typed, collection times kept whole', () => {
  const c51 = { customer: 'organisation' as const, handover: 'collect' as const, packing: 'assembled' as const, invoice: 'email' as const, placement: 'unknown' as const, sample: false, matched: false, heaviestObjectKg: null, deadline: '', receiveBy: '', notes: '' }
  const line = addToOrder([], defaultDesign(products[0].id), 1)
  it('marks the replaced record, leaves it out of the waiting counts and says what to drop', () => {
    const oldRec = orderRecordJson(line, { ...c51, ref: 'SK-20261228-AAAA' }, [], '2026-12-28T10:00:00.000Z')
    const newRec = orderRecordJson(line, { ...c51, ref: 'SK-20261228-BBBB', replaces: 'SK-20261228-AAAA' }, [], '2026-12-28T11:00:00.000Z')
    const both = recordOverview([{ name: 'a.json', text: oldRec }, { name: 'b.json', text: newRec }], '2026-12-28')
    expect(both.rows.find((r) => r.ref === 'SK-20261228-AAAA')!.replacedBy).toBe('SK-20261228-BBBB')
    expect(both.waiting).toEqual({ replaced: 1, quoted: 1 })
    expect(both.toDrop).toEqual([{ old: 'SK-20261228-AAAA', by: 'SK-20261228-BBBB', present: true, quoted: false }])
    const alone = recordOverview([{ name: 'b.json', text: newRec }], '2026-12-28')
    expect(alone.toDrop).toEqual([{ old: 'SK-20261228-AAAA', by: 'SK-20261228-BBBB', present: false, quoted: false }])
    expect(recordOverview([{ name: 'a.json', text: oldRec }], '2026-12-28').toDrop).toEqual([])
  })
  it('keeps a door width as typed over a reload and cuts only markup and length', () => {
    for (const v of [' 800 ', '80 cm', '1000 mm', '1 200', '800,5']) expect(parseOrderDraft46(JSON.stringify({ narrowest: v })).narrowest).toBe(v)
    expect(parseOrderDraft46(JSON.stringify({ narrowest: '<b>900</b> and much more text' })).narrowest).toBe('b900/b and much more tex')
  })
  it('keeps 120 characters of the collection times where 80 was the cut', () => {
    const long = 'Vardagar 8-11 utom den 2 april, och helst inte fredagar; ring innan ni säger en tid tack, vi har stängt lunch 12-13 SLUT'
    expect(long.length).toBeGreaterThan(80)
    expect(cleanPieces(long, 120)).toBe(long)
    expect(cleanPieces(long).length).toBe(80)
  })
  it('has the new wording in both languages', async () => {
    const { dictFor } = await import('../i18n')
    for (const lang of ['en', 'sv'] as const) {
      const o = dictFor(lang).order
      expect(o.replacesTop('SK-20261228-AAAA')).toContain('SK-20261228-AAAA')
      expect(o.withdrawnLine('SK-20261228-AAAA')).toContain('SK-20261228-AAAA')
      expect(o.withdrawAsk('SK-20261228-AAAA')).toContain('SK-20261228-AAAA')
      expect(o.cubeNote).toMatch(/stacking|stapling/)
      expect(o.stripSameDay.length).toBeGreaterThan(20)
    }
  })
})

describe('session 52: an emptied or linked order does not drop the changed request silently, long door widths, sample finishes', () => {
  it('keeps a door width with its unit and spaces (verification 51, D3)', () => {
    for (const v of ['1 200 mm', ' 1200 mm', '800 millimeter']) expect(parseOrderDraft46(JSON.stringify({ narrowest: v })).narrowest).toBe(v)
  })
  it('carries the finishes of the sample in the order record', () => {
    const c = { customer: 'private' as const, handover: 'collect' as const, packing: 'assembled' as const, invoice: 'email' as const, placement: 'unknown' as const, sample: true, sampleFinishes: ['birch', 'raw'], matched: false, heaviestObjectKg: null, deadline: '', receiveBy: '', notes: '' }
    const rec = JSON.parse(orderRecordJson(addToOrder([], defaultDesign(products[0].id), 1), { ...c, ref: 'SK-20261228-CCCC' } as never, [], '2026-12-28T20:00:00.000Z'))
    expect(JSON.stringify(rec)).toContain('"sampleFinishes":["birch","raw"]')
  })
  it('has the new wording in both languages', async () => {
    const { dictFor } = await import('../i18n')
    for (const lang of ['en', 'sv'] as const) {
      const o = dictFor(lang).order
      for (const f of [o.emptyReplaces, o.emptyWithdraw, o.emptyKeep, o.emptyKept, o.replaceAsk, o.replaceAskYes, o.replaceAskNo]) expect(f('SK-20261228-AAAA')).toContain('SK-20261228-AAAA')
      expect(o.sampleWhich.length).toBeGreaterThan(20)
      expect(o.sampleNone.length).toBeGreaterThan(20)
    }
  })
})

describe('session 53: public seating, the invoice route of a public body, the day to receive, withdrawals in the record table', () => {
  const seatChoices = { customer: 'organisation' as const, handover: 'collect' as const, packing: 'assembled' as const, invoice: 'peppol' as const, placement: 'unknown' as const, sample: false, matched: false, heaviestObjectKg: null, deadline: '', receiveBy: '', notes: '' }
  it('makes public seating a question the quote answers, and tells the workshop', () => {
    const today = '2026-12-29'
    expect(manualReasons({ ...seatChoices, benchUse: 'seat' } as never, today, 5)).toContain('seating')
    expect(manualReasons({ ...seatChoices, benchUse: 'objects' } as never, today, 5)).not.toContain('seating')
    expect(manualReasons(seatChoices as never, today, 5)).not.toContain('seating')
    const items = addToOrder([], defaultDesign('bench'), 2)
    const rec = JSON.parse(orderRecordJson(items, { ...seatChoices, benchUse: 'seat', ref: 'SK-20261229-AAAA' } as never, ['seating'], '2026-12-29T01:00:00.000Z'))
    expect(JSON.stringify(rec)).toContain('"benchUse":"seat"')
    expect(rec.openQuestions).toContain('seating')
  })
  it('keeps the bench answer and a long door width in the draft, and drops an unknown bench answer', () => {
    expect(parseOrderDraft46(JSON.stringify({ benchUse: 'seat' })).benchUse).toBe('seat')
    expect(parseOrderDraft46(JSON.stringify({ benchUse: 'stage' })).benchUse).toBe('')
    for (const v of ['1 200 millimetrar', ' 1 200 millimeter']) expect(parseOrderDraft46(JSON.stringify({ narrowest: v })).narrowest).toBe(v)
  })
  it('gives the working day a week and two weeks before an opening', async () => {
    const { workingDayBefore } = await import('./schedule')
    expect(workingDayBefore('2027-04-17', 7)).toBe('2027-04-09') // Saturday 10 April -> Friday 9 April
    expect(workingDayBefore('2027-04-17', 14)).toBe('2027-04-02')
    expect(workingDayBefore('2027-04-05', 7)).toBe('2027-03-25') // Easter Monday 29 March, the weekend, Good Friday 26 March -> Thursday 25 March
    expect(workingDayBefore('nonsense', 7)).toBe('')
  })
  it('marks a withdrawn request in the record table and warns about two requests replacing the same one', async () => {
    const { withdrawalNoteJson, readWithdrawalNote } = await import('./documents')
    const items = addToOrder([], defaultDesign('podium'), 1)
    const rec = (ref: string, replaces?: string) => ({ name: `${ref}.json`, text: orderRecordJson(items, { ...seatChoices, ref, ...(replaces ? { replaces } : {}) } as never, [], '2026-12-29T01:00:00.000Z') })
    const note = withdrawalNoteJson('SK-20261229-AAAA', '2026-12-29T02:00:00.000Z')
    expect(readWithdrawalNote(note)).toBe('SK-20261229-AAAA')
    expect(readWithdrawalNote('{"sockelWithdrawal":"<b>x</b>"}')).toBeNull()
    expect(readWithdrawalNote(rec('SK-20261229-AAAA').text)).toBeNull()
    const v = recordOverview([rec('SK-20261229-AAAA'), rec('SK-20261229-BBBB'), { name: 'w.json', text: note }], '2026-12-29')
    expect(v.rows.find((r) => r.ref === 'SK-20261229-AAAA')?.withdrawn).toBe(true)
    expect(v.waiting.withdrawn).toBe(1)
    expect(v.withdrawals).toEqual([{ ref: 'SK-20261229-AAAA', present: true, quoted: false }])
    expect(v.refused).toEqual([])
    const alone = recordOverview([{ name: 'w.json', text: note }], '2026-12-29')
    expect(alone.withdrawals[0]).toMatchObject({ present: false })
    const two = recordOverview([rec('SK-20261229-AAAA'), rec('SK-20261229-BBBB', 'SK-20261229-AAAA'), rec('SK-20261229-CCCC', 'SK-20261229-AAAA')], '2026-12-29')
    expect(two.conflicts.length).toBe(1)
    expect(two.conflicts[0]).toContain('SK-20261229-BBBB and SK-20261229-CCCC both replace SK-20261229-AAAA')
    const loop = recordOverview([rec('SK-20261229-AAAA', 'SK-20261229-BBBB'), rec('SK-20261229-BBBB', 'SK-20261229-AAAA')], '2026-12-29')
    expect(loop.conflicts.some((c) => c.includes('replace each other'))).toBe(true)
  })
  it('sets no invoice route by itself in a stored draft, and reads the new flags', () => {
    expect(parseInvoiceDraft(null)).toMatchObject({ method: 'email', picked: false, auto: false })
    expect(parseInvoiceDraft(JSON.stringify({ method: 'peppol', auto: true }))).toMatchObject({ method: 'peppol', auto: true })
    expect(parseInvoiceDraft(JSON.stringify({ method: 'email', auto: true }))).toMatchObject({ method: 'email', auto: false })
  })
  it('has the new wording in both languages', async () => {
    const { dictFor } = await import('../i18n')
    for (const lang of ['en', 'sv'] as const) {
      const o = dictFor(lang).order
      expect(o.benchUse(1)).not.toBe(o.benchUse(2))
      expect(o.receiveQuick(1, 'x')).not.toBe(o.receiveQuick(2, 'x'))
      expect(o.accessWeight(9, 165, 20)).toMatch(/165/)
      for (const t of [o.publicBodyAuto, o.publicBodyUndo, o.doneOpeningOnly, o.reasons.seating, o.benchUseNote.seat, o.doneChoice.benchUse.seat]) expect(t.length).toBeGreaterThan(10)
      expect(o.doneEyebrow).toMatch(/Request|Förfrågan/)
    }
  })
})

describe('session 54: one reading of an organisation number, the day the quote is wanted by, rivals and loops in the record table', () => {
  const baseChoices = { customer: 'organisation' as const, handover: 'collect' as const, packing: 'assembled' as const, invoice: 'email' as const, placement: 'unknown' as const, sample: false, matched: false, heaviestObjectKg: null, deadline: '', receiveBy: '', notes: '' }
  it('reads every spelling of an organisation number the public-body check accepts, and gives the same Peppol ID (verification 53, W1)', async () => {
    const { orgNumberDigits, peppolFromOrgNumber, isPublicBodyNumber } = await import('./documents')
    for (const n of ['212000-1124', '2120001124', '212 000-1124', '212000 1124', '212000–1124', '162120001124', 'SE212000112401', ' se212000112401 ']) {
      expect(orgNumberDigits(n)).toBe('2120001124')
      expect(peppolFromOrgNumber(n)).toBe('0007:2120001124')
      expect(isPublicBodyNumber(n)).toBe(true)
    }
    expect(orgNumberDigits('556677-8899')).toBe('5566778899')
    for (const n of ['', '2120', '21200011245', 'abc', '212000-112x']) {
      expect(orgNumberDigits(n)).toBe('')
      expect(peppolFromOrgNumber(n)).toBe('')
    }
  })
  it('keeps a quote day only when it is a real date, and carries it in the record', () => {
    expect(parseOrderDraft46(JSON.stringify({ quoteBy: '2027-02-12' })).quoteBy).toBe('2027-02-12')
    for (const v of ['12 February', '2027-2-12', '2027-13-45x', '<b>']) expect(parseOrderDraft46(JSON.stringify({ quoteBy: v })).quoteBy).toBe('')
    expect(parseOrderDraft46(null).quoteBy).toBe('')
    const items = addToOrder([], defaultDesign('podium'), 1)
    const rec = JSON.parse(orderRecordJson(items, { ...baseChoices, quoteBy: '2027-02-12', ref: 'SK-20261229-AAAA' } as never, [], '2026-12-29T08:00:00.000Z'))
    expect(rec.choices.quoteBy).toBe('2027-02-12')
  })
  it('says in the customer quote that benches stated as for objects are not quoted as seating', () => {
    const names = { product: (id: string) => id, finish: (id: string) => id }
    const a = { ...emptyQuoteAnswers(), customer: 'Galleri X AB\nGatan 1', readyDate: '2027-02-01', validUntil: '2027-01-15', paymentDays: 30, toleranceMm: 2 }
    const make = (benchUse?: string) => {
      const rec = readOrderRecord(orderRecordJson(addToOrder([], defaultDesign('bench'), 2), { ...baseChoices, ...(benchUse ? { benchUse } : {}), ref: 'SK-20261229-AAAA' } as never, [], '2026-12-29T08:00:00.000Z'))
      if ('error' in rec) throw new Error(rec.error)
      return rec
    }
    for (const lang of ['en', 'sv'] as const) {
      const html = quoteHtml(make('objects'), a, { vatRate: 0.25, seller: null, todayIso: '2026-12-29', lang, names })
      if (typeof html !== 'string') throw new Error(html.missing.join())
      expect(html).toContain('id="quote-bench-use"')
      expect(html).toMatch(lang === 'en' ? /not quoted as seating/ : /inte som sittplatser/)
    }
    const plain = quoteHtml(make(), a, { vatRate: 0.25, seller: null, todayIso: '2026-12-29', lang: 'en', names })
    expect(plain).not.toContain('quote-bench-use')
  })
  it('drops neither of two requests that replace each other, and forgets a withdrawn rival (verification 53, W4, W5)', async () => {
    const { withdrawalNoteJson } = await import('./documents')
    const items = addToOrder([], defaultDesign('podium'), 1)
    const rec = (ref: string, replaces?: string) => ({ name: `${ref}.json`, text: orderRecordJson(items, { ...baseChoices, ref, ...(replaces ? { replaces } : {}) } as never, [], '2026-12-29T08:00:00.000Z') })
    const loop = recordOverview([rec('SK-20261229-AAAA', 'SK-20261229-BBBB'), rec('SK-20261229-BBBB', 'SK-20261229-AAAA')], '2026-12-29')
    expect(loop.conflicts.some((c) => c.includes('replace each other'))).toBe(true)
    expect(loop.toDrop).toEqual([])
    expect(loop.rows.every((r) => r.replacedBy === '')).toBe(true)
    expect(loop.waiting.replaced).toBeUndefined()
    const rivals = [rec('SK-20261229-AAAA'), rec('SK-20261229-BBBB', 'SK-20261229-AAAA'), rec('SK-20261229-CCCC', 'SK-20261229-AAAA')]
    expect(recordOverview(rivals, '2026-12-29').conflicts.length).toBe(1)
    const one = recordOverview([...rivals, { name: 'w.json', text: withdrawalNoteJson('SK-20261229-BBBB', '2026-12-29T09:00:00.000Z') }], '2026-12-29')
    expect(one.conflicts).toEqual([])
    expect(one.rows.find((r) => r.ref === 'SK-20261229-AAAA')?.replacedBy).not.toBe('')
  })
  it('offers a receiving day only when making can be done by then (verification 53, W3)', async () => {
    const { workingDayBefore } = await import('./schedule')
    const today = '2026-12-29'
    const earliest = readyFrom(today, 5)
    expect(workingDayBefore('2027-01-12', 7) >= earliest).toBe(false)
    expect(workingDayBefore('2027-04-17', 7) >= earliest).toBe(true)
  })
  it('has the new wording in both languages', async () => {
    const { dictFor } = await import('../i18n')
    for (const lang of ['en', 'sv'] as const) {
      const o = dictFor(lang).order
      for (const t of [o.quoteByTitle, o.quoteByField, o.quoteByHint, o.quoteByPast, o.quoteByLate('5 March 2027'), o.doneLink, o.doneLinkHint, o.doneOpeningTight(5), o.doneChoice.quoteBy('12 February 2027'), o.orgNumberFormat]) expect(t.length).toBeGreaterThan(10)
      expect(o.doneOpeningTight(5)).toMatch(/5/)
      expect(o.orgNumberFormat).toMatch(/SE/)
    }
  })
})

import { wordReasons as wordReasons54 } from './documents'
describe('session 54: pieces that travel again', () => {
  const c = { customer: 'organisation' as const, handover: 'deliver' as const, packing: 'assembled' as const, invoice: 'email' as const, placement: 'unknown' as const, sample: false, matched: false, heaviestObjectKg: null, deadline: '', receiveBy: '', notes: '' }
  it('makes it a question the quote answers in words, tells the workshop, and keeps only known answers in the draft', () => {
    const today = '2026-12-29'
    expect(manualReasons({ ...c, travel: 'packaging' } as never, today, 5)).toContain('reuse')
    expect(manualReasons({ ...c, travel: 'flat' } as never, today, 5)).toContain('reuse')
    expect(manualReasons(c as never, today, 5)).not.toContain('reuse')
    expect(wordReasons54).toContain('reuse')
    const items = addToOrder([], defaultDesign('podium'), 5)
    expect(workInstruction(items, { ...c, travel: 'flat' } as never)).toMatch(/TRAVEL AGAIN.*flat-packed/)
    expect(workInstruction(items, { ...c, travel: 'packaging' } as never)).toMatch(/TRAVEL AGAIN/)
    expect(workInstruction(items, c as never)).not.toMatch(/TRAVEL AGAIN/)
    expect(parseOrderDraft46(JSON.stringify({ travel: 'flat' })).travel).toBe('flat')
    expect(parseOrderDraft46(JSON.stringify({ travel: 'rent' })).travel).toBe('')
  })
  it('has the wording in both languages, and the approval says it is an order', async () => {
    const { dictFor } = await import('../i18n')
    for (const lang of ['en', 'sv'] as const) {
      const d = dictFor(lang)
      const o = d.order
      for (const t of [o.travel, o.travelNote.no, o.travelNote.packaging, o.travelNote.flat, o.doneChoice.travel.packaging, o.doneChoice.travel.flat, o.reasons.reuse]) expect(t.length).toBeGreaterThan(10)
      expect(o.travelOpts.no.length).toBeGreaterThan(1)
      expect(d.answer.kinds.approve.hint).toMatch(/order|beställning/)
    }
  })
  describe('session 55', () => {
    it('carries what the quote says in the answer link, and shows nothing when any part is not plainly written', () => {
      const q = answerLinkQuery('SK-20261229-AB12-Q1', 28450, '2027-01-20', false, 'en', null, { pieces: 8, handover: 'deliver', freightExVatKr: 1200, readyDate: '2027-02-12', paymentDays: 30 })
      expect(q).toBe('answer=SK-20261229-AB12-Q1&total=28450&until=2027-01-20&n=8&ho=d&fr=1200&rd=2027-02-12&pd=30')
      expect(answerSummaryFromLink(`?${q}`)).toEqual({ pieces: 8, handover: 'deliver', freightExVatKr: 1200, readyDate: '2027-02-12', paymentDays: 30 })
      // the older reading of the link is unchanged by the new parts
      expect(answerFromLink(`?${q}`)).toEqual({ quote: 'SK-20261229-AB12-Q1', totalExVatKr: 28450, validUntil: '2027-01-20', priceInc: false, collectTotalExVatKr: null })
      // a private buyer collecting: no freight, no payment days
      const c = answerLinkQuery('SK-20261229-AB12-Q1', 5250, '2027-01-20', true, 'sv', null, { pieces: 1, handover: 'collect', freightExVatKr: null, readyDate: '2027-02-12', paymentDays: null })
      expect(c).toBe('answer=SK-20261229-AB12-Q1&total=5250&until=2027-01-20&inc=1&n=1&ho=c&rd=2027-02-12&lang=sv')
      expect(answerSummaryFromLink(`?${c}`)).toEqual({ pieces: 1, handover: 'collect', freightExVatKr: null, readyDate: '2027-02-12', paymentDays: null })
      // links from before session 55 and links cut or typed by hand give no summary
      const base = '?answer=SK-20261229-AB12-Q1&total=28450&until=2027-01-20'
      for (const bad of ['', '&n=8', '&n=0&ho=d&rd=2027-02-12', '&n=8&ho=x&rd=2027-02-12', '&n=8&ho=d&rd=2027-99-99', '&n=8&ho=d&rd=2027-02-12&fr=-5', '&n=8&ho=c&rd=2027-02-12&fr=1200', '&n=8&ho=d&rd=2027-02-12&fr=28450', '&n=8&ho=d&rd=2027-02-12&pd=0', '&n=1e3&ho=d&rd=2027-02-12']) expect(answerSummaryFromLink(base + bad)).toBeNull()
      expect(answerSummaryFromLink('?answer=nonsense&total=28450&n=8&ho=d&rd=2027-02-12')).toBeNull()
    })

    it('puts the summary on the link of a delivered quote with a freight line', () => {
      const design = defaultDesign('riser')
      const rec = readOrderRecord(orderRecordJson([{ design, qty: 6 }, { design: defaultDesign('cube'), qty: 2 }], { ref: 'SK-20261229-AB12', customer: 'organisation', handover: 'deliver', packing: 'assembled', invoice: 'email', placement: 'floor', matched: false, sample: false, deadline: '2027-04-20', receiveBy: '', notes: '', address: 'Storgatan 1, 211 34 Malmö' } as unknown as OrderChoices, ['freight'], '2026-12-29T12:00:00.000Z'))
      if ('error' in rec) throw new Error(rec.error)
      const a = { ...emptyQuoteAnswers(), customer: 'Butik AB\nGatan 2', amounts: { freight: 950 }, readyDate: '2027-02-12', validUntil: '2027-01-20', toleranceMm: 2, paymentDays: 30 }
      const html = quoteHtml(rec, a, { vatRate: 0.25, seller: null, todayIso: '2026-12-29', lang: 'en', siteUrl: 'https://example.test/', names: { product: (id: string) => id, finish: (id: string) => id } })
      if (typeof html !== 'string') throw new Error(JSON.stringify(html))
      expect(html).toContain(`&until=2027-01-20&n=8&ho=d&fr=950&rd=2027-02-12&pd=30&pk=riser.6~cube.2"`)
      const href = /href="[^"]*\?([^"]+)"/.exec(html)![1]
      expect(answerSummaryFromLink(`?${href}`)).toEqual({ pieces: 8, handover: 'deliver', freightExVatKr: 950, readyDate: '2027-02-12', paymentDays: 30, kinds: [{ product: 'riser', qty: 6 }, { product: 'cube', qty: 2 }] })
    })

    it('has the new wording in both languages', async () => {
      const { dictFor } = await import('../i18n')
      for (const d of [dictFor('en'), dictFor('sv')]) {
        expect(d.answer.summaryPieces(1)).not.toBe(d.answer.summaryPieces(3))
        expect(d.answer.summaryFreight('1 200 kr', false)).toContain('1 200 kr')
        expect(d.answer.summaryReady('2027-02-12', null)).toContain('2027-02-12')
        expect(d.answer.summaryPay(30, false)).toContain('30')
        expect(d.order.linkCut(45, 40)).toMatch(/45.*40/)
        expect(d.order.quoteByAfter('19 January 2027')).toContain('19 January 2027')
      }
    })
  })
  describe('session 57', () => {
    it('shows no summary when the link has no readable valid-until day (verification 56, X4)', () => {
      const tail = '&n=8&ho=d&fr=1200&rd=2027-02-12&pd=30'
      expect(answerSummaryFromLink(`?answer=SK-20261229-AB12-Q1&total=28450&until=2027-01-20${tail}`, '2026-12-30')).not.toBeNull()
      expect(answerSummaryFromLink(`?answer=SK-20261229-AB12-Q1&total=28450${tail}`, '2026-12-30')).toBeNull()
      expect(answerSummaryFromLink(`?answer=SK-20261229-AB12-Q1&total=28450&until=2027-02-30${tail}`, '2026-12-30')).toBeNull()
      expect(answerSummaryFromLink(`?answer=SK-20261229-AB12-Q1&total=28450&until=soon${tail}`, '2026-12-30')).toBeNull()
    })
    it('warns in the internal view when the last valid day leaves less than the usual production time (verification 56, X1)', () => {
      expect(quoteDayWarnings({ readyDate: '2027-02-12', validUntil: '2027-01-05' }, '2027-02-09')).toHaveLength(0)
      const w = quoteDayWarnings({ readyDate: '2027-02-12', validUntil: '2027-01-20' }, '2027-02-24')
      expect(w).toHaveLength(1)
      expect(w[0]).toContain('2027-02-24')
      // days the quote cannot be made with are left to quoteMissing
      expect(quoteDayWarnings({ readyDate: '2027-01-05', validUntil: '2027-01-28' }, '2027-03-04')).toHaveLength(0)
      expect(quoteDayWarnings({ readyDate: '', validUntil: '2027-01-28' }, '')).toHaveLength(0)
    })
  })

  describe('session 56', () => {
    const base = '?answer=SK-20261229-AB12-Q1&total=28450&until=2027-01-20'
    it('does not believe a summary changed by hand: too many pieces or payment days, a ready day gone, payment days on a private quote', () => {
      expect(answerSummaryFromLink(`${base}&n=400&ho=d&rd=2027-02-12&pd=120`, '2026-12-29')).not.toBeNull()
      expect(answerSummaryFromLink(`${base}&n=401&ho=d&rd=2027-02-12&pd=30`)).toBeNull()
      expect(answerSummaryFromLink(`${base}&n=9999&ho=d&rd=2027-02-12&pd=30`)).toBeNull()
      expect(answerSummaryFromLink(`${base}&n=9&ho=d&rd=2027-02-12&pd=121`)).toBeNull()
      expect(answerSummaryFromLink(`${base}&n=9&ho=d&rd=2027-02-12&pd=999`)).toBeNull()
      expect(answerSummaryFromLink(`${base}&inc=1&n=9&ho=d&rd=2027-02-12&pd=30`)).toBeNull()
      expect(answerSummaryFromLink(`${base}&inc=1&n=9&ho=d&rd=2027-02-12`)).not.toBeNull()
      // the ready day is only checked against a day that is given
      expect(answerSummaryFromLink(`${base}&n=9&ho=d&rd=2026-12-01&pd=30`)).not.toBeNull()
      expect(answerSummaryFromLink(`${base}&n=9&ho=d&rd=2026-12-01&pd=30`, '2026-12-29')).toBeNull()
      expect(answerSummaryFromLink(`${base}&n=9&ho=d&rd=2026-12-29&pd=30`, '2026-12-29')).not.toBeNull()
    })

    it('says in the quote by which day it has to be approved for the ready day to hold', () => {
      const rec = readOrderRecord(orderRecordJson([{ design: defaultDesign('podium'), qty: 2 }], { ref: 'SK-20261229-AB12', customer: 'organisation', handover: 'deliver', packing: 'assembled', invoice: 'email', placement: 'floor', matched: false, sample: false, deadline: '2027-04-20', receiveBy: '', notes: '', address: 'Storgatan 1, 211 34 Malmö' } as unknown as OrderChoices, ['freight'], '2026-12-29T12:00:00.000Z'))
      if ('error' in rec) throw new Error(rec.error)
      for (const lang of ['en', 'sv'] as const) {
        const a = { ...emptyQuoteAnswers(), customer: 'Kontor AB\nGatan 2', amounts: { freight: 950 }, readyDate: '2027-02-12', validUntil: '2027-01-20', toleranceMm: 2, paymentDays: 30 }
        const html = quoteHtml(rec, a, { vatRate: 0.25, seller: null, todayIso: '2026-12-29', lang, siteUrl: 'https://example.test/', names: { product: (id: string) => id, finish: (id: string) => id } })
        if (typeof html !== 'string') throw new Error(JSON.stringify(html))
        expect(html).toMatch(/<li id="quote-approve-by">[^<]*2027-01-20[^<]*<\/li>/)
      }
    })

    it('has the new wording in both languages', async () => {
      const { dictFor } = await import('../i18n')
      for (const d of [dictFor('en'), dictFor('sv')]) {
        expect(d.order.linkCutBefore(45, 40)).toMatch(/45.*40/)
        expect(d.order.linkCutBefore(45, 40)).not.toBe(d.order.linkCut(45, 40))
        expect(d.order.quoteByYear.length).toBeGreaterThan(10)
        expect(d.answer.summaryEither).not.toBe(d.answer.summaryCollectPicked)
        expect(d.answer.summaryReady('2027-02-12', '2027-01-20')).toContain('2027-01-20')
        expect(d.answer.summaryReadyCollect('2027-02-12', null)).not.toContain('null')
        expect(d.answer.summaryPay(30, true)).not.toBe(d.answer.summaryPay(30, false))
        expect(d.answer.approving('27 250 kr', true)).toContain('27 250 kr')
      }
    })
  })
})

describe('session 58', () => {
  it('finds the record and the customer block in a whole pasted request', async () => {
    const { readRequestPaste, readOrderRecord } = await import('./documents')
    const rec = '{"schema":"sockel-order/1","ref":"SK-20261230-AB12","note":"a } brace and a \\" quote"}'
    expect(readRequestPaste(rec)).toEqual({ recordText: rec, customer: '' })
    const asJson = JSON.stringify({ organisation: ' Exempelstads konsthall ', name: 'Tekniker Exempel', deliveryAddress: 'Lastkajen 1\n211 00 Malmö', invoiceAddress: 'Box 1\n211 00 Malmö', orderRecord: rec })
    expect(readRequestPaste(asJson)).toEqual({ recordText: rec, customer: 'Exempelstads konsthall\nTekniker Exempel\nBox 1\n211 00 Malmö' })
    expect(readRequestPaste(JSON.stringify({ data: { name: 'N', deliveryAddress: 'A 1', orderRecord: JSON.parse(rec) } })).customer).toBe('N\nA 1')
    const asLines = `organisation: Exempelstads konsthall\nname: Tekniker Exempel\nemail: teknik@example.com\ndeliveryAddress: Lastkajen 1\n211 00 Malmö\nnotes: none\norderRecord: ${rec}\ntotalExVat: 100`
    expect(readRequestPaste(asLines)).toEqual({ recordText: rec, customer: 'Exempelstads konsthall\nTekniker Exempel\nLastkajen 1\n211 00 Malmö' })
    const pretty = JSON.stringify(JSON.parse(rec), null, 2)
    expect(readRequestPaste(`name: N\ndeliveryAddress: A 1\norderRecord: ${pretty}\n`)).toEqual({ recordText: pretty, customer: 'N\nA 1' })
    // verification 58, Z2 and Z3
    expect(readRequestPaste(`name: N\ndeliveryAddress: A 1\nnotes: see below\nName: someone else\norderRecord: ${pretty}`).customer).toBe('N\nA 1')
    const note = '{"sockelWithdrawal":"SK-20261230-AB12","created":"2026-12-30T07:00:00.000Z"}'
    expect(readRequestPaste(`name: N\norderRecord: ${note}\n`).recordText).toBe(note)
    expect(readRequestPaste(JSON.stringify({ name: 'N', orderRecord: note })).recordText).toBe(note)
    expect(readRequestPaste('hello').customer).toBe('')
    expect('error' in readOrderRecord(readRequestPaste('hello').recordText)).toBe(true)
  })
  it('warns when a pause in production lies between the last valid day and the ready day', async () => {
    const { quoteDayWarnings } = await import('./documents')
    const pauses = [{ from: '2027-07-12', to: '2027-08-08', confirmed: false }]
    expect(quoteDayWarnings({ validUntil: '2027-06-20', readyDate: '2027-08-20' }, '2027-07-25', pauses)).toHaveLength(1)
    expect(quoteDayWarnings({ validUntil: '2027-06-20', readyDate: '2027-08-20' }, '2027-07-25', pauses)[0]).toContain('not confirmed')
    expect(quoteDayWarnings({ validUntil: '2027-06-20', readyDate: '2027-07-20' }, '2027-07-25', pauses)).toHaveLength(2)
    expect(quoteDayWarnings({ validUntil: '2027-02-01', readyDate: '2027-04-01' }, '2027-03-08', pauses)).toEqual([])
    expect(quoteDayWarnings({ validUntil: '2027-02-01', readyDate: '2027-04-01' }, '2027-03-08')).toEqual([])
  })
})

describe('session 59', () => {
  it('reads a pasted request whatever the case of its keys and stops a value at a foreign label or an empty line', async () => {
    const { readRequestPaste } = await import('./documents')
    const rec = '{"schema":"sockel-order/1","ref":"SK-20261230-AB12"}'
    // verification 58, Z6: keys in another case or spelling (a submission's "human fields")
    expect(readRequestPaste(JSON.stringify({ Organisation: 'Galleri Exempel AB', Name: 'N', 'Delivery Address': 'A 1\n411 00 Göteborg', 'Order Record': rec }))).toEqual({ recordText: rec, customer: 'Galleri Exempel AB\nN\nA 1\n411 00 Göteborg' })
    expect(readRequestPaste(JSON.stringify({ data: { NAME: 'N', delivery_address: 'A 1', orderRecord: rec } })).customer).toBe('N\nA 1')
    // the form's own spelling wins over a second key that differs only in case
    expect(readRequestPaste(JSON.stringify({ name: 'first', Name: 'second', orderRecord: rec })).customer).toBe('first')
    // verification 58, Z4: a foreign label or an empty line ends the address
    // verification 59: a line shaped like a label stays in the address, and the spaced spelling of a field is read
    expect(readRequestPaste(`name: N\ndeliveryAddress: Storgatan 2\nAtt: Anna\n411 00 Göteborg\norderRecord: ${rec}`).customer).toBe('N\nStorgatan 2\nAtt: Anna\n411 00 Göteborg')
    expect(readRequestPaste(`Name: N\nDelivery Address: A 1\n411 00 Göteborg\n-- \nSent from the form\norderRecord: ${rec}`).customer).toBe('N\nA 1\n411 00 Göteborg')
    expect(readRequestPaste(JSON.stringify({ Name: 'second', name: 'first', orderRecord: rec })).customer).toBe('first')
    expect(readRequestPaste(`name: N\ndeliveryAddress: A 1\n411 00 Göteborg\n\n-- \nSent from the form\norderRecord: ${rec}`).customer).toBe('N\nA 1\n411 00 Göteborg')
    expect(readRequestPaste(`name: N\ndeliveryAddress: A 1\nc/o Exempel\n411 00 Göteborg\norderRecord: ${rec}`).customer).toBe('N\nA 1\nc/o Exempel\n411 00 Göteborg')
  })
  it('names both amounts on the sent page for a company and says when a bench was left open', async () => {
    const { dictFor } = await import('../i18n')
    const dictionaries = { en: dictFor('en'), sv: dictFor('sv') }
    expect(dictionaries.en.order.doneCountBoth(11, '45 950 kr', '57 437,50 kr', true)).toBe('11 pieces · 45 950 kr excl. VAT (57 437,50 kr incl. VAT), before freight')
    expect(dictionaries.sv.order.doneCountBoth(1, '3 600 kr', '4 500 kr', false)).toBe('1 möbel · 3 600 kr exkl. moms (4 500 kr inkl. moms)')
    expect(dictionaries.en.order.doneBenchOpen(1)).toContain('The bench: what it is for was left open')
    expect(dictionaries.sv.order.doneBenchOpen(2)).toContain('Bänkarna: vad de ska användas till')
  })
})

describe('session 60', () => {
  it('has the shop owner wording in both languages (critique 60)', async () => {
    const { dictFor } = await import('../i18n')
    const en = dictFor('en')
    const sv = dictFor('sv')
    expect(en.order.doneBefore).toBe('Request number:')
    expect(sv.order.doneBefore).toBe('Förfrågans nummer:')
    expect(en.order.doneNoReference).toContain('Your own reference on the invoice: none given')
    expect(sv.order.doneNoReference).toContain('Egen referens på fakturan: ingen angiven')
    expect(en.order.soleTrader).toContain('Sole trader (enskild firma)? Choose Company or organisation')
    expect(sv.order.soleTrader).toContain('Enskild firma? Välj Företag eller organisation')
    expect(en.order.sameFinishDone('Birch, clear oil')).toBe('All pieces are now: Birch, clear oil.')
    expect(sv.order.sameFinishDone('Björk, klar olja')).toBe('Alla möbler har nu: Björk, klar olja.')
    expect(en.config.setAdds(3)).toBe('Adds 3 lines to the order')
    expect(sv.config.setAdds(3)).toBe('Lägger 3 rader i beställningen')
    expect(en.order.markAdd).toBe('Add a label')
    expect(sv.order.markAdd).toBe('Lägg till en egen etikett')
    expect(en.landing.instTitle).toBe('How ordering works')
    expect(sv.landing.instTitle).toBe('Så går en beställning till')
  })
  it('keeps a price incl. VAT exact: 5 050 kr excl. VAT is 6 312,50 kr, not 6 313', () => {
    const d = normalise({ product: 'podium', width: 300, depth: 300, height: 900, thickness: 18, finish: 'raw', joinery: 'domino' })
    const q = quote(d)
    expect(Math.round(q.priceIncVat * 100) / 100).toBe(q.priceExVat * 1.25)
    expect(Number.isInteger((q.priceExVat * 1.25 * 100) / 50)).toBe(true)
  })
})

describe('session 61', () => {
  it('carries the day the quote is wanted and "travel again" in the order link, and reads nothing else from them (critique 61, no. 6)', async () => {
    const { noteToLink, noteFromLink } = await import('./cart')
    const q = noteToLink({ project: 'Tävling Göteborg', heaviest: '', cablePieces: 'P-02', quoteBy: '2027-01-20', travel: 'packaging' })
    expect(q).toContain('qb=2027-01-20')
    expect(q).toContain('tr=packaging')
    expect(noteFromLink(`?order${q}`)).toEqual({ project: 'Tävling Göteborg', heaviest: '', cablePieces: 'P-02', quoteBy: '2027-01-20', travel: 'packaging' })
    expect(noteFromLink('?order&qb=tomorrow&tr=yes')).toEqual({ project: '', heaviest: '', cablePieces: '', quoteBy: '', travel: '' })
    expect(noteToLink({ project: '', heaviest: '', cablePieces: '', quoteBy: '2027-13-45', travel: 'x' })).toBe('')
    // verification 61: a day that does not exist is not carried or read
    expect(noteToLink({ project: '', heaviest: '', cablePieces: '', quoteBy: '2027-02-31', travel: '' })).toBe('')
    expect(noteFromLink('?order&qb=2027-02-31').quoteBy).toBe('')
  })
  it('has the architect walk wording in both languages (critique 61)', async () => {
    const { dictFor } = await import('../i18n')
    const en = dictFor('en')
    const sv = dictFor('sv')
    expect(en.order.stripLeaves('21 March 2027', '14 February 2027')).toContain('approve the drawings some days before 14 February 2027')
    expect(sv.order.stripLeaves('21 mars 2027', '14 februari 2027')).toContain('godkännas några dagar före 14 februari 2027')
    expect(en.order.stripOpeningOnly('24 February 2027')).toContain('Not an answer yet')
    expect(sv.order.stripOpeningOnly('24 februari 2027')).toContain('Inget svar än')
    expect(en.order.lineRemovedUndo).toBe('Put it back')
    expect(sv.order.lineRemovedUndo).toBe('Lägg tillbaka den')
    expect(en.order.orderLinkProjectRemoved).toBe('Project name removed.')
    expect(sv.order.orderLinkProjectRemoved).toBe('Projektnamnet är borttaget.')
    expect(en.order.orderLinkHint).toContain('which piece the heaviest object stands on')
    expect(en.answer.designerCheck).toContain('Did someone else draw the pieces?')
    expect(sv.answer.designerCheck).toContain('Har någon annan ritat möblerna?')
  })
})

describe('session 62', () => {
  it('writes the whole order as one 3D model, one group per piece and every copy drawn (critique 61, no. 5)', async () => {
    const { orderObj, designObj } = await import('./drawing')
    const a = { product: 'podium', width: 300, depth: 300, height: 900, thickness: 18, finish: 'raw', joinery: 'domino' } as never
    const b = { product: 'podium', width: 400, depth: 400, height: 1000, thickness: 18, finish: 'raw', joinery: 'domino' } as never
    const one = designObj(a, 'x')
    const boxesA = (one.match(/^o /gm) ?? []).length
    const all = orderObj([{ design: a, name: 'Anna Ö', qty: 1 }, { design: b, name: '', qty: 2 }], 'Sockel · 3D model of 3 pieces')
    expect((all.match(/^g /gm) ?? []).map((l) => l)).toHaveLength(3)
    expect(all).toContain('g Anna_O_line1')
    expect(all).toContain('g piece_line2_1')
    expect(all).toContain('g piece_line2_2')
    const vs = (all.match(/^v .*$/gm) ?? []).map((l) => l.split(' ').slice(1).map(Number))
    const fs = (all.match(/^f .*$/gm) ?? []).flatMap((l) => l.split(' ').slice(1).map(Number))
    expect(Math.max(...fs)).toBe(vs.length)
    expect(Math.min(...vs.map((v) => v[1]))).toBe(0)
    expect(Math.max(...vs.map((v) => v[1]))).toBe(1000)
    // a row along X: 300 + gap 300 + 400 + gap 300 + 400
    expect(Math.min(...vs.map((v) => v[0]))).toBe(0)
    expect(Math.max(...vs.map((v) => v[0]))).toBe(1700)
    expect((all.match(/^o /gm) ?? []).length).toBeGreaterThan(boxesA * 2)
  })
  it('has the student walk wording in both languages', async () => {
    const { dictFor } = await import('../i18n')
    const en = dictFor('en')
    const sv = dictFor('sv')
    const msg = en.order.linkMessageTogether(3, '16 937,50 kr incl. VAT, before freight', '- Anna: 1 × Podium 300 × 300 × 900 mm, Birch, unfinished (sanded), 5 312,50 kr', 'https://example.test/?order&items=x')
    expect(msg).toContain('Our Sockel order so far: 3 pieces, 16 937,50 kr incl. VAT, before freight.')
    expect(msg).toContain('- Anna: 1 × Podium')
    expect(msg).toContain('Nothing is ordered yet.')
    expect(msg.trim().endsWith('https://example.test/?order&items=x')).toBe(true)
    expect(sv.order.linkMessageTogether(1, 'x', 'y', 'z')).toContain('1 möbel')
    expect(en.order.linkMessageHandoff('', 2, 'x', 'y', 'z').startsWith('Sockel order: 2 pieces')).toBe(true)
    expect(en.order.linkMessageHandoff('Hall A', 2, 'x', 'y', 'z')).toContain('Sockel order for Hall A: 2 pieces')
    expect(en.landing.studentLines('5 312,50 kr', 5).join(' ')).toContain('There is no student discount')
    expect(sv.landing.studentLines('5 312,50 kr', 5).join(' ')).toContain('Det finns ingen studentrabatt')
    expect(en.order.linkMessageMore(1)).toBe('… and 1 more line in the link.')
    // verification 62: a collected order does not speak of freight or a delivery address
    expect(en.order.linkMessageTogether(1, 'x', 'y', 'z', true)).toContain('we collect near Malmö, so there is no freight')
    expect(en.order.linkMessageTogether(1, 'x', 'y', 'z', true)).not.toContain('to split')
    expect(sv.order.linkMessageHandoff('', 1, 'x', 'y', 'z', true)).not.toContain('leveransadressen')
    const { orderObj } = await import('../core/drawing')
    expect(orderObj([{ design: { product: 'podium', width: 300, depth: 300, height: 900, thickness: 18, finish: 'raw', joinery: 'domino' } as never, name: 'Åsa Björk', qty: 1 }], 't')).toContain('g Asa_Bjork_line1')
  })
})

describe('session 63', () => {
  it('adds the same piece in another height as a new line right below', async () => {
    const { addHeightVariant } = await import('./cart')
    const base = { product: 'podium', width: 400, depth: 400, height: 1000, thickness: 18, finish: 'white', joinery: 'domino' } as never
    const bench = { product: 'bench', width: 1500, depth: 400, height: 450, thickness: 24, finish: 'oil', joinery: 'domino' } as never
    const items = [{ design: base, qty: 4, mark: 'P-01' }, { design: bench, qty: 2 }]
    const next = addHeightVariant(items, 0, 804)
    expect(next).toHaveLength(3)
    expect(next[0]).toEqual(items[0])
    expect(next[1].qty).toBe(1)
    expect(next[1].mark).toBeUndefined()
    expect(next[1].design.height).toBe(800) // fitted to the 10 mm step
    expect(next[1].design.width).toBe(400)
    expect(next[1].design.finish).toBe('white')
    expect(next[2]).toEqual(items[1])
    // out of range is fitted to the product's limit, the same height and a missing line change nothing
    expect(addHeightVariant(items, 0, 5000)[1].design.height).toBe(productById('podium').ranges.height.max)
    expect(addHeightVariant(items, 0, 1000)).toBe(items)
    expect(addHeightVariant(items, 7, 800)).toBe(items)
    expect(addHeightVariant(items, 0, NaN)).toBe(items)
  })
  it('has the technician walk wording in both languages', async () => {
    const { dictFor } = await import('../i18n')
    const en = dictFor('en').order
    const sv = dictFor('sv').order
    expect(en.linkCame(9, 4, 3)).toBe('Came with the link: 9 pieces on 4 lines, 3 of the lines labelled.')
    expect(en.linkCame(1, 1, 0)).toBe('Came with the link: 1 piece on 1 line.')
    expect(sv.linkCame(9, 4, 3)).toBe('Följde med länken: 9 möbler på 4 rader, 3 av raderna märkta.')
    expect(en.markAll(4, 'P-01')).toBe('All 4 pieces on this line carry the mark P-01.')
    expect(sv.heightPrice(800, '5 100 kr')).toBe('800 mm hög: 5 100 kr per styck.')
    expect(Object.keys(en.linkLeftNames).sort()).toEqual(Object.keys(sv.linkLeftNames).sort())
    expect(en.publicSectorShort).not.toContain('choose')
  })
})

describe('session 64', () => {
  it('takes a loading dock as its own standard unloading: no carry-in, in the link and on the job sheet', async () => {
    const { choicesToLink, choicesFromLink, defaultLinkChoices } = await import('./cart')
    const { isCarryIn, accessOptions } = await import('../config/options')
    const { pricedExtras } = await import('./documents')
    expect(accessOptions.map((a) => a.id)).toEqual(['kerb', 'dock', 'ground', 'upstairs'])
    expect(accessOptions.find((a) => a.id === 'dock')!.price).toBe('included')
    expect([isCarryIn('kerb'), isCarryIn('dock'), isCarryIn('ground'), isCarryIn('upstairs'), isCarryIn(undefined)]).toEqual([false, false, true, true, false])
    const round = choicesFromLink(`?c=${choicesToLink({ ...defaultLinkChoices, access: "dock" })}`)
    expect(round.access).toBe('dock')
    const podium = { product: 'podium', width: 400, depth: 400, height: 1000, thickness: 18, finish: 'white', joinery: 'domino' } as never
    const c = { handover: 'deliver', packing: 'assembled', notes: '' } as never as Parameters<typeof workInstruction>[1]
    const dock = workInstruction([{ design: podium, qty: 1 }], { ...c, access: 'dock' })
    expect(dock).toContain('UNLOADING: the customer has a loading dock')
    expect(dock).not.toContain('CARRY-IN')
    expect(workInstruction([{ design: podium, qty: 1 }], { ...c, access: 'kerb' })).toContain('UNLOADING: at the street door')
    expect(workInstruction([{ design: podium, qty: 1 }], { ...c, handover: 'collect', access: 'dock' })).not.toContain('UNLOADING')
    expect(manualReasons({ ...c, access: 'dock' }, '2027-01-10', 5)).toEqual(['freight'])
    expect(pricedExtras({ handover: 'deliver', access: 'dock', speed: 'usual', packing: 'assembled', edges: 'eased', cable: 'none' })).toEqual([])
  })
  it('says so when a typed height was adjusted, in both languages', async () => {
    const { dictFor } = await import('../i18n')
    const en = dictFor('en').order
    const sv = dictFor('sv').order
    expect(en.heightFitted(610, '4 550 kr')).toBe('Adjusted to 610 mm, the nearest height we make: 4 550 kr each.')
    expect(sv.heightFitted(610, '4 550 kr')).toBe('Justerat till 610 mm, närmaste höjd vi tillverkar: 4 550 kr per styck.')
    expect(en.heightSameFitted(1000)).toContain('Adjusted to 1000 mm')
    expect(Object.keys(en.accessOpts).sort()).toEqual(Object.keys(sv.accessOpts).sort())
    expect(Object.keys(en.doneAccess).sort()).toEqual(['dock', 'ground', 'kerb', 'upstairs'])
    expect(en.accessOpts.kerb).not.toContain('dock')
  })
})

describe('session 65', () => {
  it('states in the customer quote how far the carrier brings the pieces, and leaves it out for collection', () => {
    const names = { product: (id: string) => id, finish: (id: string) => id }
    const baseChoices = { customer: 'organisation' as const, handover: 'collect' as const, packing: 'assembled' as const, invoice: 'email' as const, placement: 'unknown' as const, sample: false, matched: false, heaviestObjectKg: null, deadline: '', receiveBy: '', notes: '' }
    const a = { ...emptyQuoteAnswers(), customer: 'Butik X AB\nGatan 1', readyDate: '2027-02-15', validUntil: '2027-01-20', paymentDays: 30, toleranceMm: 2 }
    const make = (extra: Record<string, unknown>) => {
      const rec = readOrderRecord(orderRecordJson(addToOrder([], defaultDesign('riser'), 6), { ...baseChoices, ...extra, ref: 'SK-20270101-AAAA' } as never, [], '2027-01-01T08:00:00.000Z'))
      if ('error' in rec) throw new Error(rec.error)
      return rec
    }
    const html = (extra: Record<string, unknown>, lang: 'en' | 'sv') => {
      const h = quoteHtml(make(extra), a, { vatRate: 0.25, seller: null, todayIso: '2027-01-02', lang, names })
      if (typeof h !== 'string') throw new Error(h.missing.join())
      return h
    }
    expect(html({ handover: 'deliver', access: 'dock' }, 'en')).toContain('<li id="quote-unloading">Unloaded at your loading dock (standard)</li>')
    expect(html({ handover: 'deliver', access: 'dock' }, 'sv')).toContain('<li id="quote-unloading">Lossas vid er lastkaj (standard)</li>')
    expect(html({ handover: 'deliver', access: 'kerb' }, 'en')).toContain('Unloaded at the street door (standard)')
    expect(html({ handover: 'deliver' }, 'sv')).toContain('Lossas vid porten (standard)')
    expect(html({ handover: 'collect', access: 'dock' }, 'en')).not.toContain('quote-unloading')
  })
  it('answers "does it come assembled?" and folds the same-finish offer, in both languages', async () => {
    const { dictFor } = await import('../i18n')
    const en = dictFor('en').order
    const sv = dictFor('sv').order
    expect(en.assembledLine.assembled).toBe('The pieces come assembled, ready to use.')
    expect(sv.assembledLine.assembled).toBe('Möblerna är monterade och färdiga att använda.')
    expect(Object.keys(en.assembledLine).sort()).toEqual(['assembled', 'flat'])
    expect(Object.keys(sv.assembledLine).sort()).toEqual(['assembled', 'flat'])
    expect(en.moreChoices).toContain('assembled or flat-packed')
    expect(sv.moreChoices).toContain('monterat eller platt paket')
    expect(en.sameFinishFold).toBe('Same finish on all pieces')
    expect(sv.doneNothingToDo(true)).toContain('du får offerten')
    expect(sv.doneNothingToDo(false)).toContain('ni får offerten')
  })
})

describe('session 66: the answer page says which order it is; rarely used fields fold away', () => {
  it('carries the kinds of pieces and the project name on the answer link, and reads them back', () => {
    expect(pieceKinds([{ product: 'podium', qty: 2 }, { product: 'riser', qty: 3 }, { product: 'podium', qty: 1 }])).toEqual([{ product: 'podium', qty: 3 }, { product: 'riser', qty: 3 }])
    const q = answerLinkQuery('SK-20270101-AB12-Q1', 28450, '2027-01-20', false, 'en', null, { pieces: 6, handover: 'deliver', freightExVatKr: 1200, readyDate: '2027-02-12', paymentDays: 30, kinds: [{ product: 'podium', qty: 3 }, { product: 'riser', qty: 3 }], project: 'Vårsalong 2027, rum 2' })
    expect(q).toContain('&pk=podium.3~riser.3')
    expect(q).toContain('&pn=V%C3%A5rsalong%202027%2C%20rum%202')
    expect(answerSummaryFromLink(`?${q}`)).toEqual({ pieces: 6, handover: 'deliver', freightExVatKr: 1200, readyDate: '2027-02-12', paymentDays: 30, kinds: [{ product: 'podium', qty: 3 }, { product: 'riser', qty: 3 }], project: 'Vårsalong 2027, rum 2' })
  })
  it('shows no summary at all when the kinds on a link do not add up or name no product of the site', () => {
    const base = '?answer=SK-20270101-AB12-Q1&total=28450&until=2027-01-20&n=6&ho=d&rd=2027-02-12&pd=30'
    expect(answerSummaryFromLink(base)).not.toBeNull()
    expect(answerSummaryFromLink(base)).not.toHaveProperty('kinds')
    for (const bad of ['podium.5', 'podium.3~riser.4', 'sofa.6', 'podium.3~podium.3', 'podium.0~riser.6', 'podium.6~', 'podium', '<b>.6']) {
      expect(answerSummaryFromLink(`${base}&pk=${bad}`)).toBeNull()
    }
    expect(answerSummaryFromLink(`${base}&pk=podium.6&pn=%3Cscript%3Ex`)?.project).toBe('script x')
  })
  it('has the words of the folded group and the way back to assembled, in both languages', async () => {
    const { dictFor } = await import('../i18n')
    const en = dictFor('en')
    const sv = dictFor('sv')
    expect(en.order.specialTitleOrg).toBe('For larger organisations and special cases')
    expect(sv.order.specialTitleOrg).toBe('För större organisationer och särskilda fall')
    expect(en.order.specialFilled(2)).toBe('2 filled in')
    expect(sv.order.specialFilled(1)).toBe('1 ifyllt')
    expect(en.order.assembledBack).toBe('Assembled instead')
    expect(sv.order.assembledBack).toBe('Monterade i stället')
    expect(en.answer.summaryKinds(6, '3 × Podium, 3 × Display riser')).toBe('6 pieces: 3 × Podium, 3 × Display riser. Sizes and finishes as listed in the quote.')
    expect(sv.answer.summaryProject('Vårsalong')).toBe('Projekt: Vårsalong')
  })
  it('says on the first page that the pieces come assembled, delivered or collected', async () => {
    const { dictFor } = await import('../i18n')
    expect(dictFor('en').landing.steps[2].text).toContain('come assembled and ready to use: delivered to your door, or collected near Malmö')
    expect(dictFor('sv').landing.steps[2].text).toContain('monterade och färdiga att använda: levererade till dörren, eller hämtade nära Malmö')
  })
  it('does not break the answer link on a project name cut through an emoji (verification 66)', () => {
    const name = `${'a'.repeat(59)}😀`
    const q = answerLinkQuery('SK-20270101-AB12-Q1', 28450, '2027-01-20', false, 'en', null, { pieces: 1, handover: 'collect', freightExVatKr: null, readyDate: '2027-02-12', paymentDays: 30, project: name })
    expect(q).toContain(`&pn=${'a'.repeat(59)}`)
    expect(answerSummaryFromLink(`?${q}`)?.project).toBe('a'.repeat(59))
  })
})

describe('session 67: a private buyer is "du" in Swedish, the Students buttons start on collection, a light order is not told to book a van', () => {
  it('rewrites the company form of address and nothing else', async () => {
    const { duForm } = await import('./du')
    expect(duForm('Ni hämtar nära Malmö på en tid vi bokar tillsammans.')).toBe('Du hämtar nära Malmö på en tid vi bokar tillsammans.')
    expect(duForm('Levereras till er adress.')).toBe('Levereras till din adress.')
    expect(duForm('Den innehåller möblerna, era egna märkningar och era val, inte era kontaktuppgifter.')).toBe('Den innehåller möblerna, dina egna märkningar och dina val, inte dina kontaktuppgifter.')
    expect(duForm('Den dagen är räknad till ert öppningsdatum: godkänner ni då')).toBe('Den dagen är räknad till ditt öppningsdatum: godkänner du då')
    expect(duForm('När måste möblerna vara hos er?')).toBe('När måste möblerna vara hos dig?')
    expect(duForm('Därifrån tar ni in möblerna själva.')).toBe('Därifrån tar du in möblerna själv.')
    expect(duForm('Vill ni själva få offerten')).toBe('Vill du själv få offerten')
    // Words that only contain the letters, and "the very day", stay.
    expect(duForm('idéer, över, verkstaden på själva öppningsdagen, offerten, byråer')).toBe('idéer, över, verkstaden på själva öppningsdagen, offerten, byråer')
    // A class ordering together is still several people.
    expect(duForm('Beställer ni tillsammans, till exempel som klass?')).toBe('Beställer ni tillsammans, till exempel som klass?')
  })
  it('leaves no company form in any Swedish order text a private buyer can meet', async () => {
    const { duDict } = await import('./du')
    const { dictFor } = await import('../i18n')
    const left: string[] = []
    const walk = (v: unknown, path: string) => {
      if (typeof v === 'string') {
        if (/(?<![\p{L}\d])(ni|er|era|ert|Ni|Er|Era|Ert)(?![\p{L}\d])/u.test(v) && !/Beställer ni /.test(v)) left.push(`${path}: ${v}`)
      } else if (typeof v === 'function') {
        let r: unknown
        try { r = (v as (...a: unknown[]) => unknown)(1, 2, 3, 4, 5, 6) } catch { return }
        walk(r, `${path}()`)
      } else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${path}[${i}]`))
      else if (v !== null && typeof v === 'object' && !('$$typeof' in v)) for (const k of Object.keys(v)) walk((v as Record<string, unknown>)[k], `${path}.${k}`)
    }
    walk(duDict(dictFor('sv').order), 'order')
    expect(left).toEqual([])
    // English and the company's Swedish are untouched.
    expect(duDict(dictFor('sv').order).collectionTimes).toBe('Vilka dagar och tider kan du hämta?')
    expect(dictFor('sv').order.collectionTimes).toBe('Vilka dagar och tider kan ni hämta?')
    expect(duDict(dictFor('sv').order).nextSteps(true)[1]).toMatch(/^Du godkänner offert och ritningar/)
  })
  it('reads hand=collect from a link and nothing else', async () => {
    const { rememberCollectFromLink } = await import('./cart')
    expect(rememberCollectFromLink('?p=podium&hand=deliver')).toBe(false)
    expect(rememberCollectFromLink('?p=podium')).toBe(false)
    // Without a browser there is no tab to remember it in.
    expect(rememberCollectFromLink('?p=podium&hand=collect')).toBe(false)
  })
  it('names the size on the Students button and says what a lower price comes from', async () => {
    const { dictFor } = await import('../i18n')
    expect(dictFor('en').landing.studentCta).toBe('Start with 300 × 300 × 900, unfinished')
    expect(dictFor('sv').landing.studentCta).toBe('Börja med 300 × 300 × 900, obehandlad')
    expect(dictFor('en').landing.studentLines('1 kr', 5).join(' ')).toContain('a lower plinth (300 × 300 mm is already the smallest footprint)')
    expect(dictFor('sv').landing.studentLines('1 kr', 5).join(' ')).toContain('ett lägre podium (300 × 300 mm är redan den minsta bottenytan)')
    expect(products.find((p) => p.id === 'podium')?.ranges.width.min).toBe(300)
  })
  it('mentions a van or a lift only from 25 kg', async () => {
    const { dictFor } = await import('../i18n')
    expect(dictFor('en').order.weightTotal(13)).not.toContain('van')
    expect(dictFor('en').order.weightTotal(25)).toContain('Useful when you book a van or a lift.')
    expect(dictFor('sv').order.weightTotal(13)).not.toContain('lyfthjälp')
    expect(dictFor('en').order.privateNote).toContain('as a PDF to your e-mail')
    expect(dictFor('sv').order.privateNote).toContain('som PDF till din e-post')
  })
})

describe('session 68', () => {
  it('leads the receiving-day verdict with the conclusion, not with "too late" (critique 68, no. 1)', async () => {
    const { dictFor } = await import('../i18n')
    const en = dictFor('en').order.stripLeaves('12 March 2027', '5 February 2027')
    const sv = dictFor('sv').order.stripLeaves('12 mars 2027', '5 februari 2027')
    expect(en.startsWith('There is room: for the pieces to be with you by 12 March 2027, approve the drawings some days before 5 February 2027.')).toBe(true)
    expect(sv.startsWith('Det finns utrymme: för att möblerna ska vara hos er senast 12 mars 2027 behöver ritningarna godkännas några dagar före 5 februari 2027.')).toBe(true)
    expect(en).not.toContain('too late')
    expect(sv).not.toContain('för sent')
    expect(en).toContain("the quote gives the carrier's days and the last day to approve")
  })
  it('names the two kinds of day next to the date by the total, for a delivery and a collection', async () => {
    const { dictFor } = await import('../i18n')
    const { duDict } = await import('./du')
    const en = dictFor('en').order
    const sv = dictFor('sv').order
    expect(en.stripKindOpening).toBe('It is the opening day')
    expect(en.stripKindReceive(false)).toBe('It is the last day we can receive the pieces')
    expect(en.stripKindReceive(true)).toBe('It is the last day we can collect')
    expect(sv.stripKindOpening).toBe('Det är öppningsdagen')
    expect(sv.stripKindReceive(false)).toBe('Det är sista dagen vi kan ta emot möblerna')
    expect(sv.stripKindReceive(true)).toBe('Det är sista dagen vi kan hämta')
    expect(duDict(sv).stripLeaves('12 mars 2027', '5 februari 2027')).toContain('hos dig senast 12 mars 2027')
  })
  it('asks for the weight of the object in the configurator without stating a load figure', async () => {
    const { dictFor } = await import('../i18n')
    const en = dictFor('en').config
    const sv = dictFor('sv').config
    expect(en.loadField).toBe('Heaviest object you plan to place on it, in kg (optional)')
    expect(sv.loadField).toBe('Tyngsta föremål som ska stå på den, i kg (valfritt)')
    expect(en.loadFieldHint).toContain('No load test has been done, so there is no figure in kg.')
    expect(en.loadFieldHint).toContain('The answer can be no.')
    expect(sv.loadFieldHint).toContain('Svaret kan bli nej.')
    expect(en.loadFieldKept('40')).toBe('40 kg goes with your order. You can change it here or on the order page.')
    expect(sv.loadFieldKept('40')).toBe('40 kg följer med beställningen. Vikten kan ändras här eller på beställningssidan.')
  })
  it('says the weight back next to the total once it is given', async () => {
    const { dictFor } = await import('../i18n')
    expect(dictFor('en').order.loadLineGiven('40')).toBe('Heaviest object: 40 kg. Not load tested yet, benches included, so the quote answers whether the build carries it. The answer can be no.')
    expect(dictFor('sv').order.loadLineGiven('40')).toMatch(/^Tyngsta föremål: 40 kg\. .*Svaret kan bli nej\.$/)
    expect(dictFor('en').order.loadChange).toBe('Change the weight')
    expect(dictFor('sv').order.loadChange).toBe('Ändra vikten')
  })
  it('keeps the weight typed in the configurator in the order draft, digits only', async () => {
    const { parseOrderDraft } = await import('./cart')
    const kept = parseOrderDraft(JSON.stringify({ notes: '', heaviest: '40', heaviestOn: '', accessDetails: '', narrowest: '' }))
    expect(kept.heaviest).toBe('40')
  })
})
