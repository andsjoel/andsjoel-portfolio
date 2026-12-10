import { memo, useEffect } from 'react'
import { DestinationLayer } from '../landscape/DestinationLayer'
import { useLandscapeMotion } from '../landscape/useLandscapeMotion'
import { cameraStages } from '../experience/cameraStages'
import { projectPoint } from '../../engine/projection'
import { useSceneNavigation } from '../experience/useSceneNavigation'
import { ApproachLayer } from './layers/approach/ApproachLayer'
import { LibraryLayer } from './layers/library/LibraryLayer'
import { ThresholdLayer } from './layers/threshold/ThresholdLayer'
import { chaletFromLibrary, destination, exteriorFromInterior, worldScene } from './world.config'
import { SceneNavigation } from '../experience/SceneNavigation'
import { WorldLayer } from './WorldLayer'
import { ProjectedLayer } from '../../engine/RenderSceneNode'
import { useAnimationVisibility } from '../../engine/useAnimationVisibility'
import type { Point } from './world.config'
import './world.css'

const Destination = memo(DestinationLayer)
const hybridDemo = new URLSearchParams(window.location.search).get('hybrid') === '1'
const sameFocus = (a: Point, b: Point) => a[0] === b[0] && a[1] === b[1]
const Approach = memo(ApproachLayer, (a, b) =>
  a.progress === b.progress && (b.progress === 1 || (a.parentScale === b.parentScale && sameFocus(a.focus, b.focus))),
)
const Threshold = memo(ThresholdLayer, (a, b) =>
  a.progress === b.progress && (b.progress === 1 || sameFocus(a.focus, b.focus)),
)
const Library = memo(LibraryLayer, (a, b) =>
  a.progress === b.progress && (b.progress === 1 || sameFocus(a.focus, b.focus)),
)

export function WorldScene() {
  const scene = useLandscapeMotion()
  const { progress, activeStop, navigate } = useSceneNavigation(scene)
  const { leavingLibrary, leavingInterior, approachingBeach } = cameraStages(progress)
  // At each completed stage the passed geometry is entirely outside the viewBox.
  const passedLayers = Number(leavingLibrary === 1) + Number(leavingInterior === 1) + Number(approachingBeach === 1)
  useAnimationVisibility(scene, passedLayers)

  useEffect(() => {
    if (!import.meta.env.DEV || !scene.current) return
    let dispose: (() => void) | undefined
    let cancelled = false
    const svg = scene.current
    void import('./diagnostics').then(({ mountWorldDiagnostics }) => {
      if (!cancelled) dispose = mountWorldDiagnostics(svg)
    })
    return () => {
      cancelled = true
      dispose?.()
    }
  }, [scene])

  const exteriorFocus = projectPoint(worldScene.camera.vanishingPoint, destination, approachingBeach)
  const chaletFocus = projectPoint(exteriorFocus, exteriorFromInterior, leavingInterior)
  const libraryFocus = projectPoint(chaletFocus, chaletFromLibrary, leavingLibrary)
  const exteriorScale = exteriorFromInterior.baseScale + exteriorFromInterior.depth * leavingInterior

  return (
    <>
      <svg
        ref={scene}
        className="landscape world"
        viewBox={worldScene.viewBox.join(' ')}
        preserveAspectRatio="xMidYMid slice"
        role="img"
        data-camera-progress={import.meta.env.DEV ? progress : undefined}
        aria-label="Sala de leitura com uma porta de cantos arredondados para o chalé, o terraço e a praia."
        aria-description="Cada gesto vertical avança ou recua uma cena entre a biblioteca, o chalé, o terraço e a praia. Use também as setas, Page Up ou Page Down."
      >
        <ProjectedLayer plane={chaletFromLibrary} progress={leavingLibrary}>
          <ProjectedLayer plane={exteriorFromInterior} progress={leavingInterior}>
            <WorldLayer config={destination} progress={approachingBeach}><Destination /></WorldLayer>
            <Approach progress={approachingBeach} focus={exteriorFocus} parentScale={exteriorScale} />
          </ProjectedLayer>
          <Threshold progress={leavingInterior} focus={chaletFocus} />
        </ProjectedLayer>
        <Library progress={leavingLibrary} focus={libraryFocus} hybridDemo={hybridDemo} />
      </svg>
      <SceneNavigation activeStop={activeStop} navigate={navigate} />
    </>
  )
}
