import { ContactShadows } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { Suspense, useMemo } from 'react'
import * as THREE from 'three'
import { finishes } from '../config/pricing'
import { quote } from '../core/quote'
import { designFromQuery } from '../core/url'
import { PanelMesh, ScaleFigure, type FigureId } from './Viewer'

/**
 * `?scene=<id>` (session 40, after YJ's note on the front page image): a staged render of
 * real configurations in a plain room, used to make the front page slides
 * (`public/slides/*.jpg`, captured with a headless browser). Every piece is built from the
 * same panels the configurator shows, so a slide never shows something the site cannot make.
 * The objects standing on the pieces are plain shapes, not products.
 */
type Prop = { kind: 'vase' | 'bowl' | 'sphere' | 'block' | 'book'; dx?: number; dz?: number; s?: number; color: string }
type Piece = { q: string; x: number; z: number; rot?: number; props?: Prop[] }
type SceneDef = { pieces: Piece[]; camera: [number, number, number]; target: [number, number, number]; fov?: number; figure?: { kind: FigureId; x: number; z: number; rot?: number }; wall: string; floor: string }

const P = (product: string, w: number, d: number, h: number, f = 'birch') => `?p=${product}&w=${w}&d=${d}&h=${h}&t=18&f=${f}`

export const scenes: Record<string, SceneDef> = {
  // Three podiums of different heights with ceramics: the gallery case.
  gallery: {
    wall: '#f4f2ee',
    floor: '#c9c6c0',
    camera: [1.9, 1.5, 5.9],
    target: [0.35, 0.82, 0],
    pieces: [
      { q: P('podium', 400, 400, 1100), x: -700, z: 0, props: [{ kind: 'vase', color: '#2f4a5a', s: 1.2 }] },
      { q: P('podium', 500, 500, 800), x: 80, z: 350, props: [{ kind: 'bowl', color: '#b6532f', s: 1.3 }] },
      { q: P('podium', 350, 350, 1300), x: 760, z: -250, props: [{ kind: 'sphere', color: '#e9e4da', s: 0.9 }] },
    ],
    figure: { kind: 'woman', x: 1330, z: -450, rot: -0.5 },
  },
  // Risers as steps on a table, cubes on the floor: the shop case.
  shop: {
    wall: '#efe9df',
    floor: '#b9b2a6',
    camera: [1.3, 1.8, 5.2],
    target: [0, 0.55, 0.35],
    pieces: [
      { q: P('table', 1600, 700, 750), x: 0, z: 0 },
      { q: P('cube', 400, 400, 400), x: -700, z: 900, rot: 0.25, props: [{ kind: 'vase', color: '#c9a227', s: 1.1 }] },
      { q: P('cube', 400, 400, 400, 'white'), x: 650, z: 1000, rot: -0.2, props: [{ kind: 'block', color: '#3d5a47', s: 1 }, { kind: 'bowl', color: '#d9d2c5', dx: 90, dz: 80, s: 0.6 }] },
    ],
  },
  // A bench in front of a podium: the exhibition room.
  bench: {
    wall: '#f1f0ec',
    floor: '#c4c1bb',
    camera: [2.0, 1.5, 6.0],
    target: [0.2, 0.7, 0],
    pieces: [
      { q: P('bench', 1600, 400, 450), x: 0, z: 700 },
      { q: P('podium', 500, 500, 1000, 'black'), x: -900, z: -600, props: [{ kind: 'sphere', color: '#d8cdb8', s: 1.2 }] },
      { q: P('podium', 500, 500, 700, 'black'), x: 500, z: -700, props: [{ kind: 'vase', color: '#8a2f2a', s: 1.3 }] },
    ],
    figure: { kind: 'man', x: 1250, z: -350, rot: -0.7 },
  },
  // A cabinet and a table with small models: the studio or the school.
  studio: {
    wall: '#f3f1ec',
    floor: '#cbc7bf',
    camera: [2.3, 1.8, 6.0],
    target: [0.05, 0.72, 0],
    pieces: [
      { q: P('table', 1800, 800, 900), x: 0, z: 700, props: [{ kind: 'block', color: '#ffffff', dx: -450, s: 1.4 }, { kind: 'block', color: '#e3ded4', dx: 100, dz: 120, s: 0.9 }, { kind: 'book', color: '#2c4a7c', dx: 560, dz: -120 }] },
      { q: P('cabinet', 900, 400, 1200), x: 350, z: -1100 },
    ],
  },
}

/** On the table of the shop scene: three risers as steps, each with something on it. */
const shopRisers: Piece[] = [
  { q: P('riser', 300, 250, 100), x: -480, z: 60, props: [{ kind: 'bowl', color: '#2f4a5a', s: 0.8 }] },
  { q: P('riser', 300, 250, 200), x: -120, z: 0, props: [{ kind: 'vase', color: '#b6532f', s: 0.8 }] },
  { q: P('riser', 300, 250, 300), x: 240, z: -60, props: [{ kind: 'sphere', color: '#e9e4da', s: 0.6 }] },
]

