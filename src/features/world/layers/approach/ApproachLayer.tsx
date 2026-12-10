import { memo } from 'react'
import { unprojectPoint } from '../../../../engine/projection'
import { WorldLayer } from '../../WorldLayer'
import { approachPlanes } from '../../world.config'
import type { Point } from '../../world.config'
import { ApproachTerrain, BeachTrail, MiddleGroundVegetation } from './ApproachTerrain'
import { LeftForegroundTree, RightForegroundTree } from './ForegroundTrees'
import { Staircase } from './Staircase'
import { LeftFence, RightFence, WoodenDeck } from './WoodenDeck'

const Deck = memo(function Deck({ x, y }: { x: number; y: number }) {
  return <><WoodenDeck focus={[x, y]} /><LeftFence /><RightFence /></>
})
const LeftTree = memo(LeftForegroundTree)
const RightTree = memo(RightForegroundTree)
const Terrain = memo(ApproachTerrain)
const Trail = memo(BeachTrail)
const Vegetation = memo(MiddleGroundVegetation)
const Stairs = memo(Staircase)

export function ApproachLayer({ progress, focus, parentScale }: { progress: number; focus: Point; parentScale: number }) {
  const { ground, stairs, terrace, leftTree, rightTree } = approachPlanes
  const [x, y] = unprojectPoint(focus, terrace, progress)

  return (
    <g data-layer="approach" data-culled={progress === 1 ? '' : undefined}>
      <WorldLayer config={ground} progress={progress} parentScale={parentScale}>
        <Terrain />
        <Trail progress={progress} />
        <Vegetation />
      </WorldLayer>
      <WorldLayer config={stairs} progress={progress} parentScale={parentScale}><Stairs progress={progress} /></WorldLayer>
      <WorldLayer config={terrace} progress={progress} parentScale={parentScale}><Deck x={x} y={y} /></WorldLayer>
      <WorldLayer config={leftTree} progress={progress ** 1.35}><LeftTree /></WorldLayer>
      <WorldLayer config={rightTree} progress={progress ** 1.35}><RightTree /></WorldLayer>
    </g>
  )
}
