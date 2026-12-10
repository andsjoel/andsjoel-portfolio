import { Fragment } from 'react'
import { positionWithinLayer, unprojectPoint } from '../../../../engine/projection'
import { groundPlanks } from '../../groundPerspective'
import { libraryPlanes } from '../../world.config'
import type { Point } from '../../world.config'
import { aperture, doorway, doorwayPath } from './library.config'

const { left, top, right, sill, radius } = doorway
const rim = doorwayPath(left - 13, top - 13, right + 13, sill, radius + 10)

export function LibraryBackWall() {
  return (
    <g data-element="library-back-wall">
      <path fill="var(--library-wall)" fillRule="evenodd" d={`M-900-900H2820V${doorway.sill}H-900Z${aperture}`} />
      <path fill="var(--library-trim)" d="M-900 62H2820V80H-900Z" />
      <path className="library-line" fill="none" d="M-900 80H2820" />
    </g>
  )
}

export function LibraryDoorway({ focus }: { focus: Point }) {
  const { revealScale: scale } = doorway
  const [x, y] = focus
  const back = doorwayPath(
    x + (left - x) * scale,
    y + (top - y) * scale,
    x + (right - x) * scale,
    y + (sill - y) * scale,
    radius * scale,
  )

  return (
    <g data-element="library-doorway">
      <path fill="var(--library-reveal)" fillRule="evenodd" d={`${aperture}${back}`} />
      <path className="library-line" fill="var(--library-trim)" fillRule="evenodd" d={`${rim}${aperture}`} />
      <path className="library-line" fill="none" d={back} />
    </g>
  )
}

export function LibraryFloor({ focus, progress }: { focus: Point; progress: number }) {
  const { opening, floor } = libraryPlanes
  const [, y] = positionWithinLayer([0, doorway.sill], opening, floor, progress)
  const edge = y - 0.45
  const end = 1480
  const planks = groundPlanks(unprojectPoint(focus, floor, progress), edge, end)

  return (
    <g data-element="library-floor-surface">
      <path fill="var(--library-floor)" d={`M-900 ${edge}H2820V${end}H-900Z`} />
      {planks.map(({ slope, band, edge, accent }) => (
        <Fragment key={slope}>
          {accent && <path fill="var(--library-floor-light)" d={band} />}
          <path className="library-floor-line" fill="none" d={edge} />
        </Fragment>
      ))}
    </g>
  )
}
