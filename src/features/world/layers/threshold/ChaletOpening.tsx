import { useId } from 'react'
import { memo } from 'react'
import { doorway } from './threshold.config'
import type { Point } from '../../world.config'

const sideWindow = { left: 140, right: 453, top: 305, bottom: 689 }
const { left, right, top, transom, sill } = doorway
const windowOpening = `M${sideWindow.left} ${sideWindow.top}H${sideWindow.right}V${sideWindow.bottom}H${sideWindow.left}Z`

const doorInset = 0.935
const windowInset = 0.965

function recessTransform([x, y]: Point, scale: number) {
  return `matrix(${scale} 0 0 ${scale} ${x * (1 - scale)} ${y * (1 - scale)})`
}

function Recess({ left, right, top, bottom, focus, scale, door = false }: {
  left: number
  right: number
  top: number
  bottom: number
  focus: Point
  scale: number
  door?: boolean
}) {
  const [x, y] = focus
  const backX = (value: number) => x + (value - x) * scale
  const backY = (value: number) => y + (value - y) * scale
  const a = backX(left)
  const b = backX(right)
  const upper = backY(top)
  const lower = backY(bottom)

  return (
    <g data-element={door ? 'door-recess' : 'window-recess'}>
      <path fill="var(--chalet-reveal-shadow)" d={`M${left} ${top}H${right}L${b} ${upper}H${a}Z`} />
      <path fill="var(--chalet-reveal-light)" d={`M${left} ${top}L${a} ${upper}V${lower}L${left} ${bottom}Z`} />
      <path fill="var(--chalet-reveal-shadow)" d={`M${right} ${top}V${bottom}L${b} ${lower}V${upper}Z`} />
      <path data-element={door ? 'threshold-sill' : 'window-sill'} fill="var(--chalet-sill)"
        d={`M${left} ${bottom}L${a} ${lower}H${b}L${right} ${bottom}Z`} />
      <path className="chalet-outline" fill="none" opacity=".55" d={`M${left} ${bottom}L${a} ${lower}H${b}L${right} ${bottom}`} />
    </g>
  )
}

const Glass = memo(function Glass({ x, y, width, height, moving = false }: {
  x: number
  y: number
  width: number
  height: number
  moving?: boolean
}) {
  const clip = useId()

  return (
    <g data-element="glass">
      <defs><clipPath id={clip}><rect x={x} y={y} width={width} height={height} /></clipPath></defs>
      <rect x={x} y={y} width={width} height={height} fill="#fff" fillOpacity=".065" />
      <g clipPath={`url(#${clip})`}>
        <g className={moving ? 'glass-glint glass-glint-offset' : 'glass-glint'} fill="#fff">
          <path fillOpacity=".13" d={`M${x - width * .42} ${y + height}l${width * .9} ${-height}h${width * .15}l${-width * .9} ${height}Z`} />
          <path fillOpacity=".07" d={`M${x - width * .21} ${y + height}l${width * .9} ${-height}h${width * .065}l${-width * .9} ${height}Z`} />
        </g>
      </g>
    </g>
  )
})

export function BackWallStructure() {
  return (
    <g data-element="chalet-wall">
      <path
        fill="var(--chalet-wall)"
        fillRule="evenodd"
        d={`M-600-600H2520V${sill}H-600Z
           M${left} ${top}H${right}V${sill + 1}H${left}Z
           ${windowOpening}`}
      />
      <path fill="var(--chalet-timber)" d="M-600 109H2520V146H-600Z" />
      <path fill="var(--wood-glow)" d="M-600 109H2520V117H-600Z" />
      <path fill="var(--chalet-timber)" d={`M-600 ${sill - 25}H${left - 19}V${sill}H-600ZM${right + 19} ${sill - 25}H2520V${sill}H${right + 19}Z`} />
      <path className="chalet-outline" fill="none" d="M-600 146H2520" />
    </g>
  )
}

export function DoorFrame() {
  return (
    <g data-element="door-frame">
      <path fill="var(--chalet-timber)" d={`M${left - 19} ${top - 21}H${right + 19}V${sill}H${right}V${top}H${left}V${sill}H${left - 19}Z`} />
      <path fill="var(--wood-glow)" d={`M${left - 19} ${top - 21}H${right + 19}V${top - 17}H${left - 19}Z`} />
      <path className="chalet-outline" fill="none" d={`M${left - 19} ${sill}V${top - 21}H${right + 19}V${sill}`} />
    </g>
  )
}

const SlidingLeaf = memo(function SlidingLeaf({ x, moving = false }: { x: number; moving?: boolean }) {
  const width = (right - left) / 2
  const y = transom + (moving ? 5 : 2)
  const bottom = sill - (moving ? 9 : 13)
  const edge = x + width
  return (
    <g data-element={moving ? 'sliding-leaf-open' : 'sliding-leaf-fixed'}>
      <Glass x={x + 10} y={y + 10} width={width - 20} height={bottom - y - 20} moving={moving} />
      <path className="chalet-outline" fill={moving ? 'var(--chalet-timber)' : 'var(--chalet-timber-deep)'} fillRule="evenodd"
        d={`M${x} ${y}H${edge}V${bottom}H${x}ZM${x + 10} ${y + 10}H${edge - 10}V${bottom - 10}H${x + 10}Z`} />
      {moving && <rect className="chalet-outline" x={edge - 19} y="518" width="8" height="53" rx="3" fill="var(--chalet-timber-deep)" />}
    </g>
  )
})

export function SlidingGlassDoor({ focus }: { focus: Point }) {
  return (
    <g data-element="sliding-glass-door">
      <Recess {...doorway} bottom={sill} focus={focus} scale={doorInset} door />
      <g transform={recessTransform(focus, doorInset)}>
        <Glass x={left} y={top} width={right - left} height={transom - top} />
        <path className="chalet-outline" fill="var(--chalet-timber)" d={`M${left} ${transom - 10}H${right}v14H${left}Z`} />
        <path fill="none" stroke="var(--chalet-timber-deep)" strokeWidth="2" d={`M${left} ${transom + 1}H${right}`} />
        <SlidingLeaf x={left + 3} />
        <SlidingLeaf x={left + 25} moving />
        <path fill="var(--chalet-timber-deep)" d={`M${left} ${sill - 12}H${right}V${sill}H${left}Z`} />
        <path fill="none" stroke="var(--wood-glow)" strokeWidth="1.5" d={`M${left + 2} ${sill - 8}H${right - 2}m0 4H${left + 2}`} />
      </g>
    </g>
  )
}

export function WindowPanel({ focus }: { focus: Point }) {
  const { left, right, top, bottom } = sideWindow
  const clip = useId()

  return (
    <g data-element="window-panel-left">
      <defs><clipPath id={clip}><path d={windowOpening} /></clipPath></defs>
      <g clipPath={`url(#${clip})`}>
        <Recess {...sideWindow} focus={focus} scale={windowInset} />
        <g transform={recessTransform(focus, windowInset)}>
          <Glass x={left} y={top} width={right - left} height={bottom - top} />
          <path fill="var(--chalet-timber)" d={`M${(left + right) / 2 - 3} ${top}h6V${bottom}h-6ZM${left} 454H${right}v6H${left}Z`} />
        </g>
      </g>
      <path className="chalet-outline" fill="var(--chalet-timber)" fillRule="evenodd"
        d={`M${left - 14} ${top - 14}H${right + 14}V${bottom + 14}H${left - 14}Z${windowOpening}`} />
      <path fill="var(--wood-glow)" d={`M${left - 21} ${bottom + 8}H${right + 21}v8H${left - 21}Z`} />
    </g>
  )
}
