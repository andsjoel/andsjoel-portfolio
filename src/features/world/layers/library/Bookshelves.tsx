import { Fragment } from 'react'
const spineColors = [
  'var(--book-sage)', 'var(--book-ink)', 'var(--book-ochre)',
  'var(--book-clay)', 'var(--book-lilac)', 'var(--book-paper)',
]

type Niche = {
  x: number
  top: number
  width: number
  base: number
  books?: number
  stack?: number
  extraBooks?: number
}

const leftNiches: Niche[] = [
  { x: 16, top: 134, width: 214, base: 310, books: 7 },
  { x: 242, top: 134, width: 148, base: 263, stack: 37 },
  { x: 16, top: 322, width: 214, base: 483, books: 4, stack: 123 },
  { x: 242, top: 275, width: 148, base: 483, books: 5 },
  { x: 16, top: 495, width: 133, base: 650, books: 3 },
  { x: 161, top: 495, width: 229, base: 650, books: 6 },
  { x: 16, top: 662, width: 374, base: 786, stack: 23, extraBooks: 5 },
]

const rightNiches: Niche[] = [
  { x: 16, top: 170, width: 374, base: 315, books: 6, extraBooks: 4 },
  { x: 16, top: 327, width: 155, base: 478, books: 5 },
  { x: 183, top: 327, width: 207, base: 516, books: 4, stack: 120 },
  { x: 16, top: 490, width: 155, base: 654, stack: 39 },
  { x: 183, top: 528, width: 207, base: 654, books: 7 },
  { x: 16, top: 666, width: 220, base: 786, books: 5 },
  { x: 248, top: 666, width: 142, base: 786 },
]
function Books({ x, y, count, seed, heightLimit }: { x: number; y: number; count: number; seed: number; heightLimit: number }) {
  const books = Array.from({ length: count }, (_, index) => ({
    width: [15, 20, 22, 17, 26][(index + seed) % 5],
    height: Math.min(heightLimit, 57 + ((index * 19 + seed * 13) % 70)),
    color: spineColors[(index + seed * 2) % spineColors.length],
  }))
  let offset = x

  return (
    <g data-element="shelf-books">
      {books.map(({ width, height, color }, index) => {
        const left = offset
        offset += width + 3
        return (
          <Fragment key={left}>
            <rect className="library-book-edge" x={left} y={y - height} width={width} height={height} rx="1.5" fill={color} />
            {index % 3 !== 1 && <path d={`M${left + 4} ${y - height + 14}h${width - 8}`} stroke="var(--book-paper)" strokeWidth="2" opacity=".57" />}
          </Fragment>
        )
      })}
    </g>
  )
}

function ShelfStack({ x, y }: { x: number; y: number }) {
  return (
    <g data-element="shelf-stack" transform={`translate(${x} ${y})`}>
      <path className="library-line" fill="var(--book-ink)" d="M0-15H74V0H0Z" />
      <path className="library-line" fill="var(--book-paper)" d="M8-30H76V-15H8Z" />
      <path className="library-line" fill="var(--book-clay)" d="M3-41H61V-30H3Z" />
    </g>
  )
}

function Bookshelf({ right = false }: { right?: boolean }) {
  const x = right ? 1454 : 60
  const top = right ? 149 : 113
  const niches = right ? rightNiches : leftNiches

  return (
    <g data-element={right ? 'bookshelf-right' : 'bookshelf-left'} transform={`translate(${x} 0)`}>
      <rect x="0" y={top} width="406" height={900 - top} fill="var(--shelf-wood)" className="library-line" />
      <path fill="var(--shelf-edge)" d={`M0 ${top}H406v9H0Z`} />
      {niches.map(({ x, top, width, base, books, stack, extraBooks }, index) => {
        const seed = index * 3 + (right ? 5 : 0)
        const heightLimit = base - top - 19

        return (
          <g data-element="shelf-niche" key={`${x}-${top}`}>
            <rect x={x} y={top} width={width} height={base - top} fill="var(--shelf-back)" />
            <path fill="var(--shelf-shadow)" d={`M${x} ${top}H${x + width}v10H${x + 8}V${base}H${x}Z`} />
            {books && <Books x={x + 13} y={base} count={books} seed={seed} heightLimit={heightLimit} />}
            {extraBooks && <Books x={x + 207} y={base} count={extraBooks} seed={seed + 1} heightLimit={heightLimit} />}
            {stack !== undefined && <ShelfStack x={x + stack} y={base} />}
            <path fill="var(--shelf-edge)" d={`M${x} ${base}H${x + width}v5H${x}Z`} />
          </g>
        )
      })}
      <path className="library-line" fill="var(--shelf-cabinet)" d="M16 808H390V877H16Z" />
      <path className="library-line" fill="none" d={right ? 'M16 842H390' : 'M237 808V877'} />
      <path stroke="var(--library-ink)" strokeWidth="2.5" strokeLinecap="round" d={right ? 'M191 825h24m-24 31h24' : 'M210 829h12m28 0h12'} />
      <path fill="var(--shelf-shadow)" d="M0 887H406V900H0Z" />
    </g>
  )
}

export function BookshelfLeft() {
  return <Bookshelf />
}

export function BookshelfRight() {
  return <Bookshelf right />
}
