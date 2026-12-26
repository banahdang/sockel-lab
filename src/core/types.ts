import type { FinishId, JoineryId, ThicknessMm } from '../config/pricing'

/** One plywood panel: an axis-aligned box in the assembled piece. All mm. */
export interface Panel {
  id: string
  name: string
  /** Centre of the panel in the assembly. X = width, Y = up, Z = depth. */
  center: [number, number, number]
  /** Extent along X, Y, Z. The smallest of the three is the sheet thickness. */
  size: [number, number, number]
}

/** An edge where two panels are joined; its length drives the fixing count. */
export interface JointEdge {
  between: [string, string]
  lengthMm: number
}

/** A remark about the build: which one, and the numbers it mentions. */
export interface Note {
  id: 'rib' | 'midSupport' | 'benchProvisional' | 'tableProvisional' | 'shelves' | 'cubeProvisional' | 'centreRail' | 'riserProvisional' | 'platformProvisional'
  values?: number[]
}

export interface Assembly {
  panels: Panel[]
  joints: JointEdge[]
  /** Shown to the customer when a rule changed the build. Worded per language in i18n. */
  notes: Note[]
}

export interface Dimensions {
  width: number
  depth: number
  height: number
}

export interface Design extends Dimensions {
  product: string
  thickness: ThicknessMm
  finish: FinishId
  joinery: JoineryId
}

export interface Range {
  min: number
  max: number
  default: number
  step: number
}

export interface ProductDefinition {
  id: string
  name: string
  tagline: string
  ranges: { width: Range; depth: Range; height: Range }
  /** Sizes people ask for often. A shortcut fills them in; every one stays editable. */
  presets?: Dimensions[]
  build(dim: Dimensions, t: number): Assembly
}

/** A panel as the workshop sees it: a flat rectangle of a given thickness. */
export interface CutPart {
  name: string
  lengthMm: number
  widthMm: number
  thicknessMm: number
  qty: number
}
