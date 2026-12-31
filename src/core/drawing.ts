import { normalise, quote } from './quote'
import type { Design, Panel } from './types'

/**
 * A dimension drawing made straight from the design (session 20): front, side and top view
 * with the outer sizes, as an SVG the customer can download, print or place in their own plans.
 * Pure: the same panels the price and the cutting list are built from. Units are millimetres.
 */
export interface DrawingLabels {
  title: string
  front: string
  side: string
  top: string
  /** One line under the views, e.g. thickness, finish and a caution. */
  footer: string
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Axis indices: 0 = X (width), 1 = Y (up), 2 = Z (depth). */
function view(panels: Panel[], h: 0 | 2, v: 1 | 2, ox: number, oy: number, hSize: number, vSize: number, flipV: boolean, sw: string) {
  return panels
    .map((p) => {
      const w = p.size[h]
      const ht = p.size[v]
      const x = ox + hSize / 2 + p.center[h] - w / 2
      // Y grows upwards in the model and downwards on the page; the top view keeps Z as it is.
      const y = flipV ? oy + vSize - (p.center[v] + ht / 2) : oy + vSize / 2 + p.center[v] - ht / 2
      return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${ht.toFixed(1)}" fill="#fff" fill-opacity="0.6" stroke="#222" stroke-width="${sw}"/>`
    })
    .join('')
}

export function dimensionDrawingSvg(input: Design, labels: DrawingLabels): string {
  const q = quote(input)
  const panels = q.assembly.panels
  const W = Math.max(...panels.map((p) => Math.abs(p.center[0]) + p.size[0] / 2)) * 2
  const H = Math.max(...panels.map((p) => p.center[1] + p.size[1] / 2))
  const D = Math.max(...panels.map((p) => Math.abs(p.center[2]) + p.size[2] / 2)) * 2

  const unit = Math.max(W + D, H + D) / 40 // text size and margins scale with the piece
  const fs = unit
  const m = unit * 4
  const gap = unit * 5
  const sw = (unit / 12).toFixed(2)
  const fx = m
  const fy = m + fs * 2
  const sx = fx + W + gap
  const tx = fx
  const ty = fy + H + gap
  // Wide enough for the views and for the title and footer lines (about half an em per character):
  // on a narrow plinth the footer used to be cut off at the right edge (found in session 23).
  const totalW = Math.max(sx + D + m, 2 * m + labels.footer.length * fs * 0.8 * 0.5, 2 * m + labels.title.length * fs * 1.3 * 0.6)
  const totalH = ty + D + m + fs * 3

  const text = (x: number, y: number, s: string, anchor = 'middle', size = fs, extra = '') =>
    `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${size.toFixed(1)}" text-anchor="${anchor}" ${extra}>${esc(s)}</text>`
  const hDim = (x: number, y: number, len: number) =>
    `<line x1="${x}" y1="${y}" x2="${x + len}" y2="${y}" stroke="#222" stroke-width="${sw}"/>` +
    `<line x1="${x}" y1="${y - fs / 2}" x2="${x}" y2="${y + fs / 2}" stroke="#222" stroke-width="${sw}"/>` +
    `<line x1="${x + len}" y1="${y - fs / 2}" x2="${x + len}" y2="${y + fs / 2}" stroke="#222" stroke-width="${sw}"/>` +
    text(x + len / 2, y + fs * 1.3, String(Math.round(len)))
  const vDim = (x: number, y: number, len: number) =>
    `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + len}" stroke="#222" stroke-width="${sw}"/>` +
    `<line x1="${x - fs / 2}" y1="${y}" x2="${x + fs / 2}" y2="${y}" stroke="#222" stroke-width="${sw}"/>` +
    `<line x1="${x - fs / 2}" y1="${y + len}" x2="${x + fs / 2}" y2="${y + len}" stroke="#222" stroke-width="${sw}"/>` +
    text(x - fs * 0.6, y + len / 2, String(Math.round(len)), 'middle', fs, `transform="rotate(-90 ${(x - fs * 0.6).toFixed(1)} ${(y + len / 2).toFixed(1)})"`)

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW.toFixed(0)} ${totalH.toFixed(0)}" width="${(totalW / unit * 20).toFixed(0)}" height="${(totalH / unit * 20).toFixed(0)}" font-family="Helvetica, Arial, sans-serif" fill="#222">` +
    `<title>${esc(labels.title)}</title>` +
    `<rect width="100%" height="100%" fill="#fff"/>` +
    text(m, m, labels.title, 'start', fs * 1.3, 'font-weight="bold"') +
    text(fx, fy - fs * 0.6, labels.front, 'start', fs * 0.9) +
    view(panels, 0, 1, fx, fy, W, H, true, sw) +
    hDim(fx, fy + H + fs * 1.2, W) +
    vDim(fx - fs * 1.2, fy, H) +
    text(sx, fy - fs * 0.6, labels.side, 'start', fs * 0.9) +
    view(panels, 2, 1, sx, fy, D, H, true, sw) +
    hDim(sx, fy + H + fs * 1.2, D) +
    text(tx, ty - fs * 0.6, labels.top, 'start', fs * 0.9) +
    view(panels, 0, 2, tx, ty, W, D, false, sw) +
    vDim(tx - fs * 1.2, ty, D) +
    text(m, totalH - fs * 1.2, labels.footer, 'start', fs * 0.8) +
    `</svg>\n`
  )
}

