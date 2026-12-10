import type { ProjectionPlane as Plane } from './spatial'

export function projection(layer: Plane, progress: number) {
  const [x, y] = layer.origin
  const [offsetX, offsetY] = layer.position
  const [travelX, travelY] = layer.travel
  const scale = layer.baseScale + layer.depth * progress
  return { scale, x: offsetX + travelX * progress + x * (1 - scale), y: offsetY + travelY * progress + y * (1 - scale) }
}

export function projectLayer(layer: Plane, progress: number) {
  const { scale, x, y } = projection(layer, progress)
  return `matrix(${scale} 0 0 ${scale} ${x} ${y})`
}

export function projectPoint([x, y]: readonly [number, number], layer: Plane, progress: number) {
  const camera = projection(layer, progress)
  return [x * camera.scale + camera.x, y * camera.scale + camera.y] as const
}

export function unprojectPoint([x, y]: readonly [number, number], layer: Plane, progress: number) {
  const camera = projection(layer, progress)
  return [(x - camera.x) / camera.scale, (y - camera.y) / camera.scale] as const
}

export function positionWithinLayer(
  point: readonly [number, number],
  plane: Plane,
  parent: Plane,
  progress: number,
  planeProgress = progress,
): readonly [number, number] {
  return unprojectPoint(projectPoint(point, plane, planeProgress), parent, progress)
}
