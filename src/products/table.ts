import type { Assembly, ProductDefinition } from '../core/types'

/** Height of the two rails under the top. */
const APRON_MM = 120
/** How far the rails sit back from the long edges. */
const APRON_INSET_MM = 40

/**
 * Display table: top on two end panels, with a rail along each long side
 * under the top to keep it flat and stop the ends from racking.
 */
export const table: ProductDefinition = {
  id: 'table',
  name: 'Display table',
  tagline: 'Table for books, objects and print',
  ranges: {
    width: { min: 800, max: 2000, default: 1400, step: 10 },
    depth: { min: 500, max: 900, default: 700, step: 10 },
    height: { min: 600, max: 1000, default: 750, step: 10 },
  },
  build({ width: L, depth: D, height: H }, t): Assembly {
    const legH = H - t
    const endX = L / 2 - t / 2
    const span = L - 2 * t
    const apronY = legH - APRON_MM / 2
    const apronZ = D / 2 - APRON_INSET_MM - t / 2

    return {
      panels: [
        { id: 'top', name: 'Top', center: [0, H - t / 2, 0], size: [L, t, D] },
        { id: 'end-l', name: 'End panel', center: [-endX, legH / 2, 0], size: [t, legH, D] },
        { id: 'end-r', name: 'End panel', center: [endX, legH / 2, 0], size: [t, legH, D] },
        { id: 'rail-f', name: 'Rail', center: [0, apronY, apronZ], size: [span, APRON_MM, t] },
        { id: 'rail-b', name: 'Rail', center: [0, apronY, -apronZ], size: [span, APRON_MM, t] },
      ],
      joints: [
        { between: ['top', 'end-l'], lengthMm: D },
        { between: ['top', 'end-r'], lengthMm: D },
        ...(['rail-f', 'rail-b'] as const).flatMap((r) => [
          { between: ['top', r] as [string, string], lengthMm: span },
          { between: [r, 'end-l'] as [string, string], lengthMm: APRON_MM },
          { between: [r, 'end-r'] as [string, string], lengthMm: APRON_MM },
        ]),
      ],
      notes: [{ id: 'tableProvisional' }],
    }
  },
}
