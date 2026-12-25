import { ContactShadows, OrbitControls, useTexture } from '@react-three/drei'
import { Canvas, useLoader, useThree } from '@react-three/fiber'
import { Suspense, useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js'
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js'
import type { Panel } from '../core/types'
import { edgeTexture, faceTexture, type Grain } from './textures'

/** Scene units are metres; the model is defined in millimetres. */
const MM = 0.001

/**
 * For each of a box's six sides (+x, -x, +y, -y, +z, -z), which model axes
 * its texture U and V run along.
 */
const SIDE_UV: [number, number][] = [
  [2, 1],
  [2, 1],
  [0, 2],
  [0, 2],
  [0, 1],
  [0, 1],
]

export function PanelMesh(props: { panel: Panel; index: number; color: string; grain: Grain }) {
  const { panel, index, color, grain } = props

  // The pair of sides on the thinnest axis is the sheet face and gets tinted
  // wood grain; the other four are cut edges and show the plies.
  const materials = useMemo(() => {
    const thin = panel.size.indexOf(Math.min(...panel.size))
    return SIDE_UV.map(([u, v], side) => {
      if (Math.floor(side / 2) === thin) {
        return new THREE.MeshStandardMaterial({
          map: faceTexture(grain, panel.size[u], panel.size[v], index * 7 + side),
          color,
          roughness: 0.8,
        })
      }
      return new THREE.MeshStandardMaterial({ map: edgeTexture(u === thin ? 'u' : 'v'), roughness: 0.9 })
    })
  }, [panel.size, index, color, grain])

  useEffect(
    () => () => {
      for (const m of materials) {
        m.map?.dispose()
        m.dispose()
      }
    },
    [materials],
  )

  return (
    <mesh position={panel.center} material={materials} castShadow receiveShadow>
      <boxGeometry args={panel.size} />
    </mesh>
  )
}

/** The scale figures on offer and how tall each stands, in mm. */
export const FIGURES = {
  man: { label: 'Man, 175 cm', heightMm: 1750 },
  woman: { label: 'Woman, 165 cm', heightMm: 1650 },
} as const
export type FigureId = keyof typeof FIGURES

/** How far the figure stands from the piece, in mm. */
const FIGURE_GAP = 350
const FIGURE_HALF_WIDTH = 270

/** How far the hanging arms angle away from the body (0 = straight down). */
const ARM_SPREAD = 0.14

// The model file names textures that are not shipped; anything it asks for
// other than itself is answered with a blank pixel and replaced below.
const BLANK =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII='
const figureFiles = new THREE.LoadingManager()
figureFiles.setURLModifier((url) => (/\.fbx$/i.test(url) ? url : BLANK))

/**
 * A clothed human figure standing beside the piece so its size reads at a
 * glance. `x` is where the figure's centre line stands.
 * Models: Microsoft Rocketbox avatars "Male_Adult_01" and "Female_Adult_01", MIT licence.
 */
export function ScaleFigure({ x, kind }: { x: number; kind: FigureId }) {
  const dir = `/figure/${kind}`
  const source = useLoader(FBXLoader, `${dir}/person.fbx`, (loader) => {
    loader.manager = figureFiles
  })
  const [body, head, hair] = useTexture([`${dir}/body.jpg`, `${dir}/head.jpg`, `${dir}/opacity.png`])

  const { figure, scale, offset } = useMemo(() => {
    const figure = cloneSkinned(source)
    for (const map of [body, head, hair]) map.colorSpace = THREE.SRGBColorSpace
    const skins: Record<string, THREE.Material> = {
      body: new THREE.MeshStandardMaterial({ map: body, roughness: 0.9 }),
      head: new THREE.MeshStandardMaterial({ map: head, roughness: 0.9 }),
      opacity: new THREE.MeshStandardMaterial({ map: hair, roughness: 0.9, alphaTest: 0.4, side: THREE.DoubleSide }),
    }

    // The model comes in a T-pose. Swing each upper arm so it hangs at the
    // side, working in world space so the bones' own axes do not matter.
    figure.updateMatrixWorld(true)
    for (const side of ['L', 'R']) {
      const upper = figure.getObjectByName(`Bip01_${side}_UpperArm`)
      const fore = figure.getObjectByName(`Bip01_${side}_Forearm`)
      if (!upper?.parent || !fore) continue
      const along = fore.getWorldPosition(new THREE.Vector3()).sub(upper.getWorldPosition(new THREE.Vector3())).normalize()
      const hanging = new THREE.Vector3(along.x * ARM_SPREAD, -1, along.z * ARM_SPREAD).normalize()
      const swing = new THREE.Quaternion().setFromUnitVectors(along, hanging)
      const world = swing.multiply(upper.getWorldQuaternion(new THREE.Quaternion()))
      const parent = upper.parent.getWorldQuaternion(new THREE.Quaternion())
      upper.quaternion.copy(parent.invert().multiply(world))
    }
    figure.updateMatrixWorld(true)

    const box = new THREE.Box3()
    figure.traverse((node) => {
      if ((node as THREE.Light).isLight) node.visible = false
      const mesh = node as THREE.SkinnedMesh
      if (!mesh.isSkinnedMesh) return
      const old = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
      mesh.material = old.map((m) => skins[m.name.split('_').pop() ?? ''] ?? skins.body)
      mesh.castShadow = true
      mesh.frustumCulled = false
      mesh.computeBoundingBox()
      box.union(mesh.boundingBox!.clone().applyMatrix4(mesh.matrixWorld))
    })
    const scale = FIGURES[kind].heightMm / (box.max.y - box.min.y)
    const centre = box.getCenter(new THREE.Vector3())
    return { figure, scale, offset: [-centre.x * scale, -box.min.y * scale, -centre.z * scale] as const }
  }, [source, body, head, hair, kind])

  return (
    <group position={[x + offset[0], offset[1], offset[2]]} scale={scale}>
      <primitive object={figure} />
    </group>
  )
}

/** Keeps the piece framed as it grows and shrinks, without resetting the view angle. */
function Framing({ extent, targetX, targetY }: { extent: number; targetX: number; targetY: number }) {
  const { camera } = useThree()
  const controls = useRef<React.ComponentRef<typeof OrbitControls>>(null)

  useEffect(() => {
    const target = new THREE.Vector3(targetX, targetY, 0)
    const direction = camera.position.clone().sub(controls.current?.target ?? target)
    if (direction.lengthSq() === 0) direction.set(1, 0.7, 1.3)
    camera.position.copy(target).add(direction.setLength(extent * 2.6))
    controls.current?.target.copy(target)
    controls.current?.update()
  }, [camera, extent, targetX, targetY])

  return (
    <OrbitControls
      ref={controls}
      enablePan={false}
      minDistance={extent * 1.2}
      maxDistance={extent * 5}
    />
  )
}

export function Viewer(props: { panels: Panel[]; color: string; grain: Grain; figure: FigureId | null }) {
  const { panels, color, grain, figure } = props
  const { extent, centerX, centerY, figureX } = useMemo(() => {
    const box = new THREE.Box3()
    for (const p of panels) {
      const c = new THREE.Vector3(...p.center)
      const half = new THREE.Vector3(...p.size).multiplyScalar(0.5)
      box.expandByPoint(c.clone().sub(half)).expandByPoint(c.clone().add(half))
    }
    // The figure stands just left of the piece; the view is framed around both.
    const figureX = box.min.x - FIGURE_GAP - FIGURE_HALF_WIDTH
    if (figure) {
      box.expandByPoint(new THREE.Vector3(figureX - FIGURE_HALF_WIDTH, 0, 0))
      box.expandByPoint(new THREE.Vector3(figureX, FIGURES[figure].heightMm, 0))
    }
    const size = box.getSize(new THREE.Vector3()).multiplyScalar(MM)
    const center = box.getCenter(new THREE.Vector3()).multiplyScalar(MM)
    return { extent: Math.max(size.x, size.y, size.z), centerX: center.x, centerY: center.y, figureX }
  }, [panels, figure])

  return (
    <Canvas flat shadows camera={{ position: [1.6, 1.1, 2.2], fov: 35, near: 0.05, far: 60 }} dpr={[1, 2]}>
      <hemisphereLight args={['#ffffff', '#e6e6e6', 1.9]} />
      <directionalLight
        position={[3, 5, 4]}
        intensity={1.5}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-3}
        shadow-camera-right={3}
        shadow-camera-top={3}
        shadow-camera-bottom={-3}
      />
      <directionalLight position={[-4, 2, -3]} intensity={0.6} />
      <group scale={MM}>
        {panels.map((p, i) => (
          <PanelMesh key={p.id} panel={p} index={i} color={color} grain={grain} />
        ))}
        {figure && (
          <Suspense fallback={null}>
            <ScaleFigure key={figure} x={figureX} kind={figure} />
          </Suspense>
        )}
      </group>
      <ContactShadows position={[0, 0, 0]} scale={extent * 7} blur={2.6} opacity={0.28} far={2} />
      <Framing extent={extent} targetX={centerX} targetY={centerY} />
    </Canvas>
  )
}
