import { joinery } from '../config/pricing'
import { defaultDesign, normalise } from './quote'
import type { Design } from './types'

/** The whole design lives in the query string, so any URL is a shareable design. */
export function designToQuery(d: Design): string {
  return new URLSearchParams({
    p: d.product,
    w: String(d.width),
    d: String(d.depth),
    h: String(d.height),
    t: String(d.thickness),
    f: d.finish,
    // Joinery is an internal choice; it only appears in the URL when it is not the default.
    ...(d.joinery === joinery[0].id ? {} : { j: d.joinery }),
  }).toString()
}

export function designFromQuery(search: string): Design {
  const q = new URLSearchParams(search)
  const base = defaultDesign(q.get('p') ?? '')
  const num = (key: string, fallback: number) => (q.has(key) ? Number(q.get(key)) : fallback)
  return normalise({
    product: base.product,
    width: num('w', base.width),
    depth: num('d', base.depth),
    height: num('h', base.height),
    thickness: num('t', base.thickness) as Design['thickness'],
    finish: (q.get('f') ?? base.finish) as Design['finish'],
    joinery: (q.get('j') ?? base.joinery) as Design['joinery'],
  })
}
