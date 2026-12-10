import { memo } from 'react'
import { unprojectPoint } from '../../../../engine/projection'
import { WorldLayer } from '../../WorldLayer'
import { libraryPlanes } from '../../world.config'
import type { Point } from '../../world.config'
import { BookshelfLeft, BookshelfRight } from './Bookshelves'
import { LibraryDoorway, LibraryBackWall, LibraryFloor } from './LibraryArchitecture'
import { Armchair, BookStacks, SideTable } from './LibraryFurnishings'
import { RenderSceneNode } from '../../../../engine/RenderSceneNode'
import { hybridBookDemo } from './hybridBookDemo'
import './library.css'

const Wall = memo(LibraryBackWall)
const Shelves = memo(function Shelves() {
  return <g className="library-architecture"><BookshelfLeft /><BookshelfRight /></g>
})
const Furnishings = memo(function Furnishings({ hybridDemo }: { hybridDemo: boolean }) {
  return (
    <>
      <g className="library-seating"><Armchair /><SideTable /></g>
      {hybridDemo ? <g className="library-floor-books"><RenderSceneNode node={hybridBookDemo} /></g> : <BookStacks />}
    </>
  )
})

export function LibraryLayer({ progress, focus, hybridDemo }: { progress: number; focus: Point; hybridDemo: boolean }) {
  const { opening, shelves, floor, furnishings } = libraryPlanes
  const localFocus = unprojectPoint(focus, opening, progress)

  return (
    <g data-layer="library" data-culled={progress === 1 ? '' : undefined}>
      <WorldLayer config={opening} progress={progress}>
        <g className="library-architecture"><Wall /><LibraryDoorway focus={localFocus} /></g>
      </WorldLayer>
      <WorldLayer config={shelves} progress={progress}><Shelves /></WorldLayer>
      <WorldLayer config={floor} progress={progress}><LibraryFloor focus={focus} progress={progress} /></WorldLayer>
      <WorldLayer config={furnishings} progress={progress}><Furnishings hybridDemo={hybridDemo} /></WorldLayer>
    </g>
  )
}
