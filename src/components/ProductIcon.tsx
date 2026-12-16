import { thicknesses } from '../config/pricing'
import type { ProductDefinition } from '../core/types'

/**
 * Isometric line drawing of a product at its default size, generated from the
 * same panel list as the 3D view, so a new product gets its thumbnail for free.
 */
export function ProductIcon({ product }: { product: ProductDefinition }) {
  const { width, depth, height } = product.ranges
  const { panels } = product.build(
    { width: width.default, depth: depth.default, height: height.default },
    thicknesses[0].mm,
  )

  // Viewed from the front-right, above: x runs right, z towards the viewer, y up.
  const project = (x: number, y: number, z: number): [number, number] => [(x - z) * 0.866, (x + z) * 0.5 - y]

  const faces = [...panels]
    .sort((a, b) => a.center[0] + a.center[1] + a.center[2] - (b.center[0] + b.center[1] + b.center[2]))
    .flatMap((p) => {
      const [x0, y0, z0] = p.center.map((c, i) => c - p.size[i] / 2)
      const [x1, y1, z1] = p.center.map((c, i) => c + p.size[i] / 2)
      const face = (points: [number, number, number][], fill: string) => ({
        key: `${p.id}-${fill}`,
        fill,
        points: points.map((pt) => project(...pt)),
      })
      return [
        face([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], '#ffffff'),
        face([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], '#f1f1f1'),
        face([[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], '#e2e2e2'),
      ]
    })

  const xs = faces.flatMap((f) => f.points.map((pt) => pt[0]))
  const ys = faces.flatMap((f) => f.points.map((pt) => pt[1]))
  const [minX, maxX, minY, maxY] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  // Square view box so every product is drawn at the same scale reference.
  const side = Math.max(maxX - minX, maxY - minY) * 1.12
  const viewBox = [(minX + maxX - side) / 2, (minY + maxY - side) / 2, side, side].join(' ')

  return (
    <svg viewBox={viewBox} role="img" aria-label={product.name}>
      {faces.map((f) => (
        <polygon
          key={f.key}
          points={f.points.map((pt) => pt.join(',')).join(' ')}
          fill={f.fill}
          stroke="#111"
          strokeWidth={side / 160}
          strokeLinejoin="round"
        />
      ))}
    </svg>
  )
}
