import type { ProductDefinition } from '../core/types'
import { bench } from './bench'
import { cabinet } from './cabinet'
import { cube } from './cube'
import { platform } from './platform'
import { podium } from './podium'
import { riser } from './riser'
import { table } from './table'

/** Add a product by writing one definition file and listing it here. */
export const products: ProductDefinition[] = [podium, bench, cabinet, table, cube, riser, platform]

export const productById = (id: string): ProductDefinition =>
  products.find((p) => p.id === id) ?? products[0]