/**
 * Every piece of an order on one sheet (session 23): the same three views per piece, stacked,
 * all at one scale (1 unit = 1 mm), each headed by its line number and quantity. An exhibition
 * technician with six plinths and a bench had to download seven files; this is one.
 * `pieces` carries the design and the labels of each line, in the order of the request.
 */
export function orderDrawingSvg(pieces: { design: Design; labels: DrawingLabels }[], sheetTitle: string): string {
  const parts = pieces.map((p) => {
    const svg = dimensionDrawingSvg(p.design, p.labels)
    const [, w, h] = svg.match(/viewBox="0 0 (\d+) (\d+)"/) ?? ['', '0', '0']
    return { svg, w: Number(w), h: Number(h) }
  })
  const width = Math.max(1, ...parts.map((p) => p.w))
  const fs = width / 45
  const head = fs * 3
  let y = head
  const body = parts
    .map((p) => {
      // Nested <svg>: keeps each piece's own text size while the millimetre scale stays common.
      const inner = p.svg.replace(/^<svg [^>]*>/, `<svg x="0" y="${y}" width="${p.w}" height="${p.h}" viewBox="0 0 ${p.w} ${p.h}" font-family="Helvetica, Arial, sans-serif" fill="#222">`).trimEnd()
      y += p.h
      return inner
    })
    .join('')
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${y.toFixed(0)}" width="${Math.min(1600, width)}" font-family="Helvetica, Arial, sans-serif" fill="#222">` +
    `<title>${esc(sheetTitle)}</title><rect width="100%" height="100%" fill="#fff"/>` +
    `<text x="${(fs * 2).toFixed(1)}" y="${(fs * 2).toFixed(1)}" font-size="${(fs * 1.2).toFixed(1)}" font-weight="bold">${esc(sheetTitle)}</text>` +
    body +
    `</svg>\n`
  )
}

/**
 * The same three views as a DXF for CAD programs (session 25). An architecture office places
 * the piece in its own plan at 1:1: an SVG has to be traced or rescaled first, a DXF does not.
 * Plain ASCII DXF in the R12 style (LINE and TEXT only), which AutoCAD, Rhino, Vectorworks,
 * ArchiCAD and the free viewers all read. 1 drawing unit = 1 mm, Y points up. Layers:
 * SOCKEL-OUTLINE (the panels), SOCKEL-DIM (dimension lines and figures), SOCKEL-TEXT (labels).
 */
const dxfText = (s: string) =>
  // Non-ASCII characters as the \U+XXXX escape that DXF readers understand; × becomes a plain x.
  s.replace(/×/g, 'x').replace(/[^\x20-\x7e]/g, (ch) => `\\U+${ch.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0')}`)

const n = (v: number) => (Math.round(v * 100) / 100).toString()

