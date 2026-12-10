import type { Point } from './world.config'

const seams = [-3.2, -2.55, -2.05, -1.65, -1.3, -.98, -.71, -.46, -.23, 0, .23, .46, .71, .98, 1.3, 1.65, 2.05, 2.55, 3.2]

export function groundPlanks([x, y]: Point, far: number, near: number) {
  const xAt = (slope: number, depth: number) => x + slope * (depth - y)

  return seams.slice(0, -1).map((slope, index) => {
    const next = seams[index + 1]
    return {
      slope,
      edge: `M${xAt(slope, far)} ${far}L${xAt(slope, near)} ${near}`,
      band: `M${xAt(slope, far)} ${far}H${xAt(next, far)}L${xAt(next, near)} ${near}H${xAt(slope, near)}Z`,
      accent: index % 3 === 1,
    }
  })
}
