import { positionWithinLayer } from '../../../../engine/projection'
import { approachPlanes } from '../../world.config'
import { landing } from './landing'

export function Staircase({ progress }: { progress: number }) {
  const { stairs, ground, terrace } = approachPlanes
  const far = positionWithinLayer([landing.beach.center - landing.beach.halfWidth, landing.beach.y], ground, stairs, progress)
  const near = positionWithinLayer([landing.deck.center - landing.deck.halfWidth, landing.deck.y], terrace, stairs, progress)
  const center = landing.deck.center
  // Continue the first tread under the deck lip to hide the join at every scale.
  const edge = (t: number) => [
    far[0] + (near[0] - far[0]) * t,
    far[1] + (near[1] + 1 - far[1]) * t,
  ] as const
  const quad = (a: number, b: number) => {
    const [ax, ay] = edge(a)
    const [bx, by] = edge(b)
    return `M${ax} ${ay}H${2 * center - ax}L${2 * center - bx} ${by}H${bx}Z`
  }
  const [fx, fy] = edge(0)
  const [nx, ny] = edge(1)

  return (
    <g data-element="wooden-staircase">
      <path fill="var(--wood-dark)" d={`M${fx - 8} ${fy}H${2 * center - fx + 8}L${2 * center - nx + 13} ${ny}H${nx - 13}Z`} />
      {Array.from({ length: 8 }, (_, index) => {
        const back = (index / 8) ** 1.48
        const front = ((index + 1) / 8) ** 1.48
        const nose = front - (front - back) * 0.3
        const [noseX, noseY] = edge(nose)

        return (
          <g key={index} data-element="step">
            <path fill="var(--wood-light)" d={quad(back, nose)} />
            <path fill="var(--wood-mid)" d={quad(nose, front)} />
            <path className="wood-line" d={`M${noseX} ${noseY}H${2 * center - noseX}`} />
          </g>
        )
      })}
    </g>
  )
}
