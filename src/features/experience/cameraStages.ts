export const cameraStops = [0, 1 / 3, 2 / 3, 1] as const
export const cameraStageCount = cameraStops.length - 1

function ease(progress: number) {
  const t = Math.min(1, Math.max(0, progress))
  return t * t * (3 - 2 * t)
}

export function cameraStages(progress: number) {
  return {
    leavingLibrary: ease((progress - cameraStops[0]) / (cameraStops[1] - cameraStops[0])),
    leavingInterior: ease((progress - cameraStops[1]) / (cameraStops[2] - cameraStops[1])),
    approachingBeach: ease((progress - cameraStops[2]) / (cameraStops[3] - cameraStops[2])),
  }
}

export function adjacentCameraStop(progress: number, direction: 1 | -1) {
  if (direction === 1) return cameraStops.find((stop) => stop > progress) ?? 1

  return cameraStops.findLast((stop) => stop < progress) ?? 0
}