function dxfEntities(input: Design, labels: DrawingLabels, ox: number, oy: number): { body: string; width: number; height: number } {
  const q = quote(input)
  const panels = q.assembly.panels
  const W = Math.max(...panels.map((p) => Math.abs(p.center[0]) + p.size[0] / 2)) * 2
  const H = Math.max(...panels.map((p) => p.center[1] + p.size[1] / 2))
  const D = Math.max(...panels.map((p) => Math.abs(p.center[2]) + p.size[2] / 2)) * 2
  const fs = Math.max(W + D, H + D) / 40
  const gap = fs * 5
  const out: string[] = []
  const line = (layer: string, x1: number, y1: number, x2: number, y2: number) =>
    out.push(`0\nLINE\n8\n${layer}\n10\n${n(ox + x1)}\n20\n${n(oy + y1)}\n11\n${n(ox + x2)}\n21\n${n(oy + y2)}`)
  const text = (layer: string, x: number, y: number, s: string, size = fs, rot = 0) =>
    out.push(`0\nTEXT\n8\n${layer}\n10\n${n(ox + x)}\n20\n${n(oy + y)}\n40\n${n(size)}\n1\n${dxfText(s)}${rot ? `\n50\n${rot}` : ''}`)
  const rect = (x: number, y: number, w: number, h: number) => {
    line('SOCKEL-OUTLINE', x, y, x + w, y)
    line('SOCKEL-OUTLINE', x + w, y, x + w, y + h)
    line('SOCKEL-OUTLINE', x + w, y + h, x, y + h)
    line('SOCKEL-OUTLINE', x, y + h, x, y)
  }
  // Page layout, Y up: the top view at the bottom, front and side views above it.
  const topY = fs * 3
  const frontY = topY + D + gap
  const sideX = W + gap
  for (const p of panels) {
    rect(W / 2 + p.center[0] - p.size[0] / 2, frontY + p.center[1] - p.size[1] / 2, p.size[0], p.size[1]) // front: X by Y
    rect(sideX + D / 2 + p.center[2] - p.size[2] / 2, frontY + p.center[1] - p.size[1] / 2, p.size[2], p.size[1]) // side: Z by Y
    rect(W / 2 + p.center[0] - p.size[0] / 2, topY + D / 2 - p.center[2] - p.size[2] / 2, p.size[0], p.size[2]) // top: X by Z
  }
  const hDim = (x: number, y: number, len: number) => {
    line('SOCKEL-DIM', x, y, x + len, y)
    line('SOCKEL-DIM', x, y - fs / 2, x, y + fs / 2)
    line('SOCKEL-DIM', x + len, y - fs / 2, x + len, y + fs / 2)
    text('SOCKEL-DIM', x + len / 2 - fs, y - fs * 1.6, String(Math.round(len)))
  }
  const vDim = (x: number, y: number, len: number) => {
    line('SOCKEL-DIM', x, y, x, y + len)
    line('SOCKEL-DIM', x - fs / 2, y, x + fs / 2, y)
    line('SOCKEL-DIM', x - fs / 2, y + len, x + fs / 2, y + len)
    text('SOCKEL-DIM', x - fs * 0.6, y + len / 2 - fs, String(Math.round(len)), fs, 90)
  }
  hDim(0, frontY - fs * 1.2, W)
  vDim(-fs * 1.2, frontY, H)
  hDim(sideX, frontY - fs * 1.2, D)
  vDim(-fs * 1.2, topY, D)
  text('SOCKEL-TEXT', 0, frontY + H + fs * 0.6, labels.front, fs * 0.9)
  text('SOCKEL-TEXT', sideX, frontY + H + fs * 0.6, labels.side, fs * 0.9)
  text('SOCKEL-TEXT', 0, topY + D + fs * 0.6, labels.top, fs * 0.9)
  text('SOCKEL-TEXT', 0, frontY + H + fs * 3, labels.title, fs * 1.3)
  text('SOCKEL-TEXT', 0, 0, labels.footer, fs * 0.8)
  return { body: out.join('\n'), width: sideX + D, height: frontY + H + fs * 5 }
}

const dxfWrap = (entities: string) =>
  [
    '0\nSECTION\n2\nHEADER\n9\n$ACADVER\n1\nAC1009\n9\n$INSUNITS\n70\n4\n9\n$MEASUREMENT\n70\n1\n0\nENDSEC',
    '0\nSECTION\n2\nTABLES\n0\nTABLE\n2\nLAYER\n70\n3',
    ...['SOCKEL-OUTLINE', 'SOCKEL-DIM', 'SOCKEL-TEXT'].map((l, i) => `0\nLAYER\n2\n${l}\n70\n0\n62\n${[7, 8, 8][i]}\n6\nCONTINUOUS`),
    '0\nENDTAB\n0\nENDSEC',
    '0\nSECTION\n2\nENTITIES',
    entities,
    '0\nENDSEC\n0\nEOF\n',
  ].join('\n')

export function dimensionDrawingDxf(input: Design, labels: DrawingLabels): string {
  return dxfWrap(dxfEntities(input, labels, 0, 0).body)
}

/** Every piece of an order in one DXF, side by side along X with a gap, all at 1:1. */
export function orderDrawingDxf(pieces: { design: Design; labels: DrawingLabels }[]): string {
  let x = 0
  const bodies: string[] = []
  for (const p of pieces) {
    const e = dxfEntities(p.design, p.labels, x, 0)
    bodies.push(e.body)
    x += e.width + 500
  }
  return dxfWrap(bodies.join('\n'))
}

