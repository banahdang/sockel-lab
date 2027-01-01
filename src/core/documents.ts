import { currency, finishes } from '../config/pricing'
import { zoneForAddress } from '../config/freight'
import { cableSizes } from '../config/options'
import { isCarryIn } from '../config/options'
import type { AccessId, CableId, EdgeId, InvoiceId, PackingId, PlacementId, SpeedId } from '../config/options'
import { productById, products } from '../products'
import { cleanMark, cleanProject, type OrderItem } from './cart'
import { normalise, quote } from './quote'
import { approveBy, leaveBy, neededBy, pauseWithin } from './schedule'
import { orderRecordLines, orderWeightKg } from './sets'
import { workOrder } from './workorder'

/**
 * Documents made straight from an order (session 19), so that nobody retypes it:
 * the workshop's job sheet, the cutting list as CSV, and the list of reasons an
 * order still needs a person. Pure functions, English only (internal documents).
 */
export interface OrderChoices {
  ref: string
  customer: 'organisation' | 'private'
  handover: 'deliver' | 'collect'
  packing: PackingId
  /** Session 21. Absent in older records means the standard eased edge. */
  edges?: EdgeId
  /** Session 23. Absent means delivery to the dock or street door. Ignored for collection. */
  access?: AccessId
  /** Session 33. Absent means no cable opening. */
  cable?: CableId
  /** Session 33. Which pieces get the opening, as typed. '' or absent means every piece. */
  cablePieces?: string
  /** Session 33. Adjustable feet under every piece. */
  feet?: boolean
  /** Session 24. Absent means the usual production time. */
  speed?: SpeedId
  /** Session 24. True when the delivery has to arrive on exactly `receiveBy` (a fair's build-up day). Ignored for collection. */
  exactDay?: boolean
  /** Session 45. The customer wants the total for collection near Malmö stated next to the total with delivery. Ignored for collection. */
  bothTotals?: boolean
  /** Session 45. Reference of an earlier request from the same customer that this one belongs with. '' or absent when none. */
  belongsWith?: string
  /** Session 50. Reference of the customer's own earlier request that this one replaces (they changed it before the quote). '' or absent when none. */
  replaces?: string
  /** Session 50. Days and times the customer can collect, as typed. '' or absent when not given. Only for collection or "quote both". */
  collectionTimes?: string
  /** Session 24. The delivery address as typed, used only to read the postcode and its carrier zone. */
  address?: string
  /** Session 30. When someone is at the address to receive the delivery, as typed (opening hours). '' or absent when not given. Ignored for collection. */
  receivingHours?: string
  invoice: InvoiceId
  placement: PlacementId
  sample: boolean
  /** Session 52: which finishes the sample is of, when the order holds more than one. Absent: the finish of the order. */
  sampleFinishes?: string[]
  matched: boolean
  /** null when the customer gave none. */
  heaviestObjectKg: number | null
  /** Session 39. Which piece the heaviest object stands on, as typed. '' or absent when not given. */
  heaviestOn?: string
  /** Session 46. What the customer wants if a piece does not suit the stated weight: a stronger version quoted too, or the piece left out. Absent = ask in the quote (standard). */
  ifUnsuitable?: 'stronger' | 'leaveOut'
  /** Session 53. What the benches in the order are for, when the customer said: visitors sit on them, or objects only. Absent = not decided. */
  benchUse?: 'seat' | 'objects'
  /** Session 54 (critique 53, no. 4). The day the customer would like the quote by (ISO date), as a wish: nothing is promised. Absent = no special day. */
  quoteBy?: string
  /** Session 54 (critique 54, no. 8). The pieces will be moved again: quote reusable packaging, or that and flat-packing too. Absent = no. */
  travel?: 'packaging' | 'flat'
  /** Session 39. Where the pieces end up and the narrowest way in, as typed. '' or absent when not given. Ignored for collection. */
  accessDetails?: string
  /** Session 49. Narrowest door or lift on the way in, in mm, as the customer measured it. Absent when not given. */
  narrowestMm?: number
  /** YYYY-MM-DD or ''. */
  deadline: string
  receiveBy: string
  notes: string
  /** Session 43. The customer's reference or PO number for the invoice, as typed. Not a contact detail, so it is in the record and on the quote. */
  reference?: string
  /** Session 43. The project the order belongs to, as typed or carried by a link. */
  project?: string
  /** Session 43. True when an e-invoice over Peppol was chosen and no Peppol ID was given: the quote asks for it and the answer page takes it. */
  peppolMissing?: boolean
  /** Session 48: the language the customer used; the quote and the invoice draft start in it. Not a contact detail. */
  language?: 'en' | 'sv'
}

export type ManualReason = 'freight' | 'flatPack' | 'edges' | 'matched' | 'load' | 'sample' | 'notes' | 'tight' | 'carryIn' | 'pause' | 'rush' | 'fixedDay' | 'cable' | 'feet' | 'wayIn' | 'seating' | 'reuse'

/**
 * Why this order cannot be confirmed from the standing price list alone. Each reason is one
 * question that today goes to the workshop, the carrier or YJ by hand. An empty list means the
 * order uses only standard choices: once the standing terms with the workshop are agreed
 * (docs/AUTOMATION.md), such an order needs no quote round at all.
 */
/** Approval days up to this day are too close for a quote round: a week from today. */
export const approvalSoonLimit = (todayIso: string): string => new Date(Date.parse(`${todayIso}T00:00:00Z`) + 7 * 86400000).toISOString().slice(0, 10)

export function manualReasons(
  c: OrderChoices,
  todayIso: string,
  leadTimeWeeks: number,
  pauses: { from: string; to: string }[] = [],
  /** Session 50 (verification 49, E2): the pieces as built, to compare with the narrowest opening the customer measured. */
  pieces: { width: number; depth: number; height: number }[] = [],
  /** Session 50 (E1): the carrier's working days, when known (site.ts); a delivery is then counted back from the day the pieces leave. */
  transitWorkingDays: number | null = null,
): ManualReason[] {
  const reasons: ManualReason[] = []
  if (c.handover === 'deliver') reasons.push('freight')
  if (c.handover === 'deliver' && isCarryIn(c.access)) reasons.push('carryIn')
  if (c.packing === 'flat') reasons.push('flatPack')
  if (c.edges && c.edges !== 'eased') reasons.push('edges')
  if (c.matched) reasons.push('matched')
  if (c.cable && c.cable !== 'none') reasons.push('cable')
  if (c.feet) reasons.push('feet')
  if (c.heaviestObjectKg !== null && c.heaviestObjectKg > 0) reasons.push('load')
  if (c.sample) reasons.push('sample')
  if (c.notes.trim() !== '') reasons.push('notes')
  const neededRaw = neededBy(c.deadline, c.receiveBy)
  const needed = c.handover === 'deliver' && c.receiveBy !== '' && neededRaw === c.receiveBy && transitWorkingDays !== null ? leaveBy(c.receiveBy, transitWorkingDays) : neededRaw
  // Session 38: for a delivery the day counted back from is the day the pieces leave the workshop, so the same day is already too late.
  // Session 39 (session 38 verification, defect 3): an approval day within a week is tight as well, because the quote and the drawings have to arrive first.
  if (needed !== '' && approveBy(needed, leadTimeWeeks) <= approvalSoonLimit(todayIso)) reasons.push('tight')
  if (needed !== '' && pauseWithin(todayIso, needed, pauses)) reasons.push('pause')
  if (c.speed === 'rush') reasons.push('rush')
  if (c.handover === 'deliver' && c.exactDay && c.receiveBy !== '') reasons.push('fixedDay')
  // Session 50 (E2): a piece whose every side is at least the opening was warned about on the page and then sent as "standard choices only".
  if (c.narrowestMm && c.packing !== 'flat' && pieces.some((p) => Math.min(p.width, p.depth, p.height) >= (c.narrowestMm ?? 0))) reasons.push('wayIn')
  // Session 53: public seating is a yes or no the quote has to give in words; there is no load figure to point to.
  if (c.benchUse === 'seat') reasons.push('seating')
  // Session 54 (critique 54, no. 8): pieces that will travel again (a fair, another venue) change packing and build; the quote says what is possible and what it costs.
  if (c.travel === 'packaging' || c.travel === 'flat') reasons.push('reuse')
  return reasons
}

/** Choices whose price is a separate line in the quote (session 38): named under the totals so a total sent for approval is not read as everything. */
export type ExtraId = 'carryIn' | 'fixedDay' | 'rush' | 'flatPack' | 'edges' | 'matched' | 'cable' | 'feet' | 'sample'
export function pricedExtras(c: {
  handover: string
  access?: string
  exactDay?: boolean
  receiveBy?: string
  speed?: string
  packing?: string
  edges?: string
  matched?: boolean
  cable?: string
  feet?: boolean
  sample?: boolean
}): ExtraId[] {
  const out: ExtraId[] = []
  if (c.handover === 'deliver' && isCarryIn(c.access)) out.push('carryIn')
  if (c.handover === 'deliver' && c.exactDay && (c.receiveBy ?? '') !== '') out.push('fixedDay')
  if (c.speed === 'rush') out.push('rush')
  if (c.packing === 'flat') out.push('flatPack')
  if (c.edges && c.edges !== 'eased') out.push('edges')
  if (c.matched) out.push('matched')
  if (c.cable && c.cable !== 'none') out.push('cable')
  if (c.feet) out.push('feet')
  if (c.sample) out.push('sample')
  return out
}

/** A Swedish organisation number as a Peppol ID (0007: + ten digits), or '' when the text does not hold exactly ten digits (session 38). */
/**
 * Session 48: Swedish organisation numbers whose first digit is 2 belong to the state, municipalities,
 * regions and parishes (the group number in the first position). These buyers must be invoiced
 * electronically (lagen 2018:1277), so the order form offers the switch as soon as the number says so.
 */
export function isPublicBodyNumber(orgNumber: string): boolean {
  // Session 49 (verification 48, D6): spaces, a long dash, the century prefix 16 and the VAT form SE…01 are read as the same number.
  return /^2\d{9}$/.test(orgNumberDigits(orgNumber))
}

/**
 * Session 54 (verification 53, W1): one reading of an organisation number for every place that needs it.
 * Spaces, a hyphen or a long dash, the century prefix 16 and the VAT form SE…01 give the same ten digits; anything else gives ''.
 */
export function orgNumberDigits(orgNumber: string): string {
  const d = orgNumber.replace(/[\s\-\u2010-\u2015]/g, '').replace(/^SE(\d{10})01$/i, '$1').replace(/^16(\d{10})$/, '$1')
  return /^\d{10}$/.test(d) ? d : ''
}

export function peppolFromOrgNumber(orgNumber: string): string {
  const digits = orgNumberDigits(orgNumber)
  return digits !== '' ? `0007:${digits}` : ''
}

const pieceName = (item: OrderItem) => {
  const d = item.design
  return `${productById(d.product).name} ${d.width} x ${d.depth} x ${d.height}`
}

const csvCell = (v: string | number) => {
  const s = String(v)
  return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}

/**
 * Session 46. The pieces of an order as rows for a designer's furniture schedule or a budget sheet:
 * one row per order line, with the customer's own mark, outer sizes, finish, quantity, prices ex VAT
 * and the calculated weight. Semicolon-separated with a BOM, so Excel in a Swedish locale opens it in columns.
 */
export function pieceScheduleCsv(items: OrderItem[], finishNames: Record<string, string>, productNames: Record<string, string>, lang: 'en' | 'sv' = 'en'): string {
  const head = lang === 'sv'
    ? ['rad', 'egen_markning', 'mobel', 'bredd_mm', 'djup_mm', 'hojd_mm', 'plywood_mm', 'ytbehandling', 'antal', 'a_pris_exkl_moms_kr', 'radsumma_exkl_moms_kr', 'vikt_kg_per_st']
    : ['line', 'own_mark', 'piece', 'width_mm', 'depth_mm', 'height_mm', 'plywood_mm', 'finish', 'qty', 'unit_ex_vat_kr', 'line_ex_vat_kr', 'weight_kg_each']
  // Session 47 (verification 46, G8): a comma for English, a semicolon for Swedish, so each opens in columns in a spreadsheet set to that language.
  const sep = lang === 'sv' ? ';' : ','
  const cell = (v: string | number) => {
    const s = String(v)
    return s.includes('"') || s.includes('\n') || s.includes(sep) ? `"${s.replace(/"/g, '""')}"` : s
  }
  const rows = items.map((it, i) => {
    const d = it.design
    const q = quote(d)
    return [i + 1, cleanMark(it.mark ?? ''), productNames[d.product] ?? d.product, d.width, d.depth, d.height, d.thickness, finishNames[d.finish] ?? d.finish, it.qty, q.priceExVat, q.priceExVat * it.qty, Math.round(q.weightKg)].map(cell).join(sep)
  })
  const total = items.reduce((n, it) => n + quote(it.design).priceExVat * it.qty, 0)
  const foot = [lang === 'sv' ? 'summa före frakt' : 'total before freight', '', '', '', '', '', '', '', items.reduce((n, it) => n + it.qty, 0), '', total, ''].map(cell).join(sep)
  return '\ufeff' + [head.join(sep), ...rows, foot].join('\r\n') + '\r\n'
}

/** The cutting list of a whole order: one row per distinct part, grain along the length. */
export function cutListCsv(items: OrderItem[]): string {
  const rows = workOrder(items).parts.map((p) =>
    [p.piece, p.name, p.lengthMm, p.widthMm, p.thicknessMm, p.qty, 'along length'].map(csvCell).join(','),
  )
  return ['piece,part,length_mm,width_mm,thickness_mm,qty,face_grain', ...rows].join('\n') + '\n'
}

/** Free text from the form on one line, so it cannot break the layout of a plain-text sheet. */
const oneLine = (text: string): string => text.replace(/\s+/g, ' ').trim().slice(0, 300)

/**
 * The job sheet the workshop gets: what to make, from what, how it is packed and handed over,
 * and which dates the customer gave. No prices: the workshop is paid by its own price list.
 */
