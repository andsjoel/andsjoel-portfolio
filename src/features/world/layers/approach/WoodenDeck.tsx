import { Fragment, useId } from 'react'
import { groundPlanks } from '../../groundPerspective'
import type { Point } from '../../world.config'
import { landing } from './landing'

const deckLeft = landing.deck.center - landing.deck.halfWidth
const deckRight = landing.deck.center + landing.deck.halfWidth
const lip = landing.deck.y
const deckEdge = `M-580 811L${deckLeft} ${lip}H${deckRight}L2500 823`
const deckShape = `${deckEdge}V1450H-580Z`

export function WoodenDeck({ focus }: { focus: Point }) {
  const clip = useId()
  const planks = groundPlanks(focus, 810, 1450)

  return (
    <g data-element="wooden-deck">
      <defs><clipPath id={clip}><path d={deckShape} /></clipPath></defs>
      <path d={deckShape} fill="var(--wood-light)" />
      <g clipPath={`url(#${clip})`}>
        {planks.map(({ slope, edge, band, accent }) => (
          <Fragment key={slope}>
            {accent && <path fill="var(--wood-glow)" fillOpacity=".38" d={band} />}
            <path className="wood-line" d={edge} />
          </Fragment>
        ))}
      </g>
      <path className="wood-line" d={deckEdge} />
    </g>
  )
}

type FencePost = { x: number; foot: number; top: number }

const leftPosts: FencePost[] = [
  { x: -400, foot: 822, top: 683 },
  { x: -25, foot: 850, top: 704 },
  { x: 274, foot: 873, top: 722 },
  { x: 540, foot: 893, top: 736 },
  { x: deckLeft - 9, foot: lip, top: 754 },
]
const rightPosts: FencePost[] = [
  { x: deckRight + 9, foot: lip, top: 754 },
  { x: 1386, foot: 898, top: 737 },
  { x: 1657, foot: 881, top: 719 },
  { x: 1963, foot: 861, top: 702 },
  { x: 2319, foot: 836, top: 675 },
]

function Fence({ side, posts }: { side: 'left' | 'right'; posts: FencePost[] }) {
  const rail = (height: number, thickness: number) => {
    const top = posts.map(({ x, top }) => `${x} ${top + height}`).join('L')
    const bottom = [...posts].reverse().map(({ x, top }) => `${x} ${top + height + thickness}`).join('L')
    return `M${top}L${bottom}Z`
  }

  return (
    <g data-element={`fence-${side}`}>
      <path fill="var(--wood-dark)" d={rail(84, 13)} />
      <path className="wood-outline" fill="var(--wood-mid)" d={rail(28, 19)} />
      {posts.map(({ x, foot, top }) => (
        <g key={x} data-element="fence-post">
          <path className="wood-outline" fill="var(--wood-mid)" d={`M${x - 10} ${top + 4}l20 -3V${foot + 4}l-20 -2Z`} />
          <path fill="var(--wood-dark)" d={`M${x + 10} ${top + 1}l7 5V${foot - 1}l-7 5Z`} />
          <path fill="var(--wood-glow)" d={`M${x - 10} ${top + 4}l20 -3 7 5-20 4Z`} />
        </g>
      ))}
      <path className="wood-outline" fill="var(--wood-light)" d={rail(23, 11)} />
    </g>
  )
}

export function LeftFence() {
  return <Fence side="left" posts={leftPosts} />
}

export function RightFence() {
  return <Fence side="right" posts={rightPosts} />
}
