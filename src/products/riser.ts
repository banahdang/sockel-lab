import type { Assembly, ProductDefinition } from '../core/types'

/**
 * Display riser (session 22): a top on two end panels, open at the front, the back and
 * underneath. Three panels and two joints, so it is the lowest-priced piece on the site.
 * It stands on a counter, a shelf, a table or a plinth and lifts small objects to a second
 * level. Made for small objects only; no load figure is given, and the note says so.
 */
export const riser: ProductDefinition = {
  id: 'riser',
  name: 'Display riser',
  tagline: 'Low bridge for a counter, shelf or table: lifts small objects to a second level',
  ranges: {
    width: { min: 200, max: 900, default: 400, step: 10 },
    depth: { min: 150, max: 400, default: 250, step: 10 },
    height: { min: 80, max: 300, default: 150, step: 10 },
  },
  presets: [
    { width: 300, depth: 200, height: 100 },
    { width: 400, depth: 250, height: 150 },
    { width: 600, depth: 250, height: 200 },
    { width: 900, depth: 300, height: 150 },
  ],
  build({ width: W, depth: D, height: H }, t): Assembly {
    const legH = H - t
    const legX = W / 2 - t / 2
    return {
      panels: [
        { id: 'top', name: 'Top', center: [0, H - t / 2, 0], size: [W, t, D] },
        { id: 'end-l', name: 'End', center: [-legX, legH / 2, 0], size: [t, legH, D] },
        { id: 'end-r', name: 'End', center: [legX, legH / 2, 0], size: [t, legH, D] },
      ],
      joints: [
        { between: ['top', 'end-l'], lengthMm: D },
        { between: ['top', 'end-r'], lengthMm: D },
      ],
      notes: [{ id: 'riserProvisional' }],
    }
  },
}
