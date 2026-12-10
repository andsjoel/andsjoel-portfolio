import { landscape } from '../landscape/landscape.config'

import type { Scene, SpatialLayer } from '../../engine/spatial'
export type { Point, SpatialLayer } from '../../engine/spatial'

export const worldScene = {
  id: 'andsjoel',
  viewBox: landscape.viewBox,
  camera: { vanishingPoint: landscape.vanishingPoint },
} satisfies Scene

const horizon = worldScene.camera.vanishingPoint
const structureParallax = 0.38

export const destination = {
  id: 'destination', depth: 0.3, position: [0, -24], travel: [0, 24],
  origin: horizon, baseScale: 0.7, parallax: 0,
} as const satisfies SpatialLayer

export const approachPlanes = {
  ground: {
    id: 'approach-ground', depth: 0.86, position: [0, 0], travel: [0, 205],
    origin: horizon, baseScale: 1, parallax: structureParallax,
  },
  stairs: {
    id: 'approach-stairs', depth: 1.15, position: [0, 0], travel: [0, 233],
    origin: horizon, baseScale: 1, parallax: structureParallax,
  },
  terrace: {
    id: 'approach-terrace', depth: 1.45, position: [0, 0], travel: [0, 250],
    origin: horizon, baseScale: 1, parallax: structureParallax,
  },
  leftTree: {
    id: 'approach-tree-left', depth: 1.8, position: [0, 0], travel: [-800, 62],
    origin: horizon, baseScale: 1, parallax: 1.45,
  },
  rightTree: {
    id: 'approach-tree-right', depth: 1.95, position: [0, 0], travel: [800, 46],
    origin: horizon, baseScale: 1, parallax: 1.62,
  },
} as const satisfies Record<string, SpatialLayer>

export const beachPathPlane = {
  origin: [1380, horizon[1]], position: [0, 0], travel: [-78, 214],
  baseScale: 1, depth: 0.77,
} as const

export const exteriorFromInterior = {
  id: 'exterior', depth: 0.21, position: [0, -46], travel: [0, 46],
  origin: horizon, baseScale: 0.79, parallax: 0,
} as const satisfies SpatialLayer

export const thresholdPlanes = {
  opening: {
    id: 'threshold-opening', depth: 6.9, position: [0, 0], travel: [-935, 0],
    origin: horizon, baseScale: 1, parallax: structureParallax,
  },
  floor: {
    id: 'threshold-floor', depth: 4.4, position: [0, 0], travel: [0, 26],
    origin: horizon, baseScale: 1, parallax: structureParallax,
  },
  furnishings: {
    id: 'threshold-furnishings', depth: 3.55, position: [0, 0], travel: [0, 14],
    origin: horizon, baseScale: 1, parallax: 1.1,
  },
} as const satisfies Record<string, SpatialLayer>

export const chaletFromLibrary = {
  id: 'chalet-from-library', depth: 0.14, position: [0, -22], travel: [0, 22],
  origin: horizon, baseScale: 0.86, parallax: 0,
} as const satisfies SpatialLayer

export const libraryPlanes = {
  opening: {
    id: 'library-opening', depth: 4.45, position: [0, 0], travel: [0, 0],
    origin: horizon, baseScale: 1, parallax: structureParallax,
  },
  shelves: {
    id: 'library-shelves', depth: 2.58, position: [0, 0], travel: [0, 0],
    origin: horizon, baseScale: 1, parallax: structureParallax,
  },
  floor: {
    id: 'library-floor', depth: 3, position: [0, 0], travel: [0, 0],
    origin: horizon, baseScale: 1, parallax: structureParallax,
  },
  furnishings: {
    id: 'library-furnishings', depth: 3.6, position: [0, 0], travel: [0, 0],
    origin: horizon, baseScale: 1, parallax: 1.35,
  },
} as const satisfies Record<string, SpatialLayer>
