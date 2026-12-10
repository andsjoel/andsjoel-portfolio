import { Fragment } from 'react'
import { positionWithinLayer, unprojectPoint } from '../../../../engine/projection'
import { groundPlanks } from '../../groundPerspective'
import { thresholdPlanes } from '../../world.config'
import type { Point } from '../../world.config'
import { doorway } from './threshold.config'

const floorEnd = 1500

export function InteriorFloor({ progress, openingProgress, focus }: {
  progress: number
  openingProgress: number
  focus: Point
}) {
  const { opening, floor } = thresholdPlanes
  const [, thresholdY] = positionWithinLayer([0, doorway.sill], opening, floor, progress, openingProgress)
  const edge = thresholdY - 0.4
  const planks = groundPlanks(unprojectPoint(focus, floor, progress), edge, floorEnd)

  return (
    <g data-element="interior-floor">
      <path fill="var(--chalet-floor)" d={`M-980 ${edge}H2900V${floorEnd}H-980Z`} />
      {planks.map(({ slope, edge, band, accent }) => (
        <Fragment key={slope}>
          {accent && <path fill="var(--chalet-board)" d={band} />}
          <path className="chalet-floor-line" fill="none" d={edge} />
        </Fragment>
      ))}
    </g>
  )
}
