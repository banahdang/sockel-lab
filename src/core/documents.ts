import { currency, finishes } from '../config/pricing'
import { zoneForAddress } from '../config/freight'
import type { AccessId, EdgeId, InvoiceId, PackingId, PlacementId, SpeedId } from '../config/options'
import { productById } from '../products'
import type { OrderItem } from './cart'
import { quote } from './quote'
import { approveBy, neededBy, pauseWithin } from './schedule'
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
  /** Session 24. Absent means the usual production time. */
  speed?: SpeedId
  /** Session 24. True when the delivery has to arrive on exactly `receiveBy` (a fair's build-up day). Ignored for collection. */
  exactDay?: boolean
  /** Session 24. The delivery address as typed, used only to read the postcode and its carrier zone. */
  address?: string
  invoice: InvoiceId
  placement: PlacementId
  sample: boolean
  matched: boolean
  /** null when the customer gave none. */
  heaviestObjectKg: number | null
  /** YYYY-MM-DD or ''. */
  deadline: string
  receiveBy: string
  notes: string
}

export type ManualReason = 'freight' | 'flatPack' | 'edges' | 'matched' | 'load' | 'sample' | 'notes' | 'tight' | 'carryIn' | 'pause' | 'rush' | 'fixedDay'

/**
 * Why this order cannot be confirmed from the standing price list alone. Each reason is one
 * question that today goes to the workshop, the carrier or YJ by hand. An empty list means the
 * order uses only standard choices: once the standing terms with the workshop are agreed
 * (docs/AUTOMATION.md), such an order needs no quote round at all.
 */
export function manualReasons(
  c: OrderChoices,
  todayIso: string,
  leadTimeWeeks: number,
  pauses: { from: string; to: string }[] = [],
): ManualReason[] {
  const reasons: ManualReason[] = []
  if (c.handover === 'deliver') reasons.push('freight')
  if (c.handover === 'deliver' && c.access && c.access !== 'kerb') reasons.push('carryIn')
  if (c.packing === 'flat') reasons.push('flatPack')
  if (c.edges && c.edges !== 'eased') reasons.push('edges')
  if (c.matched) reasons.push('matched')
  if (c.heaviestObjectKg !== null && c.heaviestObjectKg > 0) reasons.push('load')
  if (c.sample) reasons.push('sample')
  if (c.notes.trim() !== '') reasons.push('notes')
  const needed = neededBy(c.deadline, c.receiveBy)
  if (needed !== '' && approveBy(needed, leadTimeWeeks) < todayIso) reasons.push('tight')
  if (needed !== '' && pauseWithin(todayIso, needed, pauses)) reasons.push('pause')
  if (c.speed === 'rush') reasons.push('rush')
  if (c.handover === 'deliver' && c.exactDay && c.receiveBy !== '') reasons.push('fixedDay')
  return reasons
}

const pieceName = (item: OrderItem) => {
  const d = item.design
  return `${productById(d.product).name} ${d.width} x ${d.depth} x ${d.height}`
}

const csvCell = (v: string | number) => {
  const s = String(v)
  return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}

/** The cutting list of a whole order: one row per distinct part, grain along the length. */
export function cutListCsv(items: OrderItem[]): string {
  const rows = workOrder(items).parts.map((p) =>
    [p.piece, p.name, p.lengthMm, p.widthMm, p.thicknessMm, p.qty, 'along length'].map(csvCell).join(','),
  )
  return ['piece,part,length_mm,width_mm,thickness_mm,qty,face_grain', ...rows].join('\n') + '\n'
}

/**
 * The job sheet the workshop gets: what to make, from what, how it is packed and handed over,
 * and which dates the customer gave. No prices: the workshop is paid by its own price list.
 */
