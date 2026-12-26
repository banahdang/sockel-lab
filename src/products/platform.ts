import type { Assembly, JointEdge, Note, Panel, ProductDefinition } from '../core/types'

/** The top is carried at least this often along the longer side. Provisional, like the plinth's rib rule. */
const RIB_EVERY_MM = 600

/**
 * Floor plinth (session 44): a low, wide box for an object that stands near the floor, such as a
 * floor sculpture, a large vessel or a group of pieces. Built like the box plinth (one top over
 * the full footprint, front and back full width, sides between them), with ribs across the
 * shorter direction so no part of the top spans more than RIB_EVERY_MM without support.
 * It is not a stage: nothing here is load-tested, and the note says not to stand on it.
 */
export const platform: ProductDefinition = {
  id: 'platform',
  name: 'Floor plinth',
  tagline: 'Low, wide plinth for an object near the floor',
  ranges: {
    width: { min: 600, max: 2400, default: 1200, step: 10 },
    depth: { min: 400, max: 1200, default: 800, step: 10 },
    height: { min: 100, max: 290, default: 150, step: 10 },
  },
  presets: [
    { width: 800, depth: 800, height: 150 },
    { width: 1200, depth: 800, height: 150 },
    { width: 1200, depth: 1200, height: 200 },
    { width: 1800, depth: 900, height: 200 },
  ],
  build({ width: W, depth: D, height: H }, t): Assembly {
    const wallH = H - t
    const wallY = wallH / 2
    const innerD = D - 2 * t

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

    // Ribs run front to back, evenly spaced along the width.
    const ribs = Math.max(0, Math.ceil(W / RIB_EVERY_MM) - 1)
    for (let i = 1; i <= ribs; i++) {
      const id = `rib-${i}`
      const x = -W / 2 + (W * i) / (ribs + 1)
      panels.push({ id, name: `Rib ${i}`, center: [x, wallY, 0], size: [t, wallH, innerD] })
      joints.push({ between: [id, 'top'], lengthMm: innerD }, { between: [id, 'front'], lengthMm: wallH }, { between: [id, 'back'], lengthMm: wallH })
    }

    const notes: Note[] = [{ id: 'platformProvisional', values: [ribs, RIB_EVERY_MM] }]
    return { panels, joints, notes }
  },
}
