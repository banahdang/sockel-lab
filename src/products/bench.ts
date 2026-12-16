import type { Assembly, JointEdge, Note, Panel, ProductDefinition } from '../core/types'

/** Benches longer than this get a middle support. Provisional until load-tested. */
const MID_SUPPORT_ABOVE_MM = 1200
/** Height of the stretcher board under the seat. */
const STRETCHER_MM = 140

/**
 * Basic bench: seat on two end panels, with a stretcher under the seat
 * that stops the ends from racking sideways.
 */
export const bench: ProductDefinition = {
  id: 'bench',
  name: 'Bench',
  tagline: 'Seat on two end panels with a stretcher',
  ranges: {
    width: { min: 600, max: 1800, default: 1200, step: 10 },
    depth: { min: 250, max: 500, default: 350, step: 10 },
    height: { min: 350, max: 500, default: 450, step: 10 },
  },
  presets: [
    { width: 900, depth: 350, height: 450 },
    { width: 1200, depth: 350, height: 450 },
    { width: 1500, depth: 350, height: 450 },
    { width: 1800, depth: 350, height: 450 },
  ],
  build({ width: L, depth: D, height: H }, t): Assembly {
    const legH = H - t
    const legY = legH / 2
    const endX = L / 2 - t / 2
    const stretcherY = legH - STRETCHER_MM / 2

    const panels: Panel[] = [
      { id: 'seat', name: 'Seat', center: [0, H - t / 2, 0], size: [L, t, D] },
      { id: 'end-l', name: 'End panel', center: [-endX, legY, 0], size: [t, legH, D] },
      { id: 'end-r', name: 'End panel', center: [endX, legY, 0], size: [t, legH, D] },
    ]
    const joints: JointEdge[] = [
      { between: ['seat', 'end-l'], lengthMm: D },
      { between: ['seat', 'end-r'], lengthMm: D },
    ]
    const notes: Note[] = []

    if (L > MID_SUPPORT_ABOVE_MM) {
      // Middle support splits the stretcher into two equal halves.
      const half = (L - 3 * t) / 2
      const halfX = t / 2 + half / 2
      panels.push(
        { id: 'mid', name: 'Middle support', center: [0, legY, 0], size: [t, legH, D] },
        { id: 'str-l', name: 'Stretcher', center: [-halfX, stretcherY, 0], size: [half, STRETCHER_MM, t] },
        { id: 'str-r', name: 'Stretcher', center: [halfX, stretcherY, 0], size: [half, STRETCHER_MM, t] },
      )
      joints.push({ between: ['seat', 'mid'], lengthMm: D })
      for (const s of ['str-l', 'str-r']) {
        joints.push(
          { between: ['seat', s], lengthMm: half },
          { between: [s, 'mid'], lengthMm: STRETCHER_MM },
          { between: [s, s === 'str-l' ? 'end-l' : 'end-r'], lengthMm: STRETCHER_MM },
        )
      }
      notes.push({ id: 'midSupport', values: [MID_SUPPORT_ABOVE_MM] })
    } else {
      const span = L - 2 * t
      panels.push({ id: 'str', name: 'Stretcher', center: [0, stretcherY, 0], size: [span, STRETCHER_MM, t] })
      joints.push(
        { between: ['seat', 'str'], lengthMm: span },
        { between: ['str', 'end-l'], lengthMm: STRETCHER_MM },
        { between: ['str', 'end-r'], lengthMm: STRETCHER_MM },
      )
    }

    notes.push({ id: 'benchProvisional' })
    return { panels, joints, notes }
  },
}
