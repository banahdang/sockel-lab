import type { Assembly, JointEdge, Panel, ProductDefinition } from '../core/types'

/** Target clear height between shelves; the shelf count follows from it. */
const SHELF_PITCH_MM = 360

/**
 * Open-front display cabinet: two full-height sides, top and bottom between
 * them, a back panel, and evenly spaced fixed shelves.
 */
/** How many fixed shelves a cabinet of this height gets and the clear height between them (session 41: shown on the order line). */
export function cabinetShelves(heightMm: number, t: number): { count: number; clearMm: number } {
  const innerH = heightMm - 2 * t
  const count = Math.max(1, Math.round(innerH / SHELF_PITCH_MM) - 1)
  return { count, clearMm: Math.round((innerH - count * t) / (count + 1)) }
}

export const cabinet: ProductDefinition = {
  id: 'cabinet',
  name: 'Display cabinet',
  tagline: 'Open-front cabinet with fixed shelves',
  ranges: {
    width: { min: 500, max: 1200, default: 800, step: 10 },
    depth: { min: 250, max: 500, default: 350, step: 10 },
    height: { min: 800, max: 2000, default: 1500, step: 10 },
  },
  build({ width: W, depth: D, height: H }, t): Assembly {
    const innerW = W - 2 * t
    const innerH = H - 2 * t
    const sideX = W / 2 - t / 2
    const shelfD = D - t
    const shelves = Math.max(1, Math.round(innerH / SHELF_PITCH_MM) - 1)
    const gap = (innerH - shelves * t) / (shelves + 1)

    const panels: Panel[] = [
      { id: 'side-l', name: 'Side', center: [-sideX, H / 2, 0], size: [t, H, D] },
      { id: 'side-r', name: 'Side', center: [sideX, H / 2, 0], size: [t, H, D] },
      { id: 'top', name: 'Top / bottom', center: [0, H - t / 2, 0], size: [innerW, t, D] },
      { id: 'bottom', name: 'Top / bottom', center: [0, t / 2, 0], size: [innerW, t, D] },
      { id: 'back', name: 'Back', center: [0, H / 2, -(D / 2 - t / 2)], size: [innerW, innerH, t] },
    ]
    const joints: JointEdge[] = [
      { between: ['top', 'side-l'], lengthMm: D },
      { between: ['top', 'side-r'], lengthMm: D },
      { between: ['bottom', 'side-l'], lengthMm: D },
      { between: ['bottom', 'side-r'], lengthMm: D },
      { between: ['back', 'side-l'], lengthMm: innerH },
      { between: ['back', 'side-r'], lengthMm: innerH },
      { between: ['back', 'top'], lengthMm: innerW },
      { between: ['back', 'bottom'], lengthMm: innerW },
    ]

    for (let i = 1; i <= shelves; i++) {
      const id = `shelf-${i}`
      const y = t + gap * i + t * (i - 1) + t / 2
      panels.push({ id, name: 'Shelf', center: [0, y, t / 2], size: [innerW, t, shelfD] })
      joints.push(
        { between: [id, 'side-l'], lengthMm: shelfD },
        { between: [id, 'side-r'], lengthMm: shelfD },
        { between: [id, 'back'], lengthMm: innerW },
      )
    }

    return {
      panels,
      joints,
      notes: [{ id: 'shelves', values: [shelves, Math.round(gap)] }],
    }
  },
}
