import type { Assembly, ProductDefinition } from '../core/types'

/**
 * Open-front display cube (session 19): two full-height sides, top and bottom
 * between them, and a back panel. The cabinet's box without shelves, in the
 * small sizes shops and galleries stand on a floor, a counter or a table.
 * Stacking and wall fixing are not tested, and the note says so.
 */
export const cube: ProductDefinition = {
  id: 'cube',
  name: 'Display cube',
  tagline: 'Open-front box for a floor, counter or table',
  ranges: {
    width: { min: 250, max: 800, default: 400, step: 10 },
    depth: { min: 200, max: 500, default: 350, step: 10 },
    height: { min: 250, max: 800, default: 400, step: 10 },
  },
  presets: [
    { width: 300, depth: 300, height: 300 },
    { width: 400, depth: 350, height: 400 },
    { width: 500, depth: 350, height: 500 },
    { width: 800, depth: 350, height: 400 },
  ],
  build({ width: W, depth: D, height: H }, t): Assembly {
    const innerW = W - 2 * t
    const innerH = H - 2 * t
    const sideX = W / 2 - t / 2
    return {
      panels: [
        { id: 'side-l', name: 'Side', center: [-sideX, H / 2, 0], size: [t, H, D] },
        { id: 'side-r', name: 'Side', center: [sideX, H / 2, 0], size: [t, H, D] },
        { id: 'top', name: 'Top / bottom', center: [0, H - t / 2, 0], size: [innerW, t, D] },
        { id: 'bottom', name: 'Top / bottom', center: [0, t / 2, 0], size: [innerW, t, D] },
        { id: 'back', name: 'Back', center: [0, H / 2, -(D / 2 - t / 2)], size: [innerW, innerH, t] },
      ],
      joints: [
        { between: ['top', 'side-l'], lengthMm: D },
        { between: ['top', 'side-r'], lengthMm: D },
        { between: ['bottom', 'side-l'], lengthMm: D },
        { between: ['bottom', 'side-r'], lengthMm: D },
        { between: ['back', 'side-l'], lengthMm: innerH },
        { between: ['back', 'side-r'], lengthMm: innerH },
        { between: ['back', 'top'], lengthMm: innerW },
        { between: ['back', 'bottom'], lengthMm: innerW },
      ],
      notes: [{ id: 'cubeProvisional' }],
    }
  },
}