function PropMesh({ p, y }: { p: Prop; y: number }) {
  const s = (p.s ?? 1) * 100
  const mat = <meshStandardMaterial color={p.color} roughness={0.55} />
  const pos = (h: number): [number, number, number] => [p.dx ?? 0, y + h, p.dz ?? 0]
  if (p.kind === 'sphere')
    return (
      <mesh position={pos(s * 1.1)} castShadow>
        <sphereGeometry args={[s * 1.1, 48, 32]} />
        {mat}
      </mesh>
    )
  if (p.kind === 'block')
    return (
      <mesh position={pos(s * 0.7)} castShadow>
        <boxGeometry args={[s * 1.6, s * 1.4, s * 1.1]} />
        {mat}
      </mesh>
    )
  if (p.kind === 'book')
    return (
      <mesh position={pos(20)} rotation={[0, 0.3, 0]} castShadow>
        <boxGeometry args={[240, 40, 320]} />
        {mat}
      </mesh>
    )
  const profile =
    p.kind === 'vase'
      ? [[0, 0], [0.55, 0], [0.8, 0.5], [0.9, 1.2], [0.7, 2.0], [0.35, 2.6], [0.3, 3.0], [0.42, 3.2]]
      : [[0, 0], [0.5, 0], [0.9, 0.25], [1.25, 0.7], [1.35, 0.95]]
  const points = profile.map(([r, h]) => new THREE.Vector2(r * s, h * s))
  return (
    <mesh position={pos(0)} castShadow>
      <latheGeometry args={[points, 64]} />
      <meshStandardMaterial color={p.color} roughness={0.45} side={THREE.DoubleSide} />
    </mesh>
  )
}

function PieceGroup({ piece, baseY = 0 }: { piece: Piece; baseY?: number }) {
  const { panels, finish, height } = useMemo(() => {
    const design = designFromQuery(piece.q)
    return { panels: quote(design).assembly.panels, finish: finishes.find((f) => f.id === design.finish)!, height: design.height }
  }, [piece.q])
  return (
    <group position={[piece.x, baseY, piece.z]} rotation={[0, piece.rot ?? 0, 0]}>
      {panels.map((p, i) => (
        <PanelMesh key={p.id} panel={p} index={i} color={finish.color} grain={finish.grain} />
      ))}
      {piece.props?.map((p, i) => <PropMesh key={i} p={p} y={height} />)}
    </group>
  )
}

export function Scene() {
  const id = new URLSearchParams(window.location.search).get('scene') ?? 'gallery'
  const def = scenes[id] ?? scenes.gallery
  return (
    <div className="scene-stage" style={{ position: 'fixed', inset: 0, background: def.wall }}>
      <Canvas
        flat
        shadows
        gl={{ preserveDrawingBuffer: true, antialias: true }}
        dpr={2}
        camera={{ position: def.camera, fov: def.fov ?? 34, near: 0.05, far: 80 }}
        onCreated={({ camera }) => {
          camera.lookAt(...def.target)
          document.body.dataset.sceneReady = 'yes'
        }}
      >
        <color attach="background" args={[def.wall]} />
        <hemisphereLight args={['#ffffff', '#d9d4cb', 1.7]} />
        <directionalLight position={[4, 6, 5]} intensity={1.7} castShadow shadow-mapSize={[4096, 4096]} shadow-camera-left={-5} shadow-camera-right={5} shadow-camera-top={5} shadow-camera-bottom={-5} shadow-bias={-0.0004} />
        <directionalLight position={[-5, 3, 2]} intensity={0.5} />
        {/* Floor and back wall of a plain room. */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.001, 0]} receiveShadow>
          <planeGeometry args={[40, 40]} />
          <meshStandardMaterial color={def.floor} roughness={0.95} />
        </mesh>
        <mesh position={[0, 5, -2.2]} receiveShadow>
          <planeGeometry args={[40, 10]} />
          <meshStandardMaterial color={def.wall} roughness={1} />
        </mesh>
        <group scale={0.001}>
          {def.pieces.map((p, i) => (
            <PieceGroup key={i} piece={p} />
          ))}
          {id === 'shop' && shopRisers.map((p, i) => <PieceGroup key={`r${i}`} piece={p} baseY={750} />)}
          {def.figure && (
            <Suspense fallback={null}>
              <group position={[def.figure.x, 0, def.figure.z]} rotation={[0, def.figure.rot ?? 0, 0]}>
                <ScaleFigure x={0} kind={def.figure.kind} />
              </group>
            </Suspense>
          )}
        </group>
        <ContactShadows position={[0, 0.001, 0]} scale={14} blur={2.4} opacity={0.22} far={2.5} />
      </Canvas>
    </div>
  )
}
