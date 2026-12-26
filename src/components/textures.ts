import * as THREE from 'three'

/**
 * Procedural plywood textures, drawn once on a canvas and reused.
 * The face texture is greyscale so a finish colour can tint it.
 */

/** One texture tile covers this much real surface. */
export const GRAIN_TILE_MM = 1800

const SIZE = 512

// --- small deterministic value noise -------------------------------------

function hash(x: number, y: number): number {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return s - Math.floor(s)
}

function noise(x: number, y: number): number {
  const xi = Math.floor(x)
  const yi = Math.floor(y)
  const xf = x - xi
  const yf = y - yi
  const u = xf * xf * (3 - 2 * xf)
  const v = yf * yf * (3 - 2 * yf)
  const top = hash(xi, yi) * (1 - u) + hash(xi + 1, yi) * u
  const bottom = hash(xi, yi + 1) * (1 - u) + hash(xi + 1, yi + 1) * u
  return top * (1 - v) + bottom * v
}

function fbm(x: number, y: number): number {
  return noise(x, y) * 0.55 + noise(x * 2.1, y * 2.1) * 0.3 + noise(x * 4.3, y * 4.3) * 0.15
}

// --- face grain ------------------------------------------------------------

export type Grain = 'fine' | 'bold'
/** 'v': grain lines run along the texture's V axis. 'u': along U. */
export type Direction = 'u' | 'v'

const GRAIN = {
  // rings: how many growth bands per tile; warp: how far they wander (the
  // "cathedral" figure of rotary-cut veneer); depth: how dark the bands get.
  // Session 41: birch is a quiet wood. Fewer, wider and fainter bands than before (the old 16 thin dark
  // bands per 900 mm read as pine), a soft band profile and short fine fibres.
  fine: { rings: 6, warp: 1.0, depth: 0.035, streak: 0.045, sharp: 2 },
  bold: { rings: 13, warp: 1.5, depth: 0.3, streak: 0.07, sharp: 5 },
}

function drawGrain(grain: Grain, direction: Direction): HTMLCanvasElement {
  const { rings, warp, depth, streak, sharp } = GRAIN[grain]
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = SIZE
  const ctx = canvas.getContext('2d')!
  const image = ctx.createImageData(SIZE, SIZE)

  for (let py = 0; py < SIZE; py++) {
    for (let px = 0; px < SIZE; px++) {
      // `across` cuts through the growth bands, `along` follows the fibres.
      const across = (direction === 'v' ? px : py) / SIZE
      const along = (direction === 'v' ? py : px) / SIZE
      const band = across * rings + fbm(across * 2.2, along * 0.7) * warp * rings * 0.35
      const ring = Math.pow(0.5 + 0.5 * Math.sin(band * Math.PI * 2), sharp)
      const fibre = fbm(across * 90, along * 2.5)
      const shade = 1 - depth * ring - streak * fibre
      const i = (py * SIZE + px) * 4
      image.data[i] = 255 * shade
      image.data[i + 1] = 255 * Math.pow(shade, 1.25) // bands lean warm, not grey
      image.data[i + 2] = 255 * Math.pow(shade, 1.7)
      image.data[i + 3] = 255
    }
  }
  ctx.putImageData(image, 0, 0)
  return canvas
}

// --- cut edge: the stacked plies -------------------------------------------

const PLIES = 13

function drawEdge(direction: Direction): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = direction === 'u' ? PLIES * 4 : 4
  canvas.height = direction === 'u' ? 4 : PLIES * 4
  const ctx = canvas.getContext('2d')!
  for (let i = 0; i < PLIES; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#e3cba0' : '#c2a273'
    if (direction === 'u') ctx.fillRect(i * 4, 0, 4, 4)
    else ctx.fillRect(0, i * 4, 4, 4)
  }
  return canvas
}

// --- cached base textures ---------------------------------------------------

const cache = new Map<string, THREE.CanvasTexture>()

function base(key: string, draw: () => HTMLCanvasElement): THREE.CanvasTexture {
  let texture = cache.get(key)
  if (!texture) {
    texture = new THREE.CanvasTexture(draw())
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = 8
    cache.set(key, texture)
  }
  return texture
}

/** A face texture scaled to a real surface of uMm x vMm, grain along the longer side. */
export function faceTexture(grain: Grain, uMm: number, vMm: number, seed: number): THREE.Texture {
  const direction: Direction = vMm >= uMm ? 'v' : 'u'
  const texture = base(`face-${grain}-${direction}`, () => drawGrain(grain, direction)).clone()
  texture.wrapS = texture.wrapT = THREE.MirroredRepeatWrapping
  texture.repeat.set(uMm / GRAIN_TILE_MM, vMm / GRAIN_TILE_MM)
  // Shift each panel to a different part of the sheet so no two look identical.
  texture.offset.set(hash(seed, 1), hash(seed, 2))
  return texture
}

/** An edge texture with the plies stacked across `direction`. */
export function edgeTexture(direction: Direction): THREE.Texture {
  const texture = base(`edge-${direction}`, () => drawEdge(direction)).clone()
  texture.magFilter = THREE.NearestFilter
  return texture
}
