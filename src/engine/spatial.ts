export type Point = readonly [number, number]

export type Transform = {
  position: Point
  scale: number
}

export type ProjectionPlane = {
  origin: Point
  position: Point
  travel: Point
  baseScale: number
  depth: number
}

export type SpatialLayer = ProjectionPlane & {
  id: string
  parallax: number
}

export type Camera = {
  vanishingPoint: Point
}

export type Scene = {
  id: string
  viewBox: readonly [number, number, number, number]
  camera: Camera
}
