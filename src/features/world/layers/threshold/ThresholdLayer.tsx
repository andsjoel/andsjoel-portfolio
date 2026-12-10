import { memo, useSyncExternalStore } from 'react'
import { unprojectPoint } from '../../../../engine/projection'
import { WorldLayer } from '../../WorldLayer'
import { thresholdPlanes } from '../../world.config'
import type { Point } from '../../world.config'
import { BackWallStructure, DoorFrame, SlidingGlassDoor, WindowPanel } from './ChaletOpening'
import { InteriorFloor } from './InteriorFloor'
import { IndoorPlant } from './InteriorFurnishings'
import { compactFrame } from './threshold.config'
import './threshold.css'

const compactViewport = matchMedia('(max-aspect-ratio: 3/4)')

function subscribe(callback: () => void) {
  compactViewport.addEventListener('change', callback)
  return () => compactViewport.removeEventListener('change', callback)
}

const isCompact = () => compactViewport.matches
const Wall = memo(BackWallStructure)
const Frame = memo(DoorFrame)

const Furnishings = memo(function Furnishings({ frame }: { frame?: string }) {
  return <g transform={frame}><IndoorPlant /></g>
})

export function ThresholdLayer({ progress, focus }: { progress: number; focus: Point }) {
  const { opening, floor, furnishings } = thresholdPlanes
  const openingProgress = progress ** 1.6
  const compact = useSyncExternalStore(subscribe, isCompact)
  const [x, y] = unprojectPoint(focus, opening, openingProgress)
  const frame = compact ? `matrix(${compactFrame.scale} 0 0 1 ${compactFrame.offset} 0)` : undefined
  const openingFocus: Point = [compact ? (x - compactFrame.offset) / compactFrame.scale : x, y]

  return (
    <g data-layer="threshold" data-culled={progress === 1 ? '' : undefined}>
      <WorldLayer config={opening} progress={openingProgress}>
        <g transform={frame}>
          <Wall />
          <SlidingGlassDoor focus={openingFocus} />
          <Frame />
          <WindowPanel focus={openingFocus} />
        </g>
      </WorldLayer>
      <WorldLayer config={floor} progress={progress}>
        <InteriorFloor progress={progress} openingProgress={openingProgress} focus={focus} />
      </WorldLayer>
      <WorldLayer config={furnishings} progress={progress}><Furnishings frame={frame} /></WorldLayer>
    </g>
  )
}