export function workInstruction(items: OrderItem[], c: OrderChoices): string {
  const w = workOrder(items)
  const out: string[] = []
  out.push(`SOCKEL JOB SHEET ${c.ref}`)
  out.push(`${w.pieces} pieces, ${w.panels} panels, ${w.fixings} fixings, about ${orderWeightKg(items)} kg (calculated)`)
  out.push('')
  out.push('PIECES')
  items.forEach((it, i) => {
    const finish = finishes.find((f) => f.id === it.design.finish)!.label
    out.push(`${i + 1}. ${it.qty} x ${pieceName(it)} mm, ${it.design.thickness} mm birch plywood BB/BB, ${finish}`)
  })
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
  if (c.heaviestObjectKg) {
    const how = c.placement === 'surface' ? 'spread over the top' : c.placement === 'points' ? 'standing on a few points' : 'contact not stated'
    out.push(`- Heaviest object the customer plans: ${c.heaviestObjectKg} kg, ${how}. No load figure has been promised.`)
  }
  out.push('- If more sheets are needed than listed, say so before cutting.')
  out.push('')
  out.push('HANDOVER')
  out.push(c.handover === 'collect' ? '- Customer collects at the workshop at a booked time.' : '- Carrier collects from the workshop; delivery to the customer.')
  if (c.handover === 'deliver' && c.access && c.access !== 'kerb')
    out.push(c.access === 'ground' ? '- CARRY-IN requested: indoors on the ground floor. Book as an extra service with the carrier.' : '- CARRY-IN requested: indoors, upstairs or by lift. Book as an extra service with the carrier.')
  if (c.handover === 'deliver') {
    const z = zoneForAddress(c.address ?? '')
    out.push(z ? `- DELIVERY POSTCODE ${z.postcode}: DHL price zone ${z.zone} of 12 (Malmö is zone 2).` : '- DELIVERY POSTCODE not found in the address: ask for it before booking freight.')
  }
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
    .map((it, i) => `Line ${lines[i].line}: ${it.qty} x ${pieceName(it)} mm = ${lines[i].total} ${currency.code} ex VAT`)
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
      return `<tr><td>${i + 1}</td><td>${it.qty}</td><td>${esc(productById(d.product).name)} ${d.width} × ${d.depth} × ${d.height} mm, ${d.thickness} mm, ${esc(finish)}</td><td class="box">☐</td><td class="remarks"></td></tr>`
    })
    .join('\n')
  const pieces = items.reduce((n, it) => n + it.qty, 0)
  return `<!doctype html>
<html lang="sv">
<head>
<meta charset="utf-8">
<title>Sockel ${esc(c.ref)} – ${collect ? 'hämtkvitto' : 'leveranskvitto'}</title>
<style>
  body { font: 13px/1.45 system-ui, sans-serif; color: #111; max-width: 180mm; margin: 12mm auto; }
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
<li>${edges}</li>
<li>${c.matched ? 'Färg och ådring matchade inom varje del / Colour and grain matched within each piece' : 'Björkplywood BB/BB enligt sortering: lagningar och färgskillnader förekommer / Birch plywood BB/BB as graded: plugs and colour variation occur'}</li>
</ul>
<h2>Vid överlämnandet <span class="en">/ At handover</span></h2>
<ul>
<li>Delarna har kontrollerats tillsammans. Synliga skador är antecknade ovan. <span class="en">/ The pieces were checked together. Visible damage is noted above.</span></li>
<li>Antal foton / Number of photos: <span class="blank" style="min-width:15mm"></span></li>
<li>Risken för varan går över till köparen vid överlämnandet. <span class="en">/ The risk passes to the buyer at handover.</span></li>
<li>Fel som inte kunde ses vid överlämnandet anmäls skriftligen inom den tid som står i offerten. <span class="en">/ Defects that could not be seen at handover are reported in writing within the period stated in the quote.</span></li>
</ul>
<div class="sign"><div>Köpare, namn och underskrift<br><span class="en">Buyer, name and signature</span></div><div>Sockel, namn och underskrift<br><span class="en">Sockel, name and signature</span></div></div>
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
  const lines = items.map(({ design: d, qty }, i) => {
    const q = quote(d)
    return {
      line: i + 1,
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
