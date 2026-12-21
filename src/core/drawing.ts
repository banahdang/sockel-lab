import { quote } from './quote'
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
