import type { Assembly, JointEdge, Note, Panel, ProductDefinition } from '../core/types'

/** A side longer than this gets an internal rib so the top does not sag. Provisional. */
const RIB_ABOVE_MM = 900

/**
 * Box plinth, open at the bottom: one top that covers the full footprint,
 * front and back running full width under it, left and right fitted between them.
 */
export const podium: ProductDefinition = {
  id: 'podium',
  name: 'Podium',
  tagline: 'Box plinth for display, open at the base',
  ranges: {
    width: { min: 300, max: 1200, default: 500, step: 10 },
    depth: { min: 300, max: 1200, default: 500, step: 10 },
    height: { min: 300, max: 1200, default: 900, step: 10 },
  },
  presets: [
    { width: 300, depth: 300, height: 1000 },
    { width: 400, depth: 400, height: 1000 },
    { width: 500, depth: 500, height: 900 },
    { width: 600, depth: 600, height: 800 },
  ],
  build({ width: W, depth: D, height: H }, t): Assembly {
    const wallH = H - t
    const wallY = wallH / 2
    const innerD = D - 2 * t
    const innerW = W - 2 * t

    const panels: Panel[] = [
      { id: 'top', name: 'Top', center: [0, H - t / 2, 0], size: [W, t, D] },
      { id: 'front', name: 'Front', center: [0, wallY, D / 2 - t / 2], size: [W, wallH, t] },
      { id: 'back', name: 'Back', center: [0, wallY, -(D / 2 - t / 2)], size: [W, wallH, t] },
      { id: 'left', name: 'Left side', center: [-(W / 2 - t / 2), wallY, 0], size: [t, wallH, innerD] },
      { id: 'right', name: 'Right side', center: [W / 2 - t / 2, wallY, 0], size: [t, wallH, innerD] },
    ]

    const joints: JointEdge[] = [
      { between: ['top', 'front'], lengthMm: W },
      { between: ['top', 'back'], lengthMm: W },
      { between: ['top', 'left'], lengthMm: innerD },
      { between: ['top', 'right'], lengthMm: innerD },
      { between: ['front', 'left'], lengthMm: wallH },
      { between: ['front', 'right'], lengthMm: wallH },
      { between: ['back', 'left'], lengthMm: wallH },
      { between: ['back', 'right'], lengthMm: wallH },
    ]

    const notes: Note[] = []
    if (Math.max(W, D) > RIB_ABOVE_MM) {
      // The rib spans the shorter direction, halfway along the longer one.
      if (W >= D) {
        panels.push({ id: 'rib', name: 'Internal rib', center: [0, wallY, 0], size: [t, wallH, innerD] })
        joints.push(
          { between: ['rib', 'top'], lengthMm: innerD },
          { between: ['rib', 'front'], lengthMm: wallH },
          { between: ['rib', 'back'], lengthMm: wallH },
        )
      } else {
        panels.push({ id: 'rib', name: 'Internal rib', center: [0, wallY, 0], size: [innerW, wallH, t] })
        joints.push(
          { between: ['rib', 'top'], lengthMm: innerW },
          { between: ['rib', 'left'], lengthMm: wallH },
          { between: ['rib', 'right'], lengthMm: wallH },
        )
      }
      notes.push({ id: 'rib', values: [RIB_ABOVE_MM] })
    }

    return { panels, joints, notes }
  },
}