export function workInstruction(items: OrderItem[], c: OrderChoices): string {
  const w = workOrder(items)
  const out: string[] = []
  out.push(`SOCKEL JOB SHEET ${c.ref}`)
  if (cleanPieces(c.project)) out.push(`PROJECT: ${cleanPieces(c.project)}`)
  if (c.replaces) out.push(`REPLACES ${c.replaces}: the customer changed the request before the quote. Drop ${c.replaces} and quote this one only.`)
  if (c.belongsWith) out.push(`BELONGS WITH ${c.belongsWith}: the customer forgot a piece. Quote and build the two together, with one freight line.`)
  out.push(`${w.pieces} pieces, ${w.panels} panels, ${w.fixings} fixings, about ${orderWeightKg(items)} kg (calculated)`)
  out.push('')
  out.push('PIECES')
  items.forEach((it, i) => {
    const finish = finishes.find((f) => f.id === it.design.finish)!.label
    out.push(`${i + 1}. ${it.qty} x ${pieceName(it)} mm, ${it.design.thickness} mm birch plywood BB/BB, ${finish}${it.mark ? ` | CUSTOMER'S MARK: ${it.mark} (write it on the label of this piece)` : ''}`)
  })
  // Session 45 (verification 44, F3): the warning stood in the configurator only.
  const floor = items.map((it, i) => (it.design.product === 'platform' ? i + 1 : 0)).filter((n) => n > 0)
  if (floor.length > 0) out.push(`NOTE, piece ${floor.join(', ')}: FLOOR PLINTH for objects only. Sold as "not a stage or a step: do not stand or walk on it". No load figure has been promised.`)
  out.push('')
  out.push('PARTS (mm, face grain along the length)')
  for (const p of w.parts) out.push(`- ${p.piece}: ${p.qty} x ${p.name} ${p.lengthMm} x ${p.widthMm} x ${p.thicknessMm}`)
  out.push('')
  out.push('SHEETS (2500 x 1250)')
  for (const s of w.sheets) {
    const strict = c.matched ? s.sheetsPieceMatched : s.sheetsNested
    out.push(`- ${s.thicknessMm} mm: ${strict} sheets (${c.matched ? 'each piece from one sheet' : 'laid out in rows'}), ${s.areaM2.toFixed(2)} m2 net`)
  }
  out.push('')
  out.push('STANDARD')
  out.push(
    c.matched
      ? '- Colour and grain MATCHED between the faces of each piece: cut each piece from one sheet.'
      : '- No colour or grain matching between faces. BB/BB as graded, better face outwards.',
  )
  out.push(
    c.packing === 'flat'
      ? '- FLAT-PACKED: concealed screw joints, parts finished and labelled per piece, fixings included.'
      : '- Assembled and wrapped, one parcel per piece.',
  )
  out.push(
    c.edges === 'round'
      ? '- EDGES: all outer edges and corners ROUNDED, radius about 3 mm (router), then sanded.'
      : c.edges === 'chamfer'
        ? '- EDGES: all outer edges CHAMFERED about 2 mm at 45 degrees, then sanded.'
        : '- Edges eased by hand sanding only (standard).',
  )
  if (c.cable && c.cable !== 'none') {
    const which = cleanPieces(c.cablePieces) || 'EVERY piece'
    out.push(
      c.cable === 'hole'
        ? `- CABLE OPENING in ${which}: a round hole about ${cableSizes.holeDiameterMm} mm through the top, in the middle unless the notes say otherwise. NO notch at the floor. Edges of the opening sanded and finished like the piece.`
        : `- CABLE OPENING in ${which}: notch about ${cableSizes.notchWidthMm} mm wide and ${cableSizes.notchHeightMm} mm high at the floor edge, middle of one side (the back)${c.cable === 'top' ? `, AND a round hole about ${cableSizes.holeDiameterMm} mm through the top, in the middle unless the notes say otherwise` : ''}. Edges of the opening sanded and finished like the piece.`,
    )
  }
  if (c.feet) out.push('- ADJUSTABLE FEET: four screw feet per piece, fitted inside the base so the piece can be levelled on an uneven floor. Feet type and height range as agreed with the seller.')
  if (c.heaviestObjectKg) {
    const how = c.placement === 'surface' ? 'spread over the top' : c.placement === 'points' ? 'standing on a few points' : 'contact not stated'
    out.push(`- Heaviest object the customer plans: ${c.heaviestObjectKg} kg, ${how}. No load figure has been promised.`)
  }
  if (c.heaviestOn) out.push(`- Heavy objects stand on (customer's words): ${oneLine(c.heaviestOn)}`)
  if (c.heaviestObjectKg && c.ifUnsuitable === 'stronger') out.push('- IF A PIECE DOES NOT SUIT THAT WEIGHT: the customer asks for a stronger version to be quoted as well (thicker top or extra rib). Say what you would change and what it costs.')
  if (c.heaviestObjectKg && c.ifUnsuitable === 'leaveOut') out.push('- IF A PIECE DOES NOT SUIT THAT WEIGHT: the customer wants that piece left out of the quote. Say which piece.')
  if (c.benchUse === 'seat') out.push('- BENCH USE: visitors will sit on the benches (public seating). No load figure has been promised. Say whether this build suits seating and what you would change if it does not.')
  if (c.travel === 'packaging') out.push('- TRAVEL AGAIN: the customer will move the pieces again (for example to a fair). Quote packaging that can be used again, and say what it is.')
  if (c.travel === 'flat') out.push('- TRAVEL AGAIN: the customer will move the pieces again (for example to a fair). Quote packaging that can be used again AND the same pieces flat-packed for the customer to assemble and take apart; say which pieces cannot be made that way.')
  if (c.benchUse === 'objects') out.push('- BENCH USE: objects only, the customer says nobody sits on them.')
  out.push('- If more sheets are needed than listed, say so before cutting.')
  out.push('')
  out.push('HANDOVER')
  out.push(c.handover === 'collect' ? '- Customer collects at the workshop at a booked time.' : '- Carrier collects from the workshop; delivery to the customer.')
  if (c.collectionTimes) out.push(`- CAN COLLECT (customer's words): ${oneLine(c.collectionTimes)}. Suggest the collection time from this.`)
  if (c.handover === 'deliver' && c.receivingHours) out.push(`- RECEIVING HOURS given by the customer: ${c.receivingHours}. Put them on the freight booking.`)
  if (c.narrowestMm)
    out.push(
      c.packing === 'flat'
        ? `- NARROWEST DOOR OR LIFT on the way in (customer's measure): ${c.narrowestMm} mm. The order is flat-packed: check the largest panel and the longest package against it; say so if one will not pass.`
        : `- NARROWEST DOOR OR LIFT on the way in (customer's measure): ${c.narrowestMm} mm. Check every assembled piece against it before gluing up; say so if one will not pass.`,
    )
  if (c.handover === 'deliver' && c.accessDetails) out.push(`- WAY IN as described by the customer: ${oneLine(c.accessDetails)}. Pass it to the carrier with the booking.`)
  // Session 64: which of the two standard unloadings it is goes to the carrier with the booking.
  if (c.handover === 'deliver' && c.access === 'dock') out.push('- UNLOADING: the customer has a loading dock. Say so in the carrier booking.')
  if (c.handover === 'deliver' && c.access === 'kerb') out.push('- UNLOADING: at the street door, the standard choice (no loading dock stated). Say so in the carrier booking.')
  if (c.handover === 'deliver' && isCarryIn(c.access))
    out.push(c.access === 'ground' ? '- CARRY-IN requested: indoors on the ground floor. Book as an extra service with the carrier.' : '- CARRY-IN requested: indoors, upstairs or by lift. Book as an extra service with the carrier.')
  if (c.handover === 'deliver') {
    const z = zoneForAddress(c.address ?? '')
    out.push(z ? `- DELIVERY POSTCODE ${z.postcode}: DHL price zone ${z.zone} of 12 (Malmö is zone 2).` : '- DELIVERY POSTCODE not found in the address: ask for it before booking freight.')
  }
  if (c.handover === 'deliver' && c.bothTotals) out.push('- TWO TOTALS asked for: state the total with delivery AND the total for collection near Malmö in the quote. The customer chooses when approving.')
  if (c.handover === 'deliver' && c.exactDay && c.receiveBy)
    out.push(`- FIXED DAY requested: the delivery must arrive on ${c.receiveBy} exactly (for example a fair's build-up day). Book a delivery window with the carrier.`)
  if (c.speed === 'rush') out.push('- RUSH requested: the customer wants the pieces sooner than the usual time. Answer with the earliest date and the price before anything is promised.')
  if (c.deadline) out.push(`- Customer's opening or needed date: ${c.deadline}`)
  if (c.receiveBy) out.push(`- Latest day the customer can receive: ${c.receiveBy}`)
  if (!c.deadline && !c.receiveBy) out.push('- No date given by the customer.')
  return out.join('\n') + '\n'
}

/** The priced lines as plain text, for the order record and the customer's own copy. */
export function orderLinesText(items: OrderItem[]): string {
  const lines = orderRecordLines(items)
  return items
    .map((it, i) => `Line ${lines[i].line}${it.mark ? ` [${it.mark}]` : ''}: ${it.qty} x ${pieceName(it)} mm = ${lines[i].total} ${currency.code} ex VAT`)
    .join('\n')
}

export const orderTotalExVat = (items: OrderItem[]) => items.reduce((n, it) => n + quote(it.design).priceExVat * it.qty, 0)

/**
 * The most the workshop can be paid for a whole order (work only, ex VAT) at a given margin,
 * when Sockel buys the sheets whole. Session 20: so a standing price list from the workshop can
 * be checked against an order without a calculation by hand. Negative means the margin cannot
 * be reached even with free work.
 */
export function workshopCeilings(items: OrderItem[], margins: number[] = [0.35, 0.25, 0.15]): { margin: number; ceilingKr: number }[] {
  const w = workOrder(items)
  const sheetsKr = w.sheets.reduce((n, s) => n + s.sheetCost, 0)
  return margins.map((margin) => ({ margin, ceilingKr: Math.round(w.priceExVat * (1 - margin) - sheetsKr) }))
}

/** One titled block of the customer's copy. */
export interface CopySection {
  title: string
  lines: string[]
}

/**
 * The customer's own copy of a sent request as plain text (session 21). The wording comes from
 * the page the customer just saw, in their language, so the downloaded file, the page and the
 * automatic acknowledgement e-mail (docs/AUTOMATION.md section 6) say the same thing.
 * Empty sections are left out.
 */
export function requestCopyText(head: string[], sections: CopySection[], foot: string[]): string {
  const out: string[] = [...head, '']
  for (const s of sections) {
    if (s.lines.length === 0) continue
    out.push(s.title.toUpperCase())
    s.lines.forEach((line) => out.push(`- ${line}`))
    out.push('')
  }
  out.push(...foot)
  return out.join('\n') + '\n'
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * Handover receipt (hämtkvitto / leveranskvitto) filled in from the order (session 22): one
 * printable page in Swedish and English with the order lines, a "checked" box and a remarks
 * column per line, and two signature lines. Until now it was retyped from the order by hand
 * for each handover (docs/outreach/collection-confirmed-and-handover-day.md). Values that are
 * YJ's or the workshop's to set (place, time, the notice period for hidden defects, tolerance)
 * are left as blanks to fill in from the quote: nothing is invented here.
 */
export function handoverReceiptHtml(items: OrderItem[], c: OrderChoices): string {
  const collect = c.handover === 'collect'
  const edges =
    c.edges === 'round' ? 'Rundade kanter, cirka 3 mm / Rounded edges, about 3 mm'
    : c.edges === 'chamfer' ? 'Fasade kanter, cirka 2 mm / Chamfered edges, about 2 mm'
    : 'Brutna kanter (standard) / Eased edges (standard)'
  const rows = items
    .map((it, i) => {
      const d = it.design
      const finish = finishes.find((f) => f.id === d.finish)!.label
      return `<tr><td>${i + 1}</td><td>${it.qty}</td><td>${esc(productById(d.product).name)} ${d.width} × ${d.depth} × ${d.height} mm, ${d.thickness} mm, ${esc(finish)}${it.mark ? `<br>Märkning / Mark: ${esc(it.mark)}` : ''}</td><td class="box">☐</td><td class="remarks"></td></tr>`
    })
    .join('\n')
  const pieces = items.reduce((n, it) => n + it.qty, 0)
  return `<!doctype html>
<html lang="sv">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sockel ${esc(c.ref)} – ${collect ? 'hämtkvitto' : 'leveranskvitto'}</title>
<style>
  body { font: 13px/1.45 system-ui, sans-serif; color: #111; max-width: 180mm; margin: 12mm auto; padding: 0 12px; }
  @media (max-width: 480px) { td.remarks { width: auto; } td.box { width: auto; } .sign { gap: 12px; } .blank { min-width: 30mm; } }
  h1 { font-size: 18px; margin: 0 0 2px; } h2 { font-size: 13px; margin: 18px 0 6px; }
  .en { color: #555; } table { width: 100%; border-collapse: collapse; }
  th, td { border: 1px solid #999; padding: 6px 8px; text-align: left; vertical-align: top; }
  td.box { text-align: center; width: 14mm; font-size: 16px; } td.remarks { width: 55mm; height: 9mm; }
  .blank { display: inline-block; min-width: 45mm; border-bottom: 1px solid #111; }
  .sign { display: flex; gap: 12mm; margin-top: 14mm; } .sign div { flex: 1; border-top: 1px solid #111; padding-top: 4px; }
  ul { padding-left: 18px; margin: 4px 0; }
</style>
</head>
<body>
<h1>${collect ? 'Hämtkvitto' : 'Leveranskvitto'} <span class="en">/ ${collect ? 'Handover receipt (collection)' : 'Delivery receipt'}</span></h1>
<p>Sockel · ${esc(c.ref)} · ${pieces} st / pieces · cirka / about ${orderWeightKg(items)} kg (beräknad / calculated)</p>
<p>Datum / Date: <span class="blank"></span> &nbsp; Plats / Place: <span class="blank"></span></p>
<h2>Delar <span class="en">/ Pieces</span></h2>
<table>
<thead><tr><th>#</th><th>Antal<br><span class="en">Qty</span></th><th>Del<br><span class="en">Piece</span></th><th>Kontr.<br><span class="en">Checked</span></th><th>Anmärkning<br><span class="en">Remarks</span></th></tr></thead>
<tbody>
${rows}
</tbody>
</table>
<h2>Utförande <span class="en">/ As ordered</span></h2>
<ul>
<li>${c.packing === 'flat' ? 'Platt paketerat, skruvförband / Flat-packed, screw joints' : 'Monterat och inplastat, ett kolli per del / Assembled and wrapped, one parcel per piece'}</li>
<li>${edges}</li>${c.cable && c.cable !== 'none' ? `\n<li>${c.cable === 'hole' ? 'Kabelöppning: hål i toppskivan / Cable opening: hole in the top' : c.cable === 'top' ? 'Kabelöppning: urtag vid golvet och hål i toppskivan / Cable opening: notch at the floor and hole in the top' : 'Kabelöppning: urtag vid golvet / Cable opening: notch at the floor'}${cleanPieces(c.cablePieces) ? ` (${esc(cleanPieces(c.cablePieces))})` : ''}</li>` : ''}${c.feet ? '\n<li>Ställbara fötter / Adjustable feet</li>' : ''}
<li>${c.matched ? 'Färg och ådring matchade inom varje del / Colour and grain matched within each piece' : 'Björkplywood BB/BB enligt sortering: lagningar och färgskillnader förekommer / Birch plywood BB/BB as graded: plugs and colour variation occur'}</li>
</ul>
<h2>Vid överlämnandet <span class="en">/ At handover</span></h2>
<ul>
<li>Delarna har kontrollerats tillsammans. Synliga skador är antecknade ovan. <span class="en">/ The pieces were checked together. Visible damage is noted above.</span></li>
<li>Antal foton / Number of photos: <span class="blank" style="min-width:15mm"></span></li>
<li>Risken för varan går över till köparen vid överlämnandet. <span class="en">/ The risk passes to the buyer at handover.</span></li>
<li>Fel som inte kunde ses vid överlämnandet anmäls skriftligen inom den tid som står i offerten. <span class="en">/ Defects that could not be seen at handover are reported in writing within the period stated in the quote.</span></li>
</ul>
${collect ? '' : `<h2>Om något är skadat <span class="en">/ If something is damaged</span></h2>
<ul id="damage-report">
<li>Synlig skada på pall eller kolli är antecknad på fraktsedeln eller i chaufförens handdator före kvittering: ☐ ja ☐ nej ☐ ingen skada <span class="en">/ Visible damage to the pallet or a parcel was noted on the waybill or the driver's handheld before signing: yes, no, no damage.</span></li>
<li>Skadad del (# i tabellen ovan) och vad som syns: <span class="blank"></span> <span class="en">/ Damaged piece (# in the table above) and what is seen.</span></li>
<li>Skada som upptäcks efter uppackning: meddela Sockel så snart som möjligt, med foton och ordernumret ${esc(c.ref)}. Transportörer vill ha besked inom 7 dagar. Spara delarna och emballaget tills ärendet är klart. <span class="en">/ Damage found after unpacking: tell Sockel as soon as possible, with photos and the order number. Carriers want to hear within 7 days. Keep the pieces and the packaging until it is settled.</span></li>
<li>Den lagstadgade rätten att reklamera fel påverkas inte. <span class="en">/ Statutory rights to complain about faults are not affected.</span></li>
</ul>
`}<div class="sign"><div>Köpare, namn och underskrift<br><span class="en">Buyer, name and signature</span></div><div>Sockel, namn och underskrift<br><span class="en">Sockel, name and signature</span></div></div>
</body>
</html>
`
}

export interface SpecSheetLabels {
  /** Page heading, e.g. "Specification". */
  heading: string
  /** Product name with sizes, e.g. "Podium 300 × 300 × 900 mm". */
  title: string
  /** Label and value pairs, in the order shown. */
  rows: [string, string][]
  /** Short paragraphs under the table: what the price is and is not. */
  notes: string[]
  /** Label in front of the link that reopens the design. */
  linkLabel: string
  link: string
  /** e.g. "Made on the site on 22 December 2026". */
  dated: string
}

/**
 * One printable page for a single design (session 26): sizes, material, weight, price with and
 * without VAT, the usual production time and the link that reopens the design, with the
 * dimension drawing on the same page. For the buyer who has to show the piece to someone else
 * before ordering (a student to a tutor or a school office, a technician to a purchaser).
 * The wording is passed in, so the page is in the language of the site. No new facts: every
 * value is one the configurator already shows.
 */
export function specSheetHtml(drawingSvg: string, l: SpecSheetLabels): string {
  const rows = l.rows.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')
  const notes = l.notes.map((n) => `<p>${esc(n)}</p>`).join('')
  const svg = drawingSvg.replace(/^<\?xml[^>]*>\s*/, '')
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(l.title)}</title>
<style>body{font:14px/1.45 system-ui,sans-serif;color:#111;max-width:720px;margin:24px auto;padding:0 16px}h1{font-size:20px;margin:0 0 2px}h2{font-size:15px;font-weight:400;color:#555;margin:0 0 16px}table{border-collapse:collapse;width:100%;margin:12px 0}th,td{text-align:left;padding:6px 8px;border-bottom:1px solid #ddd;vertical-align:top}th{width:38%;font-weight:600}svg{max-width:100%;height:auto;border:1px solid #ddd;margin:8px 0}p{margin:6px 0}.small{color:#555;font-size:12px}a{color:#111;word-break:break-all}@media print{body{margin:0 auto}}</style></head><body>
<h1>${esc(l.heading)}</h1><h2>${esc(l.title)}</h2>
<table>${rows}</table>
${svg}
${notes}
<p>${esc(l.linkLabel)} <a href="${esc(l.link)}">${esc(l.link)}</a></p>
<p class="small">${esc(l.dated)}</p>
</body></html>
`
}

export interface OrderSheetLabels {
  /** Page heading, e.g. "Sockel · Order sheet". */
  heading: string
  /** e.g. "8 pieces" or "8 pieces · SK-20261222-AB12". */
  title: string
  /** Column heads: piece, quantity, unit price, line price. */
  columns: [string, string, string, string]
  /** One row per order line; `detail` is the second line under the name (thickness, finish, weight). */
  lines: { name: string; detail: string; qty: number; unit: string; amount: string }[]
  /** Label and value pairs under the lines: subtotal, VAT, total, weight. */
  totals: [string, string][]
  /** Titled lists after the drawing: terms, a private buyer's conditions, the seller. Empty ones are left out. */
  sections: CopySection[]
  notes: string[]
  linkLabel: string
  link: string
  dated: string
}

/**
 * One printable page for a whole order (session 27): every line with quantity, unit price and
 * line price, the totals with and without VAT, the drawings of all lines, the terms and the
 * link that reopens the order. For the buyer who has to get the purchase approved by someone
 * else (a shop owner's partner or accountant, a purchaser) before sending anything. It says
 * itself that it is neither a quote nor an order. No new facts: every value is on the order page.
 */
export function orderSheetHtml(drawingSvg: string | string[], l: OrderSheetLabels): string {
  const head = l.columns.map((c, i) => `<th${i > 0 ? ' class="n"' : ''}>${esc(c)}</th>`).join('')
  const rows = l.lines
    .map(
      (r, i) =>
        `<tr><td>${i + 1}. ${esc(r.name)}<br><span class="small">${esc(r.detail)}</span></td><td class="n">${r.qty}</td><td class="n">${esc(r.unit)}</td><td class="n">${esc(r.amount)}</td></tr>`,
    )
    .join('')
  const totals = l.totals.map(([k, v]) => `<tr><th>${esc(k)}</th><td class="n">${esc(v)}</td></tr>`).join('')
  const sections = l.sections
    .filter((sec) => sec.lines.length > 0)
    .map((sec) => `<h3>${esc(sec.title)}</h3><ul>${sec.lines.map((line) => `<li>${esc(line)}</li>`).join('')}</ul>`)
    .join('')
  const notes = l.notes.map((n) => `<p>${esc(n)}</p>`).join('')
  // Session 28: a long order passes one drawing per line, so a printer can break the page between
  // drawings; a single drawing taller than a page cannot be split.
  const svg = (Array.isArray(drawingSvg) ? drawingSvg : [drawingSvg]).map((d) => d.replace(/^<\?xml[^>]*>\s*/, '')).join('\n')
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(l.heading)} ${esc(l.title)}</title>
<style>body{font:14px/1.45 system-ui,sans-serif;color:#111;max-width:760px;margin:24px auto;padding:0 16px}h1{font-size:20px;margin:0 0 2px}h2{font-size:15px;font-weight:400;color:#555;margin:0 0 16px}h3{font-size:14px;margin:18px 0 4px}table{border-collapse:collapse;width:100%;margin:12px 0}th,td{text-align:left;padding:6px 8px;border-bottom:1px solid #ddd;vertical-align:top}.n{text-align:right}td.n{white-space:nowrap}.totals{width:auto;margin-left:auto;min-width:55%}.totals td.n{white-space:normal}@media (max-width:560px){body{font-size:13px;padding:0 12px}th,td{padding:5px 4px}.totals{width:100%}}.totals tr:last-child th,.totals tr:last-child td{border-bottom:0}svg{max-width:100%;height:auto;border:1px solid #ddd;margin:8px 0}p{margin:6px 0}ul{margin:4px 0;padding-left:18px}.small{color:#555;font-size:12px}a{color:#111;word-break:break-all}@media print{body{margin:0 auto}thead{display:table-header-group}tr,li,h3+ul{break-inside:avoid}h3{break-after:avoid}.totals{break-inside:avoid}svg{break-inside:avoid;max-height:112mm;width:auto;display:block}@page{margin:14mm}}</style></head><body>
<h1>${esc(l.heading)}</h1><h2>${esc(l.title)}</h2>
<table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table>
<table class="totals">${totals}</table>
${notes}
${svg}
${sections}
<p>${esc(l.linkLabel)} <a href="${esc(l.link)}">${esc(l.link)}</a></p>
<p class="small">${esc(l.dated)}</p>
</body></html>
`
}

/**
 * The order as one machine-readable record (session 27, internal view). Everything a later
 * step needs without anyone retyping: the lines with their prices, the customer's choices, the
 * questions still open, and the workshop's side (parts, sheets to buy, parcels). It is what an
 * order store, the workshop's job sheet or the invoice would be filled from
 * (docs/AUTOMATION.md section 12). Contact details are not in it: they stay in the form post.
 */
export function orderRecordJson(items: OrderItem[], c: OrderChoices, reasons: ManualReason[], createdIso: string): string {
  const w = workOrder(items)
  const lines = items.map(({ design: d, qty, mark }, i) => {
    const q = quote(d)
    return {
      line: i + 1,
      // Session 31: the customer's own mark for the line, null when none.
      mark: mark || null,
      product: d.product,
      widthMm: d.width,
      depthMm: d.depth,
      heightMm: d.height,
      thicknessMm: d.thickness,
      finish: d.finish,
      joinery: d.joinery,
      qty,
      unitExVatKr: q.priceExVat,
      lineExVatKr: q.priceExVat * qty,
      unitWeightKg: Math.round(q.weightKg * 10) / 10,
    }
  })
  // The address is contact data: only its postcode zone goes into the record.
  const { ref, address, ...choices } = c
  const zone = c.handover === 'deliver' ? zoneForAddress(address ?? '') : null
  return (
    JSON.stringify(
      {
        schema: 'sockel-order/1',
        ref,
        created: createdIso,
        // Session 28. 'draft' until the request is sent; the later stage names are in docs/AUTOMATION.md section 12.
        status: ref.startsWith('SK-') ? 'received' : 'draft',
        dates: {
          received: ref.startsWith('SK-') ? createdIso : null,
          opening: c.deadline || null,
          receiveBy: c.receiveBy || null,
          quoted: null,
          approved: null,
          ready: null,
          handedOver: null,
          invoiced: null,
          paid: null,
        },
        priceBasis: 'indicative',
        lines,
        totalExVatKr: orderTotalExVat(items),
        choices,
        carrierZone: zone ? { postcode: zone.postcode, zone: zone.zone } : null,
        openQuestions: reasons,
        standardOrder: reasons.length === 0,
        workshop: {
          pieces: w.pieces,
          panels: w.panels,
          weightKg: Math.round(w.weightKg),
          sheets: w.sheets,
          parts: w.parts,
          parcels: w.parcels,
        },
      },
      null,
      2,
    ) + '\n'
  )
}

/** What `orderRecordJson()` writes, as far as the later steps read it (session 29). */
export interface OrderRecord {
  schema: 'sockel-order/1'
  ref: string
  created: string
  status: string
  dates: Record<string, string | null>
  lines: {
    line: number
    mark?: string | null
    product: string
    widthMm: number
    depthMm: number
    heightMm: number
    thicknessMm: number
    finish: string
    joinery?: string
    qty: number
    unitExVatKr: number
    lineExVatKr: number
  }[]
  totalExVatKr: number
  choices: Partial<OrderChoices>
  openQuestions: ManualReason[]
  standardOrder: boolean
  /** Session 31. Revision of the quote that went out last (1 = Q1). Absent before any quote. */
  quoteRevision?: number
  /** Session 31. The quote number the customer accepted, set with `dates.approved`. */
  approvedQuote?: string
  /**
   * Session 32. What the quote in force said beyond the pieces, kept so the invoice draft comes
   * from the record and nobody copies amounts from the quote by hand. No name or address.
   */
  quote?: { extras: { reason: ManualReason; kr: number }[]; totalExVatKr: number; readyDate: string; paymentDays: number | null; paymentText: string; /** Session 40: last day the quote can be approved. Absent in records quoted before that. */ validUntil?: string }
  /** Session 32. The number the accounting program gave the invoice, set with `dates.invoiced`. */
  invoiceNumber?: string
  /** Session 43. The Peppol ID the customer gave when approving on the site. An organisation's identifier, not a person's. */
  peppolId?: string
}

/**
 * Reads an order record back (session 29): the file from the internal view, or the
 * `orderRecord` field of a received request pasted as text. Returns a reason instead of a
 * record when the text is not one, and checks that the lines add up to the total so a
 * hand-edited file cannot slip a wrong sum into a quote.
 */
export function readOrderRecord(text: string): OrderRecord | { error: string } {
  let r: OrderRecord
  try {
    r = JSON.parse(text)
  } catch {
    return { error: 'Not JSON.' }
  }
  if (!r || r.schema !== 'sockel-order/1') return { error: 'Not a Sockel order record (schema sockel-order/1).' }
  if (!Array.isArray(r.lines) || r.lines.length === 0) return { error: 'The record has no lines.' }
  if (typeof r.ref !== 'string' || !r.dates || !Array.isArray(r.openQuestions)) return { error: 'The record is missing ref, dates or openQuestions.' }
  for (const l of r.lines) {
    if (!l || typeof l !== 'object') return { error: 'A line in the record is empty.' }
    if (![l.qty, l.unitExVatKr, l.lineExVatKr].every((n) => Number.isFinite(n))) return { error: `Line ${l.line}: quantity or price is not a number.` }
    if (!Number.isInteger(l.qty) || l.qty < 1 || l.qty > 99) return { error: `Line ${l.line}: the quantity must be a whole number from 1 to 99.` }
    // A mark is cleaned on the way in as well (session 31 verification): a hand-edited file cannot put a line break or markup into the job sheet.
    l.mark = cleanMark(l.mark) || null
    if (l.unitExVatKr * l.qty !== l.lineExVatKr) return { error: `Line ${l.line}: unit price × quantity is not the line total.` }
  }
  const sum = r.lines.reduce((n, l) => n + l.lineExVatKr, 0)
  if (sum !== r.totalExVatKr) return { error: `The lines add up to ${sum} but the record says ${r.totalExVatKr}.` }
  // Session 33 verification: every date is null or a real day (optionally with a time), stages do not run backwards, and
  // the payment days are a sane number, so a hand-edited file cannot blank the page or close an order on "hello".
  let before = ''
  for (const stage of recordStages) {
    const v = (r.dates as Record<string, unknown>)[stage]
    if (v === null || v === undefined) continue
    if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}($|T)/.test(v) || Number.isNaN(Date.parse(v)) || new Date(`${v.slice(0, 10)}T00:00:00Z`).toISOString().slice(0, 10) !== v.slice(0, 10)) return { error: `The date for "${stage}" in the record is not a day.` }
    if (v.slice(0, 10) < before) return { error: `The date for "${stage}" is before the step ahead of it.` }
    before = v.slice(0, 10)
  }
  if (r.quote && typeof r.quote === 'object' && r.quote.paymentDays !== null && Number.isFinite(r.quote.paymentDays) && (r.quote.paymentDays < 0 || r.quote.paymentDays > 365)) return { error: 'The payment days in the record must be from 0 to 365.' }
  // Session 32 verification: a hand-edited `quote` that is not the shape `markQuoted` writes is refused here, not in the page.
  if (r.quote !== undefined) {
    const q = r.quote
    const ok = q && typeof q === 'object' && Array.isArray(q.extras) && q.extras.every((x) => x && typeof x.reason === 'string' && Number.isFinite(x.kr) && x.kr >= 0) && Number.isFinite(q.totalExVatKr) && (q.paymentDays === null || (Number.isInteger(q.paymentDays) && q.paymentDays >= 0)) && typeof q.paymentText === 'string' && typeof q.readyDate === 'string'
    if (!ok) return { error: 'The quote amounts in the record cannot be read.' }
  }
  return r
}

/** The order's stages in the order they happen. A stage is reached when its date is filled in. */
export const recordStages = ['received', 'quoted', 'approved', 'ready', 'handedOver', 'invoiced', 'paid'] as const

/** Stages with their dates, and the first one not reached yet (null when all are). */
export function recordProgress(r: OrderRecord): { stages: { id: string; date: string | null }[]; next: string | null } {
  const stages = recordStages.map((id) => ({ id, date: r.dates[id] ?? null }))
  return { stages, next: stages.find((s) => s.date === null)?.id ?? null }
}

/**
 * Quote number (session 29): the order reference plus the revision, e.g. SK-20261223-AB12-Q1.
 * No counter has to be stored anywhere, the quote is found from the order, and a revised
 * quote (Q2) cannot be mistaken for the first. A draft record (not sent) has no quote number.
 */
export function quoteNumber(ref: string, revision = 1): string | null {
  return /^SK-\d{8}-[A-Z0-9]{4}$/.test(ref) && Number.isInteger(revision) && revision >= 1 ? `${ref}-Q${revision}` : null
}

/** What each open question asks the person writing the quote to fill in. English only (internal). */
const quoteBlank: Record<ManualReason, string> = {
  freight: 'Freight to the delivery address (carrier quote)',
  carryIn: 'Carrying in beyond the dock or street door (carrier quote)',
  flatPack: 'Flat packing (workshop)',
  edges: 'Rounded or chamfered edges (workshop)',
  matched: 'Colour and grain matching: extra sheets × sheet price + workshop time',
  cable: 'Cable opening: price per piece (workshop)',
  feet: 'Adjustable feet: hardware and fitting per piece (workshop)',
  load: 'Heaviest object: answer in words, no load figure until the load test',
  sample: 'Finish sample and postage',
  notes: 'The customer wrote notes: read them and answer',
  tight: 'The date is tighter than the usual production time: confirm with the workshop',
  pause: 'A production pause falls before the date: confirm with the workshop',
  rush: 'Faster than usual: date and price from the workshop',
  fixedDay: 'Delivery on an exact day (carrier quote)',
  wayIn: 'A piece does not pass the narrowest opening the customer measured: answer in words (another size, flat-packed, or built in two parts)',
  seating: 'Visitors will sit on the benches: answer yes or no in words, no load figure until the load test',
  reuse: 'The pieces will travel again: say in words whether reusable packaging (and flat-packing, if asked) is possible and what it costs',
}

/**
 * A quote draft filled from an order record (session 29), one self-contained HTML file.
 * It is a DRAFT for the person who writes the quote: every figure the site knows is filled
 * in, and everything that is the workshop's, the carrier's or YJ's to set is a visible blank,
 * never a guess. `seller` is the one-line seller text or null while the business is unregistered.
 */
export function quoteDraftHtml(r: OrderRecord, o: { vatRate: number; seller: string | null; todayIso: string; revision?: number }): string {
  // Session 61: an amount incl. VAT can end in .50; the öre are shown then instead of a rounded krona (the customer pages do the same since session 60).
  const kr = (n: number) => {
    const v = Math.round(n * 100) / 100
    return `${Number.isInteger(v) ? v.toLocaleString('sv-SE') : v.toLocaleString('sv-SE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kr`.replace(/\u00a0|\u202f/g, ' ')
  }
  const number = quoteNumber(r.ref, o.revision ?? 1)
  const blank = '<span class="blank">__________</span>'
  const rows = r.lines
    .map(
      (l) =>
        `<tr><td>${l.line}</td><td>${esc(productById(l.product).name)} ${l.widthMm} × ${l.depthMm} × ${l.heightMm} mm<br><small>${l.thicknessMm} mm birch plywood BB/BB, ${esc(finishes.find((f) => f.id === l.finish)?.label ?? l.finish)}</small></td><td class="n">${l.qty}</td><td class="n">${kr(l.unitExVatKr)}</td><td class="n">${kr(l.lineExVatKr)}</td></tr>`,
    )
    .join('')
  const open = r.openQuestions.map((q) => `<tr><td colspan="4">${esc(quoteBlank[q] ?? q)}</td><td class="n">${blank}</td></tr>`).join('')
  const c = r.choices
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Quote draft ${esc(number ?? r.ref)}</title><style>
body{font:14px/1.45 system-ui,sans-serif;color:#111;max-width:760px;margin:24px auto;padding:0 20px}
h1{font-size:20px;margin:0 0 4px}h2{font-size:14px;margin:22px 0 6px}
.draft{border:2px solid #111;padding:6px 10px;margin:0 0 16px;font-weight:600}
table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:6px 8px;border-bottom:1px solid #ccc;vertical-align:top}
thead{display:table-header-group}tr{break-inside:avoid}.n{text-align:right;white-space:nowrap}small{color:#444;overflow-wrap:anywhere}
.blank{display:inline-block;min-width:90px;border-bottom:1px solid #111;color:transparent}
ul{padding-left:18px;margin:4px 0}@media print{body{margin:0}}
</style></head><body>
<p class="draft">DRAFT, not sent. Fill in every blank before this goes to the customer. Figures here come from the order record; blanks are the workshop's, the carrier's or the seller's to set.</p>
<h1>Quote ${esc(number ?? '(no number: the record is a draft that was never sent)')}</h1>
<p>Order ${esc(r.ref)} · request received ${esc((r.dates.received ?? '').slice(0, 10) || 'not yet')} · draft made ${esc(o.todayIso)}<br>
Customer: ${c.customer === 'private' ? 'private person' : 'company or organisation'} (name and address are in the request, not in the record)<br>
Seller: ${o.seller ? esc(o.seller) : blank + ' (not registered yet)'}</p>
<h2>Pieces</h2>
<table><thead><tr><th>#</th><th>Piece</th><th class="n">Qty</th><th class="n">Unit ex VAT</th><th class="n">Line ex VAT</th></tr></thead><tbody>${rows}
<tr><td colspan="4"><strong>Pieces, ex VAT</strong></td><td class="n"><strong>${kr(r.totalExVatKr)}</strong></td></tr>
${open}
<tr><td colspan="4">Total ex VAT${r.openQuestions.length ? ' (pieces + the blanks above)' : ''}</td><td class="n">${r.openQuestions.length ? blank : kr(r.totalExVatKr)}</td></tr>
<tr><td colspan="4">VAT ${Math.round(o.vatRate * 100)} %</td><td class="n">${r.openQuestions.length ? blank : kr(r.totalExVatKr * o.vatRate)}</td></tr>
<tr><td colspan="4"><strong>Total incl. VAT</strong></td><td class="n"><strong>${r.openQuestions.length ? blank : kr(r.totalExVatKr * (1 + o.vatRate))}</strong></td></tr>
</tbody></table>
<h2>Handover and dates</h2>
<ul>
<li>${c.handover === 'collect' ? 'Collected by the customer near Malmö (no freight)' : 'Delivered'}${c.packing === 'flat' ? ', flat-packed' : ', assembled'}</li>
<li>Opening or date needed: ${esc(c.deadline || 'none given')} · latest day to receive: ${esc(c.receiveBy || 'none given')}</li>
<li>Ready date after approval: ${blank} (the workshop confirms)</li>
<li>This quote is valid until: ${blank}</li>
<li>Payment: ${c.customer === 'private' ? blank : `invoice after delivery, no advance payment, ${blank} days net`}</li>
<li>Permitted deviation on outer sizes: ± ${blank} mm</li>
${c.customer === 'private' ? `<li>Right of withdrawal: ${blank} (applies if every piece is an unchanged suggested size; see docs/OPS.md)</li>` : ''}
</ul>
<h2>To check before sending</h2>
<ul><li>${r.standardOrder ? 'Standard choices only: no open questions in the record.' : `${r.openQuestions.length} open question(s): ${esc(r.openQuestions.join(', '))}.`}</li>
<li>Prices in the record are indicative (calculated by the site). Compare with the workshop's price list.</li>${c.handover === 'deliver' && c.bothTotals ? '<li id="draft-both-totals">The customer asked for two totals: with delivery, and for collection near Malmö. The quote prints the second one itself (the total without freight, carry-in and fixed day).</li>' : ''}${c.belongsWith ? `<li id="draft-belongs">Belongs with ${esc(c.belongsWith)}: quote the two together, with one freight line.</li>` : ''}${r.lines.some((x) => x.product === 'platform') ? '<li id="draft-floor">Floor plinth in the order: sold for objects only, not a stage or a step. No load figure has been promised.</li>' : ''}</ul>
</body></html>\n`
}

/** Open questions answered with a price (0 kr means "no charge") and those answered in words (session 30). */
export const pricedReasons: ManualReason[] = ['freight', 'carryIn', 'flatPack', 'edges', 'matched', 'cable', 'feet', 'sample', 'rush', 'fixedDay']
export const wordReasons: ManualReason[] = ['load', 'notes', 'tight', 'pause', 'wayIn', 'seating', 'reuse']

/**
 * What the person writing the quote fills in for one order (session 30): exactly the blanks
 * of `quoteDraftHtml`. Nothing here has a default, so a quote never carries a figure nobody typed.
 */
export interface QuoteAnswers {
  /** kr ex VAT per priced open question. */
  amounts: Partial<Record<ManualReason, number | null>>
  /** One sentence per open question answered in words. */
  words: Partial<Record<ManualReason, string>>
  /** Name and address of the customer, from the request (the record does not hold them). */
  customer: string
  /** YYYY-MM-DD. */
  readyDate: string
  validUntil: string
  /** Organisations: days net after delivery. */
  paymentDays: number | null
  /** Private buyers: how they pay, in words. */
  paymentText: string
  toleranceMm: number | null
  /** Private buyers: whether the 14-day right of withdrawal applies to this order, in words. */
  withdrawal: string
}

/** Session 48: the language a record was written in, 'en' when the record does not say (older records). */
export const recordLanguage = (r: OrderRecord): 'en' | 'sv' => (r.choices.language === 'sv' ? 'sv' : 'en')

export const emptyQuoteAnswers = (): QuoteAnswers => ({ amounts: {}, words: {}, customer: '', readyDate: '', validUntil: '', paymentDays: null, paymentText: '', toleranceMm: null, withdrawal: '' })

/** A real calendar day written YYYY-MM-DD (session 41: 2027-99-99 used to pass). */
export const isIsoDay = (d: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return false
  const t = Date.parse(`${d}T00:00:00Z`)
  return Number.isFinite(t) && new Date(t).toISOString().slice(0, 10) === d
}

/** Every blank still open, in the words of the internal view. An empty list means the quote can be made. */
/**
 * Session 57 (verification 56, X1): words for the internal view when the quote can be made but the days sit oddly:
 * approving on the last valid day would leave less than the usual production time before the ready day.
 */
export function quoteDayWarnings(a: Pick<QuoteAnswers, 'readyDate' | 'validUntil'>, usualReadyFromValidUntil: string, pauses: { from: string; to: string; confirmed?: boolean }[] = []): string[] {
  if (!isIsoDay(a.readyDate) || !isIsoDay(a.validUntil) || a.validUntil >= a.readyDate) return []
  const out: string[] = []
  if (usualReadyFromValidUntil > a.readyDate)
    out.push(`Approved on the last valid day (${a.validUntil}), the usual production time would end on ${usualReadyFromValidUntil}, after the ready date ${a.readyDate}. Shorten the validity or move the ready date, unless the workshop has confirmed the shorter time.`)
  // Session 58 (verification 57, Y4): the usual production time is a plain sum and does not count a pause in production.
  const pause = pauseWithin(a.validUntil, a.readyDate, pauses)
  if (pause) out.push(`A pause in production (${pause.from} to ${pause.to}${pause.confirmed === false ? ', not confirmed' : ''}) lies between the last valid day ${a.validUntil} and the ready date ${a.readyDate}. The usual production time does not count it: check the ready date with the workshop.`)
  return out
}

/**
 * Session 58. What was pasted into the internal view may be the record alone or the whole received request:
 * a JSON object with the form's fields (`orderRecord` as a string or an object), or lines of "field: value".
 * Returns the record's text and, when the fields are there, the customer block for the quote
 * (organisation, name, invoice address or else delivery address). Nothing is guessed: a field that is
 * not found is left out, and a record pasted alone gives an empty customer block.
 */
export function readRequestPaste(text: string): { recordText: string; customer: string } {
  const block = (raw: Record<string, unknown>) => {
    // Verification 58 (Z6): a key is found whatever its case or spacing ("Name", "Delivery Address", "delivery_address").
    const f: Record<string, unknown> = {}
    // The form's own spelling stands first; a key that differs only in case or spacing fills what is still empty.
    for (const [k, v] of Object.entries(raw)) if (/^[a-z][A-Za-z]*$/.test(k)) f[k.toLowerCase()] = v
    for (const [k, v] of Object.entries(raw)) {
      const key = k.toLowerCase().replace(/[\s_-]/g, '')
      if (f[key] === undefined) f[key] = v
    }
    const s = (k: string) => (typeof f[k.toLowerCase()] === 'string' ? (f[k.toLowerCase()] as string).trim() : '')
    return [s('organisation'), s('name'), s('invoiceAddress') || s('deliveryAddress')].filter((x) => x !== '').join('\n')
  }
  const trimmed = text.trim()
  try {
    const j = JSON.parse(trimmed) as unknown
    if (j && typeof j === 'object' && !Array.isArray(j)) {
      const o = j as Record<string, unknown>
      if (o.schema === 'sockel-order/1') return { recordText: trimmed, customer: '' }
      const fields = (o.orderRecord === undefined && o.data && typeof o.data === 'object' ? o.data : o) as Record<string, unknown>
      const rec = fields.orderRecord ?? Object.entries(fields).find(([k]) => k.toLowerCase().replace(/[\s_-]/g, '') === 'orderrecord')?.[1]
      if (typeof rec === 'string') return { recordText: rec, customer: block(fields) }
      if (rec && typeof rec === 'object') return { recordText: JSON.stringify(rec), customer: block(fields) }
    }
  } catch {
    // not JSON as a whole: look for the record inside the text
  }
  // The record is sent pretty-printed, so the space after the brace is not fixed.
  const start = trimmed.search(/\{\s*"(?:schema"\s*:\s*"sockel-order\/1"|sockelWithdrawal"\s*:)/)
  if (start < 0) return { recordText: trimmed, customer: '' }
  let depth = 0
  let inString = false
  let end = -1
  for (let i = start; i < trimmed.length; i++) {
    const ch = trimmed[i]
    if (inString) {
      if (ch === '\\') i++
      else if (ch === '"') inString = false
    } else if (ch === '"') inString = true
    else if (ch === '{') depth++
    else if (ch === '}' && --depth === 0) {
      end = i
      break
    }
  }
  if (end < 0) return { recordText: trimmed, customer: '' }
  // "field: value" lines; a value runs on over the following lines until the next known field name.
  const known = /^(website|organisation|orgNumber|reference|name|email|phone|copyTo|deliveryAddress|invoiceAddress|receivingHours|deadline|receiveBy|heaviestObjectKg|heaviestOn|narrowestMm|accessDetails|cablePieces|notes|form-name|invoiceTo|customerType|handover|orderRef|language|items|weightKg|lineValues|matched|packing|deliveryAccess|deliveryZone|speed|exactDeliveryDay|ifNotSuitable|benchUse|quoteWantedBy|travelAgain|totalForCollectionToo|belongsWith|replaces|collectionTimes|edges|cableOpening|adjustableFeet|invoiceMethod|placement|sample|consumerNotice|consumerAck|manualReasons|jobSheet|handling|totalExVat|orderRecord)\s*[:=\t]\s*(.*)$/i
  const fields: Record<string, string> = {}
  let current = ''
  for (const line of (trimmed.slice(0, start) + '\n' + trimmed.slice(end + 1)).split(/\r?\n/)) {
    // Verification 59: "Delivery Address: …" and "delivery_address: …" are the same field as "deliveryAddress: …".
    const m = known.exec(line.trim().replace(/^([A-Za-z]+)[ _-]([A-Za-z]+)(\s*[:=\t])/, '$1$2$3'))
    if (m) {
      current = Object.keys({ organisation: 1, name: 1, invoiceAddress: 1, deliveryAddress: 1 }).find((k) => k.toLowerCase() === m[1].toLowerCase()) ?? ''
      // Verification 58 (Z2): the first value of a field stands; a later line that starts like a field name (inside the notes, say) does not replace it.
      if (current && fields[current] !== undefined) current = ''
      else if (current) fields[current] = m[2]
    } else if (line.trim() === '' || line.trim() === '--') {
      // Verification 58 (Z4), narrowed after verification 59: an empty line or a signature mark ends the value (a mail footer).
      // A line shaped like "Label: …" stays in the value: "Att: Anna" inside an address cannot be told from a foreign label,
      // and a line too many in a block that is read before the quote goes out is better than an address cut short.
      current = ''
    } else if (current) fields[current] += `\n${line.trim()}`
  }
  return { recordText: trimmed.slice(start, end + 1), customer: block(fields) }
}

export function quoteMissing(r: OrderRecord, a: QuoteAnswers, todayIso?: string, seller?: string | null): string[] {
  const out: string[] = []
  if (quoteNumber(r.ref) === null) out.push('The record was never sent (no SK- reference), so it has no quote number')
  if (a.customer.trim() === '') out.push('Customer name and address')
  for (const q of r.openQuestions) {
    if (pricedReasons.includes(q)) {
      const n = a.amounts[q]
      if (n === null || n === undefined || !Number.isFinite(n) || n < 0) out.push(quoteBlank[q] ?? q)
    } else if ((a.words[q] ?? '').trim() === '') out.push(quoteBlank[q] ?? q)
  }
  if (!isIsoDay(a.readyDate) || (todayIso !== undefined && a.readyDate < todayIso)) out.push('Ready date (not in the past)')
  if (!isIsoDay(a.validUntil) || (todayIso !== undefined && a.validUntil < todayIso)) out.push('Valid until (not in the past)')
  // Session 57 (verification 56, X1): the quote says the ready day holds if it is approved by the valid-until day, so that day has to come before the ready day.
  if (isIsoDay(a.readyDate) && isIsoDay(a.validUntil) && a.validUntil >= a.readyDate) out.push('Valid until must be before the ready date (the quote says the ready day holds if approved by then)')
  if (r.choices.customer === 'private') {
    if (a.paymentText.trim() === '') out.push('How the private buyer pays')
    if (a.withdrawal.trim() === '') out.push('Right of withdrawal')
    // Session 38: a private buyer must be told who the seller is before the contract (lagen om distansavtal 2 kap. 2 §), so no quote without it.
    if (seller === null) out.push('Seller details for a private buyer (name, organisation number, address, phone, e-mail in site.ts)')
  } else if (a.paymentDays === null || !Number.isInteger(a.paymentDays) || a.paymentDays <= 0) out.push('Payment days (0 is read as not filled in)')
  if (a.toleranceMm === null || !Number.isFinite(a.toleranceMm) || a.toleranceMm <= 0) out.push('Permitted deviation (mm; 0 is read as not filled in)')
  return out
}

/** Pieces plus every priced answer, ex VAT. */
export function quoteTotalExVat(r: OrderRecord, a: QuoteAnswers): number {
  return r.totalExVatKr + r.openQuestions.filter((q) => pricedReasons.includes(q)).reduce((n, q) => n + (a.amounts[q] ?? 0), 0)
}

/**
 * Session 45: the total if the customer collects near Malmö instead, ex VAT: the quote's total
 * without the lines that exist only for a delivery. Null when the customer did not ask for it.
 */
export function quoteCollectTotalExVat(r: OrderRecord, a: QuoteAnswers): number | null {
  if (r.choices.handover !== 'deliver' || r.choices.bothTotals !== true) return null
  const onlyDelivery: ManualReason[] = ['freight', 'carryIn', 'fixedDay']
  return quoteTotalExVat(r, a) - r.openQuestions.filter((q) => onlyDelivery.includes(q)).reduce((n, q) => n + (a.amounts[q] ?? 0), 0)
}

const quoteLabels = {
  en: {
    title: 'Quote',
    specimen: 'SPECIMEN: the seller is not registered yet, so this is not an offer.',
    order: 'Order',
    date: 'Date',
    validUntil: 'Valid until',
    customer: 'Customer',
    seller: 'Seller',
    pieces: 'Pieces',
    cols: ['#', 'Piece', 'Qty', 'Unit ex VAT', 'Line ex VAT'],
    colsInc: ['#', 'Piece', 'Qty', 'Unit incl. VAT', 'Line incl. VAT'],
    piecesSumInc: 'Pieces, incl. VAT',
    ofWhichVat: 'of which VAT',
    mark: 'Your mark',
    replaces: 'Replaces quote',
    plywood: 'mm birch plywood BB/BB',
    piecesSum: 'Pieces, ex VAT',
    totalEx: 'Total ex VAT',
    vat: 'VAT',
    totalInc: 'Total incl. VAT',
    collectTotal: 'If you collect near Malmö instead (no freight), total ex VAT. You choose when you approve.',
    collectTotalInc: 'If you collect near Malmö instead (no freight), total incl. VAT. You choose when you approve.',
    included: 'included',
    terms: 'Delivery and terms',
    delivered: 'Delivered to the address in your request',
    risk: 'Delivery terms: delivered free to that address (fritt levererat). We arrange the transport, and the risk for the pieces passes to you when they have arrived there.',
    collected: 'Collected near Malmö at a booked time, no freight',
    unloading: { kerb: 'Unloaded at the street door (standard)', dock: 'Unloaded at your loading dock (standard)', ground: 'Carried indoors, ground floor: its price is a line above', upstairs: 'Carried indoors, stairs or lift: its price is a line above' } as Record<string, string>,
    assembled: 'assembled',
    flat: 'flat-packed',
    hours: 'Someone receives the delivery',
    ready: 'Ready for delivery or collection',
    approveBy: (day: string) => `This ready day holds if the quote is approved by ${day}. After that day a new quote sets a new one.`,
    needed: 'Opening or date you need the pieces',
    latest: 'Latest day you can receive',
    exact: 'Delivery booked for exactly',
    payOrg: (n: number) => `Payment: invoice after delivery, ${n} days net. No advance payment.`,
    pay: 'Payment',
    tolerance: (n: number) => `Permitted deviation on outer sizes: ± ${n} mm`,
    withdrawal: 'Right of withdrawal',
    answers: 'Answers to your request',
    yourRef: 'Your reference',
    project: 'Project',
    cableIn: 'in',
    cableKinds: { base: 'notch at the floor', top: 'notch at the floor and hole in the top', hole: 'hole in the top only' },
    peppolMissing: 'Peppol ID for the invoice: missing. Fill it in when you approve on the page below.',
    internalTitle: 'For your internal approval',
    internal: (sum: string) => `Approved, total incl. VAT ${sum}. Name, date, signature:`,
    internalNote: 'This signature is not sent to Sockel. The order is placed on the page linked below.',
    benchObjects: 'The benches are for objects only, as you stated. They are not quoted as seating.',
    accept: 'To accept, reply in writing with the quote number. We then send drawings, and nothing is built until you have approved them.',
    acceptOnSite: (url: string, number: string) => `To answer this quote (approve, ask for a change or decline), open <a id="answer-link" href="${url}">the answer page for ${number}</a><span class="print-url"> (${url})</span>. A written reply with the quote number works as well. Nothing is built until the quote and its drawings are approved.`,
    reasons: { freight: 'Freight to your address', carryIn: 'Carrying in beyond the dock or street door', flatPack: 'Flat packing', edges: 'Rounded or chamfered edges', matched: 'Colour and grain matching', cable: 'Cable opening', feet: 'Adjustable feet', sample: 'Finish sample and postage', rush: 'Faster production', fixedDay: 'Delivery on an exact day', load: 'Heaviest object', notes: 'Your notes', tight: 'Your date', pause: 'Production pause before your date', wayIn: 'The way in', seating: 'Seating on the benches', reuse: 'Moving the pieces again' } as Record<ManualReason, string>,
  },
  sv: {
    title: 'Offert',
    specimen: 'PROV: säljaren är inte registrerad än, så detta är inget anbud.',
    order: 'Beställning',
    date: 'Datum',
    validUntil: 'Giltig till',
    customer: 'Kund',
    seller: 'Säljare',
    pieces: 'Möbler',
    cols: ['#', 'Möbel', 'Antal', 'À-pris exkl. moms', 'Rad exkl. moms'],
    colsInc: ['#', 'Möbel', 'Antal', 'À-pris inkl. moms', 'Rad inkl. moms'],
    piecesSumInc: 'Möbler, inkl. moms',
    ofWhichVat: 'varav moms',
    mark: 'Er märkning',
    replaces: 'Ersätter offert',
    plywood: 'mm björkplywood BB/BB',
    piecesSum: 'Möbler, exkl. moms',
    totalEx: 'Summa exkl. moms',
    vat: 'Moms',
    totalInc: 'Summa inkl. moms',
    collectTotal: 'Om ni hämtar nära Malmö i stället (ingen frakt), summa exkl. moms. Ni väljer när ni godkänner.',
    collectTotalInc: 'Om du hämtar nära Malmö i stället (ingen frakt), summa inkl. moms. Du väljer när du godkänner.',
    included: 'ingår',
    terms: 'Leverans och villkor',
    delivered: 'Levereras till adressen i er förfrågan',
    risk: 'Leveransvillkor: fritt levererat till den adressen. Vi ordnar transporten, och risken för möblerna går över när de har kommit fram dit.',
    collected: 'Hämtas nära Malmö på bokad tid, ingen frakt',
    unloading: { kerb: 'Lossas vid porten (standard)', dock: 'Lossas vid er lastkaj (standard)', ground: 'Inbärning, markplan: priset står på en rad ovan', upstairs: 'Inbärning via trappa eller hiss: priset står på en rad ovan' } as Record<string, string>,
    assembled: 'monterad',
    flat: 'platt emballerad',
    hours: 'Någon tar emot leveransen',
    ready: 'Klar för leverans eller hämtning',
    approveBy: (day: string) => `Dagen gäller om offerten godkänns senast ${day}. Därefter sätter en ny offert en ny dag.`,
    needed: 'Öppning eller datum då ni behöver möblerna',
    latest: 'Sista dag ni kan ta emot',
    exact: 'Leverans bokad till exakt',
    payOrg: (n: number) => `Betalning: faktura efter leverans, ${n} dagar netto. Inget förskott.`,
    pay: 'Betalning',
    tolerance: (n: number) => `Tillåten avvikelse på yttermått: ± ${n} mm`,
    withdrawal: 'Ångerrätt',
    answers: 'Svar på er förfrågan',
    yourRef: 'Er referens',
    project: 'Projekt',
    cableIn: 'i',
    cableKinds: { base: 'urtag vid golvet', top: 'urtag vid golvet och hål i toppskivan', hole: 'bara hål i toppskivan' },
    peppolMissing: 'Peppol-ID för fakturan saknas. Fyll i det när ni godkänner på sidan nedan.',
    internalTitle: 'För ert interna godkännande',
    internal: (sum: string) => `Godkänns, summa inkl. moms ${sum}. Namn, datum, underskrift:`,
    internalNote: 'Underskriften skickas inte till Sockel. Beställningen görs på sidan som länkas nedan.',
    benchObjects: 'Bänkarna är endast för föremål, enligt er uppgift. De offereras inte som sittplatser.',
    accept: 'För att acceptera: svara skriftligt och ange offertnumret. Sedan skickar vi ritningar, och inget byggs förrän ni har godkänt dem.',
    acceptOnSite: (url: string, number: string) => `Svara på offerten (godkänn, be om en ändring eller tacka nej) här: <a id="answer-link" href="${url}">svarssidan för ${number}</a><span class="print-url"> (${url})</span>. Ett skriftligt svar med offertnumret går också bra. Inget byggs förrän offerten och ritningarna är godkända.`,
    reasons: { freight: 'Frakt till er adress', carryIn: 'Inbärning förbi lastkaj eller port', flatPack: 'Platt emballage', edges: 'Rundade eller fasade kanter', matched: 'Matchning av färg och ådring', cable: 'Kabelöppning', feet: 'Ställbara fötter', sample: 'Ytprov och porto', rush: 'Snabbare tillverkning', fixedDay: 'Leverans en exakt dag', load: 'Tyngsta föremål', notes: 'Era anteckningar', tight: 'Ert datum', pause: 'Produktionsuppehåll före ert datum', wayIn: 'Vägen in', seating: 'Sittplats på bänkarna' } as Record<ManualReason, string>,
  },
}

/**
 * The customer's quote (session 30): the draft with every blank filled, in English or Swedish,
 * one self-contained HTML file that prints. Returns the list of open blanks instead of a file
 * while anything is missing, so a quote cannot go out with a gap. While the seller is not
 * registered the file is marked as a specimen and is not an offer. `names` gives the piece and
 * finish names in the quote's language (they live in the site's dictionaries).
 */
export function quoteHtml(
  r: OrderRecord,
  a: QuoteAnswers,
  o: { vatRate: number; seller: string | null; todayIso: string; lang: 'en' | 'sv'; revision?: number; /** Address of the site (origin + path). With it the quote links to its answer page. */ siteUrl?: string; names: { product: (id: string) => string; finish: (id: string) => string } },
): string | { missing: string[] } {
  const missing = quoteMissing(r, a, o.todayIso)
  if (missing.length) return { missing }
  const l = quoteLabels[o.lang]
  // Session 61: an amount incl. VAT can end in .50; the öre are shown then instead of a rounded krona (the customer pages do the same since session 60).
  const kr = (n: number) => {
    const v = Math.round(n * 100) / 100
    return `${Number.isInteger(v) ? v.toLocaleString('sv-SE') : v.toLocaleString('sv-SE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kr`.replace(/\u00a0|\u202f/g, ' ')
  }
  // Session 44 (E8): the line a manager signs shows the same figure as the answer page, öre included when there are any.
  const krOre = (n: number) => {
    const v = Math.round(n * 100) / 100
    return Number.isInteger(v) ? kr(v) : `${v.toLocaleString('sv-SE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\u00a0|\u202f/g, ' ')} kr`
  }
  const revision = o.revision ?? 1
  const number = quoteNumber(r.ref, revision)!
  const c = r.choices
  // Session 31: a private buyer reads every amount including VAT (prisinformationslagen: the price
  // to a consumer is the price with VAT), with öre kept so the lines add up to the total exactly.
  const inc = c.customer === 'private' && o.vatRate > 0
  const f = inc ? 1 + o.vatRate : 1
  const amount = (n: number) => {
    const v = Math.round(n * f * 100) / 100
    return inc && !Number.isInteger(v) ? `${v.toLocaleString('sv-SE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\u00a0|\u202f/g, ' ')} kr` : kr(v)
  }
  const cols = inc ? l.colsInc : l.cols
  const rows = r.lines
    .map(
      (x) =>
        `<tr><td>${x.line}</td><td>${esc(o.names.product(x.product))} ${x.widthMm} × ${x.depthMm} × ${x.heightMm} mm<br><small>${x.thicknessMm} ${l.plywood}, ${esc(o.names.finish(x.finish))}${x.mark ? ` · ${l.mark}: ${esc(x.mark)}` : ''}</small></td><td class="n">${x.qty}</td><td class="n">${amount(x.unitExVatKr)}</td><td class="n">${amount(x.lineExVatKr)}</td></tr>`,
    )
    .join('')
  const priced = r.openQuestions
    .filter((q) => pricedReasons.includes(q))
    .map((q) => `<tr><td colspan="4">${esc(l.reasons[q])}${q === 'cable' ? `: ${l.cableKinds[c.cable === 'hole' ? 'hole' : c.cable === 'top' ? 'top' : 'base']}` : ''}${q === 'cable' && cleanPieces(c.cablePieces) ? ` (${l.cableIn} ${esc(cleanPieces(c.cablePieces))})` : ''}${a.words[q]?.trim() ? `<br><small>${esc(a.words[q]!.trim())}</small>` : ''}</td><td class="n">${a.amounts[q] === 0 ? l.included : amount(a.amounts[q]!)}</td></tr>`)
    .join('')
  const worded = r.openQuestions.filter((q) => wordReasons.includes(q))
  const total = quoteTotalExVat(r, a)
  // Session 45: asked for on the order page ("show the total for collection too"), so the choice is made in the quote, not by e-mail.
  const collectTotal = quoteCollectTotalExVat(r, a)
  const collectRow =
    collectTotal === null ? '' : `<tr id="quote-collect-total"><td colspan="4">${inc ? l.collectTotalInc : l.collectTotal}</td><td class="n">${amount(collectTotal)}</td></tr>`
  const sumRows = inc
    ? `<tr><td colspan="4"><strong>${l.totalInc}</strong></td><td class="n"><strong>${amount(total)}</strong></td></tr><tr><td colspan="4">${l.ofWhichVat} ${Math.round(o.vatRate * 100)} %</td><td class="n">${amount(total - total / f)}</td></tr>`
    : `<tr><td colspan="4"><strong>${l.totalEx}</strong></td><td class="n"><strong>${kr(total)}</strong></td></tr>${o.vatRate > 0 ? `<tr><td colspan="4">${l.vat} ${Math.round(o.vatRate * 100)} %</td><td class="n">${kr(total * o.vatRate)}</td></tr><tr><td colspan="4"><strong>${l.totalInc}</strong></td><td class="n"><strong>${kr(total * (1 + o.vatRate))}</strong></td></tr>` : ''}`
  return `<!doctype html><html lang="${o.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${l.title} ${esc(number)}</title><style>
body{font:14px/1.45 system-ui,sans-serif;color:#111;max-width:760px;margin:24px auto;padding:0 20px}
h1{font-size:20px;margin:0 0 4px}h2{font-size:14px;margin:22px 0 6px}
.specimen{border:2px solid #111;padding:6px 10px;margin:0 0 16px;font-weight:600}
.scroll{overflow-x:auto}table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:6px 8px;border-bottom:1px solid #ccc;vertical-align:top}
thead{display:table-header-group}tr{break-inside:avoid}.n{text-align:right;white-space:nowrap}small{color:#444;overflow-wrap:anywhere}
.who{white-space:pre-line}ul{padding-left:18px;margin:4px 0}@media (max-width:480px){body{padding:0 12px;font-size:13px}th,td{padding:5px 4px}th.n{white-space:normal}}@media print{body{margin:0}}
.print-url{display:none}@media print{.print-url{display:inline;font-size:11px;word-break:break-all}}</style></head><body>
${o.seller ? '' : `<p class="specimen">${l.specimen}</p>`}<h1>${l.title} ${esc(number)}</h1>
<p>${l.order} ${esc(r.ref)} · ${l.date} ${esc(o.todayIso)} · ${l.validUntil} ${esc(a.validUntil)}${revision > 1 ? ` · ${l.replaces} ${esc(quoteNumber(r.ref, revision - 1)!)}` : ''}</p>
<p class="who"><strong>${l.customer}</strong>\n${esc(a.customer.trim())}</p>
${cleanPieces(c.reference) ? `<p id="quote-reference">${l.yourRef}: ${esc(cleanPieces(c.reference))}</p>` : ''}${cleanPieces(c.project) ? `<p id="quote-project">${l.project}: ${esc(cleanPieces(c.project))}</p>` : ''}
${o.seller ? `<p><strong>${l.seller}</strong><br>${esc(o.seller)}</p>` : ''}
<h2>${l.pieces}</h2>
<div class="scroll"><table><thead><tr><th>${cols[0]}</th><th>${cols[1]}</th><th class="n">${cols[2]}</th><th class="n">${cols[3]}</th><th class="n">${cols[4]}</th></tr></thead><tbody>${rows}
<tr><td colspan="4">${inc ? l.piecesSumInc : l.piecesSum}</td><td class="n">${amount(r.totalExVatKr)}</td></tr>
${priced}
${sumRows}
${collectRow}
</tbody></table></div>
<h2>${l.terms}</h2>
<ul>
<li>${c.handover === 'collect' ? l.collected : l.delivered}, ${c.packing === 'flat' ? l.flat : l.assembled}</li>
${c.handover !== 'collect' ? `<li id="quote-unloading">${l.unloading[c.access ?? 'kerb'] ?? l.unloading.kerb}</li>` : ''}
${c.handover !== 'collect' ? `<li id="delivery-terms">${l.risk}</li>` : ''}
${c.handover !== 'collect' && c.receivingHours ? `<li>${l.hours}: ${esc(c.receivingHours)}</li>` : ''}
${c.deadline ? `<li>${l.needed}: ${esc(c.deadline)}</li>` : ''}
${c.receiveBy ? `<li>${c.exactDay && c.handover !== 'collect' ? l.exact : l.latest}: ${esc(c.receiveBy)}</li>` : ''}
<li>${l.ready}: ${esc(a.readyDate)}</li>
<li id="quote-approve-by">${l.approveBy(esc(a.validUntil))}</li>
<li>${c.customer === 'private' ? `${l.pay}: ${esc(a.paymentText.trim())}` : l.payOrg(a.paymentDays!)}</li>
<li>${l.tolerance(a.toleranceMm!)}</li>
${c.customer === 'private' ? `<li>${l.withdrawal}: ${esc(a.withdrawal.trim())}</li>` : ''}
${c.benchUse === 'objects' ? `<li id="quote-bench-use">${l.benchObjects}</li>` : ''}
</ul>
${worded.length ? `<h2>${l.answers}</h2><ul>${worded.map((q) => `<li>${esc(l.reasons[q])}: ${esc(a.words[q]!.trim())}</li>`).join('')}</ul>` : ''}
${c.customer !== 'private' && c.invoice === 'peppol' && c.peppolMissing === true ? `<p id="quote-peppol">${l.peppolMissing}</p>` : ''}
${c.customer !== 'private' ? `<div id="internal-approval" style="border:1px solid #111;padding:8px 12px;margin:18px 0;break-inside:avoid"><strong>${l.internalTitle}</strong><p style="margin:14px 0 6px">${l.internal(krOre(total * (1 + o.vatRate)))} <span style="display:inline-block;min-width:260px;border-bottom:1px solid #111">&nbsp;</span></p><small>${l.internalNote}</small></div>` : ''}
<p id="how-to-answer">${o.siteUrl ? l.acceptOnSite(`${o.siteUrl}?${answerLinkQuery(number, total, a.validUntil, inc, o.lang, collectTotal, { pieces: r.lines.reduce((sum, x) => sum + x.qty, 0), handover: c.handover === 'collect' ? 'collect' : 'deliver', freightExVatKr: c.handover !== 'collect' && r.openQuestions.includes('freight') && Number.isFinite(a.amounts.freight) ? a.amounts.freight! : null, readyDate: a.readyDate, paymentDays: c.customer === 'private' ? null : a.paymentDays, kinds: pieceKinds(r.lines), project: cleanPieces(c.project) })}`, esc(number)) : l.accept}</p>
</body></html>\n`
}

/** The record after the quote went out (session 30): `dates.quoted` filled and the status moved on. The input is not changed. */
export function markQuoted(r: OrderRecord, quotedIso: string, revision = 1, a?: QuoteAnswers): OrderRecord {
  const out: OrderRecord = { ...r, status: 'quoted', dates: { ...r.dates, quoted: quotedIso }, quoteRevision: revision }
  // Session 32: the priced answers travel with the record (a revised quote replaces them).
  if (a) {
    out.quote = {
      extras: r.openQuestions.filter((q) => pricedReasons.includes(q)).map((q) => ({ reason: q, kr: a.amounts[q] ?? 0 })),
      totalExVatKr: quoteTotalExVat(r, a),
      readyDate: a.readyDate,
      validUntil: a.validUntil,
      paymentDays: r.choices.customer === 'private' ? null : a.paymentDays,
      paymentText: r.choices.customer === 'private' ? a.paymentText.trim() : '',
    }
  } else delete out.quote
  return out
}

/**
 * The revision the next quote for this record gets (session 31): 1 before any quote, otherwise one
 * more than the last one sent. A record that is already approved gets no further quote.
 */
export function nextQuoteRevision(r: OrderRecord): number | null {
  if (r.dates.approved) return null
  if (!r.dates.quoted) return 1
  return (Number.isInteger(r.quoteRevision) && r.quoteRevision! >= 1 ? r.quoteRevision! : 1) + 1
}

/** The number of the quote that is in force for a quoted record, null before any quote. */
export function currentQuoteNumber(r: OrderRecord): string | null {
  if (!r.dates.quoted) return null
  return quoteNumber(r.ref, Number.isInteger(r.quoteRevision) && r.quoteRevision! >= 1 ? r.quoteRevision! : 1)
}

/**
 * The record after the customer accepted the quote in writing (session 31). The person recording
 * it types the quote number from the customer's reply: it must be the quote in force, so an
 * acceptance of a replaced quote (Q1 after Q2 went out) is caught here and not at the workshop.
 * Returns a reason instead of a record when the approval cannot be recorded.
 */
export function markApproved(r: OrderRecord, approvedIso: string, acceptedQuote: string, todayIso?: string): OrderRecord | { error: string } {
  const inForce = currentQuoteNumber(r)
  if (!inForce) return { error: 'No quote has gone out for this record yet.' }
  if (r.dates.approved) return { error: `Already approved on ${r.dates.approved.slice(0, 10)}.` }
  if (!isIsoDay(approvedIso)) return { error: 'The day of the approval is missing.' }
  if (approvedIso < r.dates.quoted!.slice(0, 10)) return { error: `The approval cannot be before the quote (${r.dates.quoted!.slice(0, 10)}).` }
  if (todayIso !== undefined && approvedIso > todayIso) return { error: 'The approval cannot be in the future.' }
  if (acceptedQuote.trim().toUpperCase() !== inForce) return { error: `The customer must have accepted ${inForce}, the quote in force.` }
  return { ...r, status: 'approved', dates: { ...r.dates, approved: approvedIso }, approvedQuote: inForce }
}

/**
 * The order lines of a record as designs again (session 31), so the workshop's job sheet and the
 * cutting list come from the same record the quote came from, and nobody rebuilds the order by
 * hand after the approval. Each line is priced again with today's site: if a price differs from
 * the record, the price list changed since the request and the record's quote no longer matches
 * what the site would build, so a reason is returned instead of items.
 */
export function recordItems(r: OrderRecord): OrderItem[] | { error: string } {
  const out: OrderItem[] = []
  for (const x of r.lines) {
    const asked = { product: x.product, width: x.widthMm, depth: x.depthMm, height: x.heightMm, thickness: x.thicknessMm, finish: x.finish, joinery: x.joinery ?? 'domino' } as unknown as OrderItem['design']
    let design: OrderItem['design']
    try {
      design = normalise(asked)
    } catch {
      return { error: `Line ${x.line}: the piece cannot be read.` }
    }
    if (design.product !== x.product || design.width !== x.widthMm || design.depth !== x.depthMm || design.height !== x.heightMm || design.thickness !== x.thicknessMm || design.finish !== x.finish)
      return { error: `Line ${x.line}: the site no longer builds this piece as recorded (product, size, thickness or finish is outside today's ranges).` }
    const price = quote(design).priceExVat
    if (price !== x.unitExVatKr) return { error: `Line ${x.line}: the record says ${x.unitExVatKr} kr each but the site now calculates ${price} kr. The price list changed after the request.` }
    out.push(x.mark ? { design, qty: x.qty, mark: x.mark } : { design, qty: x.qty })
  }
  return out
}

/**
 * The workshop's job sheet from an approved record (session 31). Refused until `dates.approved`
 * is set: nothing is built before the customer has approved. The delivery address is not in the
 * record, so the postcode line says to take it from the request.
 */
export function jobSheetFromRecord(r: OrderRecord): string | { error: string } {
  if (!r.dates.approved) return { error: 'Not approved yet: nothing is built before the customer has accepted the quote.' }
  const items = recordItems(r)
  if ('error' in items) return items
  const c = { customer: 'organisation', handover: 'deliver', packing: 'assembled', invoice: 'pdf', placement: 'unknown', sample: false, matched: false, heaviestObjectKg: null, deadline: '', receiveBy: '', notes: '', ...r.choices, ref: r.ref } as OrderChoices
  const sheet = workInstruction(items, c).replace('- DELIVERY POSTCODE not found in the address: ask for it before booking freight.', '- DELIVERY ADDRESS: not kept in the record. Take it from the received request before booking freight.')
  return `APPROVED ${r.dates.approved.slice(0, 10)}${r.approvedQuote ? ` (quote ${r.approvedQuote})` : ''}\n${sheet}`
}

/**
 * Session 32. The stages after the approval: the workshop reports the pieces ready, the customer
 * signs for them (delivery or collection). Each needs the stage before it, a day that is not
 * before that stage and not in the future. Returns a reason instead of a record otherwise.
 */
export function markStage(r: OrderRecord, stage: 'ready' | 'handedOver', dayIso: string, todayIso?: string): OrderRecord | { error: string } {
  const before = stage === 'ready' ? 'approved' : 'ready'
  const words = { ready: 'ready', handedOver: 'handed over', approved: 'approved' }
  if (!r.dates[before]) return { error: `Not ${words[before]} yet: an order is ${words[stage]} only after it is ${words[before]}.` }
  if (r.dates[stage]) return { error: `Already ${words[stage]} on ${r.dates[stage]!.slice(0, 10)}.` }
  if (!isIsoDay(dayIso)) return { error: 'The day is missing.' }
  if (dayIso < r.dates[before]!.slice(0, 10)) return { error: `The day cannot be before the order was ${words[before]} (${r.dates[before]!.slice(0, 10)}).` }
  if (todayIso !== undefined && dayIso > todayIso) return { error: 'The day cannot be in the future.' }
  return { ...r, status: stage, dates: { ...r.dates, [stage]: dayIso } }
}

const addDays = (iso: string, n: number) => {
  const d = new Date(`${iso}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}

const invoiceLabels = {
  en: {
    title: 'Invoice draft',
    draft: 'DRAFT, not an invoice: enter these lines in the accounting program, which gives the invoice its number and sends it.',
    specimen: 'SPECIMEN: the seller is not registered yet.',
    number: 'Invoice number',
    numberBlank: 'given by the accounting program',
    date: 'Invoice date',
    delivered: 'Delivered or collected',
    due: 'Due',
    dueBlank: 'as stated in the quote',
    order: 'Order',
    quote: 'Quote',
    peppolBlank: 'Peppol ID: not in the record. Ask the customer before sending.',
    yourRef: 'Your reference',
    how: 'Sent as',
    howWords: { email: 'PDF by e-mail', peppol: 'e-invoice (Peppol)', portal: 'supplier portal', post: 'paper by post' } as Record<string, string>,
    toPay: 'To pay, incl. VAT',
    customer: 'Customer',
    seller: 'Seller',
    cols: ['#', 'Description', 'Qty', 'Unit ex VAT', 'Line ex VAT'],
    plywood: 'mm birch plywood BB/BB',
    mark: 'Your mark',
    totalEx: 'Total ex VAT',
    vat: 'VAT',
    totalInc: 'To pay, incl. VAT',
    included: 'included',
    pay: 'Payment',
    payOrg: (n: number) => `${n} days net from the invoice date`,
    check: 'Before it is sent: the seller\'s name, address, organisation and VAT number, and "Godkänd för F-skatt" come from the accounting program. The customer\'s name and address are typed here from the quote.',
  },
  sv: {
    title: 'Fakturautkast',
    draft: 'UTKAST, ingen faktura: för in raderna i bokföringsprogrammet, som ger fakturan dess nummer och skickar den.',
    specimen: 'PROV: säljaren är inte registrerad än.',
    number: 'Fakturanummer',
    numberBlank: 'ges av bokföringsprogrammet',
    date: 'Fakturadatum',
    delivered: 'Levererat eller hämtat',
    due: 'Förfallodag',
    dueBlank: 'enligt offerten',
    order: 'Beställning',
    quote: 'Offert',
    peppolBlank: 'Peppol-ID: saknas i underlaget. Fråga kunden före utskick.',
    yourRef: 'Er referens',
    how: 'Skickas som',
    howWords: { email: 'PDF med e-post', peppol: 'e-faktura (Peppol)', portal: 'leverantörsportal', post: 'papper med post' } as Record<string, string>,
    toPay: 'Att betala, inkl. moms',
    customer: 'Kund',
    seller: 'Säljare',
    cols: ['#', 'Beskrivning', 'Antal', 'À-pris exkl. moms', 'Rad exkl. moms'],
    plywood: 'mm björkplywood BB/BB',
    mark: 'Er märkning',
    totalEx: 'Summa exkl. moms',
    vat: 'Moms',
    totalInc: 'Att betala, inkl. moms',
    included: 'ingår',
    pay: 'Betalning',
    payOrg: (n: number) => `${n} dagar netto från fakturadatum`,
    check: 'Innan den skickas: säljarens namn, adress, organisations- och momsnummer samt "Godkänd för F-skatt" kommer från bokföringsprogrammet. Kundens namn och adress skrivs in här från offerten.',
  },
}

/**
 * Session 32. The invoice draft from a handed-over record: the pieces as quoted, every priced
 * answer of the quote in force, VAT and the due day, so the invoice is typed from one sheet and
 * agrees with the quote the customer accepted. Refused before the handover (the quote says
 * "invoice after delivery") and for a record quoted before session 32 (it holds no amounts).
 * It is a draft: the number, the seller's registered details and the sending belong to the
 * accounting program. Öre are kept so the lines add up to the total.
 */
export function invoiceDraftHtml(
  r: OrderRecord,
  o: { customer: string; reference?: string; invoiceNumber?: string; invoiceDate?: string; vatRate: number; seller: string | null; todayIso: string; lang: 'en' | 'sv'; names: { product: (id: string) => string; finish: (id: string) => string } },
): string | { error: string } {
  if (!r.dates.handedOver) return { error: 'Not handed over yet: the invoice follows the delivery or collection.' }
  if (!r.quote) return { error: 'This record holds no quote amounts (it was quoted before they were kept in the record). Type the invoice from the quote that was sent.' }
  if (o.customer.trim() === '') return { error: 'Customer name and address are missing.' }
  if (r.quote.totalExVatKr !== r.totalExVatKr + r.quote.extras.reduce((n, x) => n + x.kr, 0)) return { error: 'The quote amounts in the record do not add up to its total.' }
  const l = invoiceLabels[o.lang]
  const priv = r.choices.customer === 'private'
  const money = (n: number) => {
    const v = Math.round(n * 100) / 100
    return `${v.toLocaleString('sv-SE', Number.isInteger(v) ? {} : { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\u00a0|\u202f/g, ' ')} kr`
  }
  const rows = r.lines
    .map(
      (x) =>
        `<tr><td>${x.line}</td><td>${esc(o.names.product(x.product))} ${x.widthMm} × ${x.depthMm} × ${x.heightMm} mm<br><small>${x.thicknessMm} ${l.plywood}, ${esc(o.names.finish(x.finish))}${x.mark ? ` · ${l.mark}: ${esc(x.mark)}` : ''}</small></td><td class="n">${x.qty}</td><td class="n">${money(x.unitExVatKr)}</td><td class="n">${money(x.lineExVatKr)}</td></tr>`,
    )
    .join('')
  const extras = r.quote.extras.map((x) => `<tr><td colspan="4">${esc(quoteLabels[o.lang].reasons[x.reason] ?? x.reason)}</td><td class="n">${x.kr === 0 ? l.included : money(x.kr)}</td></tr>`).join('')
  const total = r.quote.totalExVatKr
  // The invoice date typed in the form, when it is a possible one; otherwise today.
  const dated = o.invoiceDate && isIsoDay(o.invoiceDate) && o.invoiceDate >= r.dates.handedOver.slice(0, 10) && o.invoiceDate <= o.todayIso ? o.invoiceDate : o.todayIso
  const due = r.quote.paymentDays !== null ? addDays(dated, r.quote.paymentDays) : null
  const head = [
    `${l.number}: ${o.invoiceNumber?.trim() ? esc(o.invoiceNumber.trim()) : `<em>${l.numberBlank}</em>`}`,
    `${l.date}: ${esc(dated)}`,
    `${l.delivered}: ${esc(r.dates.handedOver.slice(0, 10))}`,
    `${l.due}: ${due ?? `<em>${l.dueBlank}</em>`}`,
    `${l.order}: ${esc(r.ref)}`,
    ...(r.approvedQuote ? [`${l.quote}: ${esc(r.approvedQuote)}`] : []),
    ...(o.reference?.trim() ? [`${l.yourRef}: ${esc(o.reference.trim())}`] : []),
    // A private buyer is never asked for an invoice method: the record's value is only the form's default (session 35).
    ...(r.choices.invoice && !priv ? [`${l.how}: ${esc(l.howWords[String(r.choices.invoice)] ?? String(r.choices.invoice))}`] : []),
    // Session 44: the Peppol ID given with the approval (or its absence) is on the draft, so the invoice is not sent to a guess.
    ...(!priv && r.choices.invoice === 'peppol' ? [r.peppolId ? `<span id="invoice-peppol-id">Peppol ID: ${esc(r.peppolId)}</span>` : r.choices.peppolMissing === true ? `<em id="invoice-peppol-id">${l.peppolBlank}</em>` : ''].filter(Boolean) : []),
  ]
  return `<!doctype html><html lang="${o.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${l.title} ${esc(r.ref)}</title><style>
body{font:14px/1.45 system-ui,sans-serif;color:#111;max-width:760px;margin:24px auto;padding:0 20px}
h1{font-size:20px;margin:0 0 4px}.specimen{border:2px solid #111;padding:6px 10px;margin:0 0 12px;font-weight:600}
.scroll{overflow-x:auto}table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:6px 8px;border-bottom:1px solid #ccc;vertical-align:top}
.n{text-align:right;white-space:nowrap}small{color:#444;overflow-wrap:anywhere}.who{white-space:pre-line;overflow-wrap:anywhere}li{overflow-wrap:anywhere}ul{padding-left:18px;margin:4px 0}
@media (max-width:480px){body{padding:0 12px;font-size:13px}th,td{padding:5px 4px}th.n{white-space:normal}}@media print{body{margin:0}}
</style></head><body>
<p class="specimen">${l.draft}${o.seller ? '' : ` ${l.specimen}`}</p>
<h1>${l.title} ${esc(r.ref)}</h1>
<ul>${head.map((h) => `<li>${h}</li>`).join('')}</ul>
<p class="who"><strong>${l.customer}</strong>\n${esc(o.customer.trim())}</p>
${o.seller ? `<p><strong>${l.seller}</strong><br>${esc(o.seller)}</p>` : ''}
<div class="scroll"><table><thead><tr><th>${l.cols[0]}</th><th>${l.cols[1]}</th><th class="n">${l.cols[2]}</th><th class="n">${l.cols[3]}</th><th class="n">${l.cols[4]}</th></tr></thead><tbody>${rows}
${extras}
<tr><td colspan="4"><strong>${l.totalEx}</strong></td><td class="n"><strong>${money(total)}</strong></td></tr>
${o.vatRate > 0 ? `<tr><td colspan="4">${l.vat} ${Math.round(o.vatRate * 100)} %</td><td class="n">${money(total * o.vatRate)}</td></tr>${priv ? '' : `<tr><td colspan="4"><strong>${l.totalInc}</strong></td><td class="n"><strong>${money(total * (1 + o.vatRate))}</strong></td></tr>`}` : ''}
</tbody></table></div>
${priv && o.vatRate > 0 ? `<p id="to-pay"><strong>${l.toPay}: ${money(total * (1 + o.vatRate))}</strong></p>` : ''}
<p>${l.pay}: ${r.quote.paymentDays !== null ? l.payOrg(r.quote.paymentDays) : esc(r.quote.paymentText)}</p>
<p><small>${l.check}</small></p>
</body></html>\n`
}

/**
 * Session 36: the invoice rows as tab-separated text, to paste into the row grid of an accounting
 * program or a spreadsheet. None of Fortnox, Spiris and Bokio imports customer invoices from a
 * file in its basic plan (docs/OPS.md section 3, session 36), so the least retyping is: make the
 * invoice in the program and paste the rows. Columns: description, quantity, unit price ex VAT,
 * VAT per cent. Numbers are plain (no thousands separator, decimal comma) as Swedish programs read them.
 */
export function invoiceRowsTsv(r: OrderRecord, o: { vatRate: number; lang: 'en' | 'sv'; names: { product: (id: string) => string; finish: (id: string) => string } }): string | { error: string } {
  if (!r.quote) return { error: 'This record holds no quote amounts.' }
  const l = invoiceLabels[o.lang]
  const clean = (t: string) => t.replace(/[\t\r\n]+/g, ' ').trim()
  const num = (n: number) => String(Math.round(n * 100) / 100).replace('.', ',')
  const vat = num(o.vatRate * 100)
  const rows = r.lines.map((x) =>
    [clean(`${o.names.product(x.product)} ${x.widthMm} × ${x.depthMm} × ${x.heightMm} mm, ${x.thicknessMm} ${l.plywood}, ${o.names.finish(x.finish)}${x.mark ? `, ${l.mark}: ${x.mark}` : ''}`), String(x.qty), num(x.unitExVatKr), vat].join('\t'),
  )
  const extras = r.quote.extras.filter((x) => x.kr !== 0).map((x) => [clean(quoteLabels[o.lang].reasons[x.reason] ?? x.reason), '1', num(x.kr), vat].join('\t'))
  return [...rows, ...extras].join('\n') + '\n'
}

/** Which pieces an order-wide extra applies to, as the customer typed it: one line, no markup, 80 characters. */
export const cleanPieces = (s: string | null | undefined, max = 80) => (s ?? '').replace(/[<>\r\n\t]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max)

/** The day an invoiced record falls due: invoice day plus the quote's payment days. null when the quote set no number of days. */
export function dueDate(r: OrderRecord): string | null {
  if (!r.dates.invoiced || !r.quote || r.quote.paymentDays === null) return null
  const d = new Date(`${r.dates.invoiced.slice(0, 10)}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + r.quote.paymentDays)
  return d.toISOString().slice(0, 10)
}

/** Today's date where the seller is (session 34): Sweden, not UTC, so a record made at 00:30 Swedish time is not dated yesterday. */
export function todayInSweden(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Stockholm', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now)
  const get = (t: string) => parts.find((x) => x.type === t)?.value ?? ''
  return `${get('year')}-${get('month')}-${get('day')}`
}

/**
 * A first payment reminder for an invoiced record past its due date (session 34). Plain text to
 * paste into a mail or the accounting program. It adds no fee and no interest figure: a reminder
 * fee may be charged only when it was agreed at the latest when the debt arose, and the quote
 * does not agree one (docs/OPS.md, section 2, session 34).
 */
export function reminderText(r: OrderRecord, lang: 'en' | 'sv', todayIso: string): string | { error: string } {
  if (!r.dates.invoiced) return { error: 'Not invoiced yet.' }
  if (r.dates.paid) return { error: 'Already paid.' }
  const due = dueDate(r)
  if (due === null) return { error: 'The quote set no number of payment days, so the record has no due date.' }
  if (due >= todayIso) return { error: `Not overdue: due ${due}.` }
  const inv = r.invoiceNumber ?? ''
  const day = r.dates.invoiced.slice(0, 10)
  const lines =
    lang === 'sv'
      ? [
          `Betalningspåminnelse: faktura ${inv}, order ${r.ref}`,
          '',
          'Hej,',
          '',
          `Fakturan ${inv} daterad ${day} förföll till betalning ${due}. Vi har inte kunnat se någon betalning per ${todayIso}.`,
          'Betala till det bankgiro eller konto som står på fakturan och ange fakturanumret.',
          'Om betalningen redan är gjord kan du bortse från denna påminnelse. Saknar du fakturan skickar vi den igen.',
          '',
          'Ingen påminnelseavgift tas ut för denna påminnelse.',
          '',
          'Vänliga hälsningar',
          'Sockel',
        ]
      : [
          `Payment reminder: invoice ${inv}, order ${r.ref}`,
          '',
          'Hello,',
          '',
          `Invoice ${inv} dated ${day} fell due on ${due}. We have not been able to see a payment as of ${todayIso}.`,
          'Please pay to the bankgiro or account stated on the invoice and quote the invoice number.',
          'If you have already paid, please disregard this reminder. If the invoice is missing, we will send it again.',
          '',
          'No reminder fee is charged for this reminder.',
          '',
          'Kind regards',
          'Sockel',
        ]
  return `${lines.join('\n')}\n`
}

/** The record after the money arrived (session 33): the last stage. The amount stays in the accounting program. */
export function markPaid(r: OrderRecord, dayIso: string, todayIso?: string): OrderRecord | { error: string } {
  if (!r.dates.invoiced) return { error: 'Not invoiced yet.' }
  if (r.dates.paid) return { error: `Already marked as paid on ${r.dates.paid.slice(0, 10)}.` }
  if (!isIsoDay(dayIso)) return { error: 'The payment date is missing.' }
  if (dayIso < r.dates.invoiced.slice(0, 10)) return { error: `The payment cannot be dated before the invoice (${r.dates.invoiced.slice(0, 10)}).` }
  if (todayIso !== undefined && dayIso > todayIso) return { error: 'The payment date cannot be in the future.' }
  return { ...r, status: 'paid', dates: { ...r.dates, paid: dayIso } }
}

/**
 * Several records at a glance (session 33): one row per order with the stage it waits for, and a
 * count per stage. Texts that are not records are listed with the reason, never dropped silently.
 * Two files of the same order: the one that has come furthest stands.
 */
export function recordOverview(texts: { name: string; text: string }[], todayIso: string) {
  const rows: { ref: string; file: string; next: string | null; lastStage: string; lastDate: string; totalExVatKr: number; due: string | null; overdue: boolean; replaces: string; replacedBy: string; withdrawn: boolean }[] = []
  const refused: { file: string; error: string }[] = []
  // Session 53 (verification 51, D9): a withdrawal sent from the site carries a small note in its orderRecord field. Put among the records it marks that request as withdrawn.
  const withdrawnRefs: string[] = []
  for (const t of texts) {
    const w = readWithdrawalNote(t.text)
    if (w !== null) {
      if (!withdrawnRefs.includes(w)) withdrawnRefs.push(w)
      continue
    }
    const r = readOrderRecord(t.text)
    if ('error' in r) {
      refused.push({ file: t.name, error: r.error })
      continue
    }
    const p = recordProgress(r)
    const reached = p.stages.filter((s) => s.date !== null)
    const last = reached[reached.length - 1]
    const due = r.dates.paid ? null : dueDate(r)
    const row = { ref: r.ref, file: t.name, next: p.next, lastStage: last?.id ?? 'draft', lastDate: last?.date?.slice(0, 10) ?? '', totalExVatKr: r.quote?.totalExVatKr ?? r.totalExVatKr, due, overdue: due !== null && due < todayIso, replaces: typeof r.choices.replaces === 'string' ? r.choices.replaces : '', replacedBy: '', withdrawn: false }
    const same = rows.findIndex((x) => x.ref === r.ref)
    const rank = (n: string | null) => (n === null ? recordStages.length : recordStages.indexOf(n as (typeof recordStages)[number]))
    if (same < 0) rows.push(row)
    else if (rank(row.next) > rank(rows[same].next)) rows[same] = row
  }
  rows.sort((a, b) => a.ref.localeCompare(b.ref))
  // Session 51: a request the customer changed names the one it replaces. The old one is not work to do:
  // it is marked, left out of the waiting counts, and the desk is told to drop it (or that its file is not among these).
  const toDrop: { old: string; by: string; present: boolean; quoted: boolean }[] = []
  for (const row of rows) {
    if (row.replaces === '' || row.replaces === row.ref) continue
    const old = rows.find((x) => x.ref === row.replaces)
    if (old) old.replacedBy = row.ref
    toDrop.push({ old: row.replaces, by: row.ref, present: !!old, quoted: !!old && old.lastStage !== 'draft' && old.lastStage !== 'received' })
  }
  // Session 53 (verification 51, D6): two requests that replace the same one, or two that replace each other, cannot both be right. Say so instead of counting both or neither.
  const conflicts: string[] = []
  const byOld = new Map<string, string[]>()
  for (const d of toDrop) byOld.set(d.old, [...(byOld.get(d.old) ?? []), d.by])
  // Session 54 (verification 53, W5): a replacing request that was itself withdrawn is no longer a rival.
  const live = (ref: string) => ![...withdrawnRefs].includes(ref)
  for (const [old, all] of byOld) { const by = all.filter(live); if (by.length > 1) conflicts.push(`${by.join(' and ')} both replace ${old}: only one of them can be the customer's last word. Compare their dates and ask the customer if it is not clear.`) }
  for (const row of rows) {
    const other = rows.find((x) => x.ref === row.replaces)
    if (other && other.replaces === row.ref && row.ref < other.ref) {
      conflicts.push(`${row.ref} and ${other.ref} replace each other: one of the files is wrong. Neither is dropped until that is cleared up.`)
      // Session 54 (verification 53, W4): and so neither is listed to drop or counted as replaced.
      row.replacedBy = ''
      other.replacedBy = ''
      for (let i = toDrop.length - 1; i >= 0; i--) if ((toDrop[i].old === row.ref && toDrop[i].by === other.ref) || (toDrop[i].old === other.ref && toDrop[i].by === row.ref)) toDrop.splice(i, 1)
    }
  }
  const withdrawals: { ref: string; present: boolean; quoted: boolean }[] = []
  for (const ref of withdrawnRefs) {
    const row = rows.find((x) => x.ref === ref)
    if (row) row.withdrawn = true
    withdrawals.push({ ref, present: !!row, quoted: !!row && row.lastStage !== 'draft' && row.lastStage !== 'received' })
  }
  const waiting: Record<string, number> = {}
  for (const row of rows) {
    const k = row.withdrawn ? 'withdrawn' : row.replacedBy !== '' ? 'replaced' : (row.next ?? 'closed')
    waiting[k] = (waiting[k] ?? 0) + 1
  }
  return { rows, refused, waiting, toDrop, conflicts, withdrawals }
}

/** Session 53: the note a withdrawal carries in place of an order record. Kept tiny on purpose: the reference and the day. */
export function withdrawalNoteJson(ref: string, createdIso: string): string {
  return JSON.stringify({ sockelWithdrawal: ref, created: createdIso })
}
/** The reference a withdrawal note names, or null when the text is not such a note. */
export function readWithdrawalNote(text: string): string | null {
  try {
    const v = JSON.parse(text) as { sockelWithdrawal?: unknown } | null
    return v && typeof v === 'object' && typeof v.sockelWithdrawal === 'string' && /^SK-\d{8}-[A-Z0-9]{4}$/.test(v.sockelWithdrawal) ? v.sockelWithdrawal : null
  } catch {
    return null
  }
}

/** The record after the invoice went out (session 32): the accounting program's number is kept with the day. */
export function markInvoiced(r: OrderRecord, dayIso: string, invoiceNumber: string, todayIso?: string): OrderRecord | { error: string } {
  if (!r.dates.handedOver) return { error: 'Not handed over yet: the invoice follows the delivery or collection.' }
  if (r.dates.invoiced) return { error: `Already invoiced on ${r.dates.invoiced.slice(0, 10)}.` }
  if (!isIsoDay(dayIso)) return { error: 'The invoice date is missing.' }
  if (dayIso < r.dates.handedOver.slice(0, 10)) return { error: `The invoice cannot be dated before the handover (${r.dates.handedOver.slice(0, 10)}).` }
  if (todayIso !== undefined && dayIso > todayIso) return { error: 'The invoice date cannot be in the future.' }
  const number = invoiceNumber.trim().replace(/[^\p{L}\p{N} ._/#-]/gu, '').slice(0, 30)
  if (!/[\p{L}\p{N}]/u.test(number)) return { error: 'The invoice number from the accounting program is missing.' }
  return { ...r, status: 'invoiced', dates: { ...r.dates, invoiced: dayIso }, invoiceNumber: number }
}

/** Finishes a customer can ask a sample of (session 29): the ones the configurator offers. */
export type SampleFinish = (typeof finishes)[number]['id']

/**
 * A sample-only request as plain text (session 29): what the customer gets as a copy and what
 * the form posts. Price and postage are not on the site (sampleOption.priceKr is null), so the
 * text says they come with the reply and nothing is owed before the customer agrees.
 */
export function sampleRequestText(ref: string, wanted: string[], l: { head: string; finishes: string; next: string }): string {
  return [`${l.head} ${ref}`, '', `${l.finishes}:`, ...wanted.map((f) => `- ${f}`), '', l.next, ''].join('\n')
}

/** Reference for a sample-only request: SP-YYYYMMDD-XXXX, so it is never mistaken for an order (SK-). */
export const sampleRef = (isoDate: string, random: string) => `SP-${isoDate.replace(/-/g, '')}-${random.toUpperCase().slice(0, 4)}`

/**
 * Session 40. The customer's answer to a quote, given on the site at `?answer=<quote number>`
 * instead of in a reply e-mail. The quote file carries the link, with the total and the last
 * day of validity, so the page can say what is being approved without any stored state.
 */
export type QuoteReplyKind = 'approve' | 'without' | 'change' | 'decline'
export const quoteReplyKinds: QuoteReplyKind[] = ['approve', 'without', 'change', 'decline']

export interface QuoteReply {
  schema: 'sockel-answer/1'
  quote: string
  answer: QuoteReplyKind
  /** Swedish calendar day of the answer. */
  day: string
  name: string
  /** Total ex VAT as the link from the quote stated it, or null when the page was opened without one. */
  totalExVatKr: number | null
  /** What to leave out or to change, in the customer's words. Empty for a plain approval. */
  message: string
  /** Session 43. A reference or PO number given with the approval (a municipality often gets it only after the internal decision). '' or absent when none. */
  reference?: string
  /** Session 43. The Peppol ID given with the approval, for a request that had none. */
  peppolId?: string
  /** Session 46. For a quote with two totals: which one the customer approves. Absent when the quote had one total. */
  handover?: 'deliver' | 'collect'
  /** Session 46. The collection total the link stated, when `handover` is given. */
  collectTotalExVatKr?: number | null
}

/** The parts of a quote number such as SK-20261225-AB12-Q2, or null when the text is not one. */
export function parseQuoteNumber(raw: string): { ref: string; revision: number; number: string } | null {
  const m = /^(SK-\d{8}-[A-Z0-9]{4})-Q([1-9]\d?)$/.exec(raw.trim().toUpperCase())
  return m ? { ref: m[1], revision: Number(m[2]), number: `${m[1]}-Q${m[2]}` } : null
}

/** The query the quote links to: `answer=<number>&total=<ex VAT>&until=<day>` and `&inc=1` for a private buyer. */
export function answerLinkQuery(number: string, totalExVatKr: number, validUntil: string, priceInc: boolean, lang: 'en' | 'sv', collectTotalExVatKr: number | null = null, summary: AnswerSummary | null = null): string {
  // Session 55 (critique 54, no. 1): the link also says what is approved (pieces, freight, ready day, payment days), so the answer page shows more than a total.
  const sum = summary === null ? '' : `&n=${summary.pieces}&ho=${summary.handover === 'collect' ? 'c' : 'd'}${summary.freightExVatKr === null ? '' : `&fr=${Math.round(summary.freightExVatKr * 100) / 100}`}&rd=${summary.readyDate}${summary.paymentDays === null ? '' : `&pd=${summary.paymentDays}`}${summary.kinds && summary.kinds.length > 0 ? `&pk=${summary.kinds.map((k) => `${k.product}.${k.qty}`).join('~')}` : ''}${summary.project && cleanProject(summary.project).trim() !== '' ? `&pn=${encodeURIComponent(cleanProject(summary.project).trim())}` : ''}`
  // Session 46: a quote with two totals carries the second one, so the answer page can ask "delivery or collection" instead of a message.
  const collect = collectTotalExVatKr === null ? '' : `&collect=${Math.round(collectTotalExVatKr * 100) / 100}`
  return `answer=${number}&total=${Math.round(totalExVatKr * 100) / 100}${collect}&until=${validUntil}${priceInc ? '&inc=1' : ''}${sum}${lang === 'sv' ? '&lang=sv' : ''}`
}

/** Session 55. What a quote says besides its total, short enough for a link: shown on the answer page as a reminder, the quote file decides. */
export type AnswerSummary = { pieces: number; handover: 'deliver' | 'collect'; /** Freight line of the quote, ex VAT. Null when collected or when the quote had no freight line. */ freightExVatKr: number | null; readyDate: string; /** Null for a private buyer (paid as the quote words it). */ paymentDays: number | null; /** Session 66. How many of each product, in the order of the quote lines. Left out by older links. */ kinds?: { product: string; qty: number }[]; /** Session 66. The customer's project name, when the request had one. */ project?: string }

/** Session 66. The quote lines as "how many of each product", in the order the products first appear. */
export function pieceKinds(lines: { product: string; qty: number }[]): { product: string; qty: number }[] {
  const out: { product: string; qty: number }[] = []
  for (const l of lines) {
    const hit = out.find((k) => k.product === l.product)
    if (hit) hit.qty += l.qty
    else out.push({ product: l.product, qty: l.qty })
  }
  return out
}

/** Session 56 (V4). More pieces or payment days than these are not believed from a link. */
export const ANSWER_SUMMARY_MAX_PIECES = 400
export const ANSWER_SUMMARY_MAX_PAY_DAYS = 120

/** The summary an answer link carries, or null when the link has none or any part of it is not plainly written (then nothing is shown rather than half). */
export function answerSummaryFromLink(search: string, todayIso?: string): AnswerSummary | null {
  const q = new URLSearchParams(search)
  if (!parseQuoteNumber(q.get('answer') ?? '')) return null
  const n = q.get('n') ?? ''
  const ho = q.get('ho') ?? ''
  const rd = q.get('rd') ?? ''
  const fr = q.get('fr')
  const pd = q.get('pd')
  // Session 57 (verification 56, X4): a link whose valid-until day is missing or no real day cannot tell whether the quote still holds, so it shows no summary.
  if (!isIsoDay(q.get('until') ?? '')) return null
  if (!/^[1-9]\d{0,3}$/.test(n) || (ho !== 'c' && ho !== 'd') || !isIsoDay(rd)) return null
  if (fr !== null && (!/^\d{1,7}(\.\d{1,2})?$/.test(fr) || ho === 'c')) return null
  if (pd !== null && !/^[1-9]\d{0,2}$/.test(pd)) return null
  // Session 56 (verification 55, V4): figures no quote would carry are a link changed by hand, so nothing is shown.
  if (Number(n) > ANSWER_SUMMARY_MAX_PIECES || (pd !== null && Number(pd) > ANSWER_SUMMARY_MAX_PAY_DAYS)) return null
  // A private buyer's quote never carries payment days, and a ready day already gone is not a promise any more.
  if (pd !== null && q.get('inc') === '1') return null
  if (todayIso !== undefined && rd < todayIso) return null
  // A freight line can never be the whole total or more.
  const total = Number(q.get('total'))
  if (fr !== null && !(Number(fr) < total)) return null
  // Session 66: the kinds of pieces are believed only when every one is a product of the site and they add up to the piece count; a list that does not is a link changed by hand.
  const pk = q.get('pk')
  let kinds: { product: string; qty: number }[] | undefined
  if (pk !== null) {
    const parts = pk.split('~')
    if (parts.length > products.length) return null
    kinds = []
    for (const part of parts) {
      const m = /^([a-z]{2,12})\.([1-9]\d{0,2})$/.exec(part)
      if (!m || !products.some((p) => p.id === m[1]) || kinds.some((k) => k.product === m[1])) return null
      kinds.push({ product: m[1], qty: Number(m[2]) })
    }
    if (kinds.reduce((sum, k) => sum + k.qty, 0) !== Number(n)) return null
  }
  const project = cleanProject(q.get('pn')).trim()
  return { pieces: Number(n), handover: ho === 'c' ? 'collect' : 'deliver', freightExVatKr: fr === null ? null : Number(fr), readyDate: rd, paymentDays: pd === null ? null : Number(pd), ...(kinds ? { kinds } : {}), ...(project !== '' ? { project } : {}) }
}

/** What an answer link carries, read defensively: a link typed by hand or cut short gives nulls, never a wrong figure. */
export function answerFromLink(search: string): { quote: string; totalExVatKr: number | null; collectTotalExVatKr: number | null; validUntil: string | null; priceInc: boolean } {
  const q = new URLSearchParams(search)
  const total = Number(q.get('total'))
  const collect = Number(q.get('collect'))
  const totalOk = /^\d{1,8}(\.\d{1,2})?$/.test(q.get('total') ?? '') && total >= 1 && total < 10_000_000
  const until = q.get('until') ?? ''
  return {
    quote: parseQuoteNumber(q.get('answer') ?? '')?.number ?? '',
    // Session 41 (verification of session 40, V7): a total is kronor with at most two decimals, written plainly.
    totalExVatKr: totalOk ? total : null,
    // Session 46: the second total is only believed next to a valid first one, and collecting never costs more than delivery.
    collectTotalExVatKr: totalOk && /^\d{1,8}(\.\d{1,2})?$/.test(q.get('collect') ?? '') && collect >= 1 && collect <= total ? collect : null,
    validUntil: isIsoDay(until) ? until : null,
    priceInc: q.get('inc') === '1',
  }
}

export function quoteReplyJson(reply: Omit<QuoteReply, 'schema'>): string {
  return JSON.stringify({ schema: 'sockel-answer/1', ...reply })
}

export function readQuoteReply(text: string): QuoteReply | { error: string } {
  let v: unknown
  try {
    v = JSON.parse(text)
  } catch {
    return { error: 'This is not an answer record (not JSON). Paste the answerRecord field of the submission.' }
  }
  const r = v as Partial<QuoteReply>
  if (!r || typeof r !== 'object' || r.schema !== 'sockel-answer/1') return { error: 'This is not an answer record (schema sockel-answer/1 expected).' }
  if (!parseQuoteNumber(String(r.quote ?? ''))) return { error: 'The answer names no quote number.' }
  if (!quoteReplyKinds.includes(r.answer as QuoteReplyKind)) return { error: 'The answer is not one of approve, without, change, decline.' }
  if (!isIsoDay(String(r.day ?? ''))) return { error: 'The answer has no day.' }
  return {
    schema: 'sockel-answer/1',
    quote: parseQuoteNumber(String(r.quote))!.number,
    answer: r.answer as QuoteReplyKind,
    day: String(r.day),
    name: String(r.name ?? '').slice(0, 200),
    totalExVatKr: typeof r.totalExVatKr === 'number' && Number.isFinite(r.totalExVatKr) ? r.totalExVatKr : null,
    message: String(r.message ?? '').slice(0, 2000),
    reference: cleanPieces(typeof r.reference === 'string' ? r.reference : ''),
    peppolId: cleanPieces(typeof r.peppolId === 'string' ? r.peppolId : ''),
    ...(r.handover === 'deliver' || r.handover === 'collect' ? { handover: r.handover, collectTotalExVatKr: typeof r.collectTotalExVatKr === 'number' && Number.isFinite(r.collectTotalExVatKr) ? r.collectTotalExVatKr : null } : {}),
  }
}

/**
 * The record after an answer given on the site. Only a plain approval of the quote in force
 * approves: an approval "without" some options needs a revised quote first (leaving out flat
 * packing or carrying in changes other lines), and a total that differs from the record's quote
 * means the link was altered or belongs to another revision. Everything else returns the reason.
 */
export function applyQuoteReply(r: OrderRecord, reply: QuoteReply, todayIso?: string): OrderRecord | { error: string } {
  if (parseQuoteNumber(reply.quote)?.ref !== r.ref) return { error: `The answer is for ${reply.quote}, not for this record (${r.ref}).` }
  if (reply.answer === 'decline') return { error: `The customer declined ${reply.quote} on ${reply.day}. Nothing is built or invoiced; keep the record as it is.` }
  if (reply.answer === 'change') return { error: `The customer asks for a change before approving: "${reply.message}". Send a revised quote; this answer approves nothing.` }
  if (reply.answer === 'without') return { error: `The customer approves only without: "${reply.message}". Send a revised quote without it; the customer approves that one.` }
  if (reply.totalExVatKr !== null && r.quote && Math.abs(reply.totalExVatKr - r.quote.totalExVatKr) > 0.5)
    return { error: `The total on the answer (${reply.totalExVatKr} kr) is not the total of the quote in the record (${r.quote.totalExVatKr} kr). Do not approve; ask the customer to answer from the link in the quote.` }
  // The record, not the link, says how long the quote stood: a link with its `until` cut off does not extend it.
  if (r.quote?.validUntil && reply.day > r.quote.validUntil) return { error: `The answer came on ${reply.day}, after the quote stopped being valid (${r.quote.validUntil}). Send a renewed quote; this answer approves nothing.` }
  // Session 46: a quote with two totals is approved for one of them, chosen on the answer page.
  const twoTotals = r.choices.handover === 'deliver' && r.choices.bothTotals === true
  if (reply.handover === 'collect' && !twoTotals) return { error: 'The answer chooses collection, but the quote in the record stated no collection total. Send a revised quote for collection; this answer approves nothing.' }
  if (twoTotals && !reply.handover) return { error: 'The quote stated two totals (delivery and collection) and the answer does not say which. Ask the customer to answer from the link in the quote; this answer approves nothing.' }
  const onlyDelivery: ManualReason[] = ['freight', 'carryIn', 'fixedDay']
  const collectTotal = r.quote ? r.quote.totalExVatKr - r.quote.extras.filter((x) => onlyDelivery.includes(x.reason)).reduce((n, x) => n + x.kr, 0) : null
  if (reply.handover === 'collect' && collectTotal !== null && typeof reply.collectTotalExVatKr === 'number' && Math.abs(reply.collectTotalExVatKr - collectTotal) > 0.5)
    return { error: `The collection total on the answer (${reply.collectTotalExVatKr} kr) is not the one of the quote in the record (${collectTotal} kr). Do not approve; ask the customer to answer from the link in the quote.` }
  const approved = markApproved(r, reply.day, reply.quote, todayIso)
  if ('error' in approved) return approved
  // Session 43: what the customer added when approving travels with the record to the invoice draft.
  const choices = { ...approved.choices }
  if (reply.reference) choices.reference = reply.reference
  if (reply.peppolId) choices.peppolMissing = false
  let quote = approved.quote
  if (twoTotals) {
    choices.bothTotals = false
    if (reply.handover === 'collect') {
      // The record becomes a collection order: the delivery-only lines leave the amounts the invoice draft reads.
      choices.handover = 'collect'
      if (quote && collectTotal !== null) quote = { ...quote, extras: quote.extras.filter((x) => !onlyDelivery.includes(x.reason)), totalExVatKr: collectTotal }
    }
  }
  return { ...approved, choices, ...(quote ? { quote } : {}), ...(reply.peppolId ? { peppolId: reply.peppolId } : {}) }
}

/** The plain-text copy the customer can keep of an answer. */
export function quoteReplyText(head: string, rows: [string, string][], foot: string[]): string {
  return [head, '', ...rows.filter(([, v]) => v.trim() !== '').map(([k, v]) => `${k}: ${v}`), '', ...foot, ''].join('\n')
}