/**
 * The piece as a 3D model (session 31): Wavefront OBJ, one named box per plywood panel, in
 * millimetres, Y up, the piece standing on Y = 0 and centred on X and Z as in the assembly.
 * OBJ is a plain-text format that 3D and CAD programs commonly import (not opened in one here);
 * it carries no unit, so the header says millimetres. Geometry only: no material, no load information.
 */
export function designObj(input: Design, title: string): string {
  const d = normalise(input)
  const { assembly } = quote(d)
  const minY = Math.min(...assembly.panels.map((p) => p.center[1] - p.size[1] / 2))
  const n = (v: number) => String(Math.round(v * 10) / 10)
  const out: string[] = [`# ${title.replace(/[\r\n]+/g, ' ')}`, '# Units: millimetres. Y is up. One object per plywood panel.', '# Geometry only, from the configurator. Not a production drawing.']
  let base = 0
  for (const p of assembly.panels) {
    out.push(`o ${p.id.replace(/[^A-Za-z0-9_-]/g, '_')}`)
    const [cx, cy, cz] = [p.center[0], p.center[1] - minY, p.center[2]]
    const [hx, hy, hz] = [p.size[0] / 2, p.size[1] / 2, p.size[2] / 2]
    for (const sz of [-1, 1]) for (const sy of [-1, 1]) for (const sx of [-1, 1]) out.push(`v ${n(cx + sx * hx)} ${n(cy + sy * hy)} ${n(cz + sz * hz)}`)
    // Vertex k (1-based) = 1 + (x>0) + 2(y>0) + 4(z>0). Faces wound counter-clockwise seen from outside.
    for (const f of [
      [1, 3, 4, 2],
      [5, 6, 8, 7],
      [1, 2, 6, 5],
      [3, 7, 8, 4],
      [1, 5, 7, 3],
      [2, 4, 8, 6],
    ])
      out.push(`f ${f.map((k) => k + base).join(' ')}`)
    base += 8
  }
  return out.join('\n') + '\n'
}

/**
 * Session 62 (critique 61, no. 5): the whole order as one 3D model. Each piece is a group (`g`), named
 * with the customer's own label when there is one, and the pieces stand in a row along X with a gap,
 * every copy of a line drawn. Same conventions as designObj: millimetres, Y up, standing on Y = 0.
 * Geometry only; not opened in a CAD program here.
 */
export function orderObj(pieces: { design: Design; name: string; qty: number }[], title: string, gap = 300): string {
  const n = (v: number) => String(Math.round(v * 10) / 10)
  const safe = (v: string) => v.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9_-]+/g, '_').replace(/^_+|_+$/g, '') || 'piece'
  const out: string[] = [`# ${title.replace(/[\r\n]+/g, ' ')}`, '# Units: millimetres. Y is up. One group per piece, one object per plywood panel.', '# Pieces stand in a row along X in the order of the lines. Geometry only, from the configurator. Not a production drawing.']
  let base = 0
  let x = 0
  pieces.forEach((piece, li) => {
    const d = normalise(piece.design)
    const { assembly } = quote(d)
    const minY = Math.min(...assembly.panels.map((p) => p.center[1] - p.size[1] / 2))
    const minX = Math.min(...assembly.panels.map((p) => p.center[0] - p.size[0] / 2))
    const maxX = Math.max(...assembly.panels.map((p) => p.center[0] + p.size[0] / 2))
    const copies = Math.max(1, Math.min(99, Math.floor(piece.qty)))
    for (let c = 0; c < copies; c++) {
      const group = `${safe(piece.name)}_line${li + 1}${copies > 1 ? `_${c + 1}` : ''}`
      out.push(`g ${group}`)
      const dx = x - minX
      for (const p of assembly.panels) {
        out.push(`o ${group}_${p.id.replace(/[^A-Za-z0-9_-]/g, '_')}`)
        const [cx, cy, cz] = [p.center[0] + dx, p.center[1] - minY, p.center[2]]
        const [hx, hy, hz] = [p.size[0] / 2, p.size[1] / 2, p.size[2] / 2]
        for (const sz of [-1, 1]) for (const sy of [-1, 1]) for (const sx of [-1, 1]) out.push(`v ${n(cx + sx * hx)} ${n(cy + sy * hy)} ${n(cz + sz * hz)}`)
        for (const f of [
          [1, 3, 4, 2],
          [5, 6, 8, 7],
          [1, 2, 6, 5],
          [3, 7, 8, 4],
          [1, 5, 7, 3],
          [2, 4, 8, 6],
        ])
          out.push(`f ${f.map((k) => k + base).join(' ')}`)
        base += 8
      }
      x += maxX - minX + gap
    }
  })
  return out.join('\n') + '\n'
}
