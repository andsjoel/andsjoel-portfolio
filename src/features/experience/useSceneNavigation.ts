import { useCallback, useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { createCameraTimeline } from '../../engine/cameraTimeline'
import { adjacentCameraStop, cameraStageCount } from './cameraStages'

const transitionDuration = 580
const wheelSilence = 180
const wheelThreshold = 10
const swipeThreshold = 44

export function useSceneNavigation(scene: RefObject<SVGSVGElement | null>) {
  const [progress, setProgress] = useState(0)

  const [activeStop, setActiveStop] = useState(0)
  const selectStop = useRef<((stop: number) => void) | null>(null)
  const navigate = useCallback((stop: number) => selectStop.current?.(stop), [])

  useEffect(() => {
    const svg = scene.current
    const surface = svg?.parentElement
    if (!svg || !surface) return

    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let position = 0
    let target = 0
    const timeline = createCameraTimeline()
    let queuedStop: number | undefined
    let queuedWheelStep: 1 | -1 | undefined
    let lastWheelTime = -Infinity
    let wheelDistance = 0
    let wheelConsumed = false
    let touch: { id: number; x: number; y: number } | undefined

    function settle() {
      timeline.cancel()
      position = target
      setProgress(target)
      setActiveStop(target)

      const nextStep = queuedWheelStep
      queuedWheelStep = undefined
      const nextStop = queuedStop
      queuedStop = undefined
      if (nextStop !== undefined) goTo(nextStop)
      else if (nextStep !== undefined) step(nextStep)
    }

    function goTo(stop: number) {
      if (timeline.moving || stop === position) return

      target = stop
      if (reduced.matches) {
        settle()
        return
      }

      const duration = transitionDuration * Math.abs(stop - position) * cameraStageCount
      timeline.start(position, stop, duration, (value) => {
        position = value
        setProgress(value)
      }, settle)
    }

    function step(direction: 1 | -1) {
      goTo(adjacentCameraStop(position, direction))
    }

    function wheel(event: WheelEvent) {
      if (event.ctrlKey || event.metaKey || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
      event.preventDefault()

      const now = performance.now()
      if (now - lastWheelTime >= wheelSilence) {
        wheelConsumed = false
        wheelDistance = 0
      }
      lastWheelTime = now

      // Inertia from a gesture stays consumed even after the camera arrives.
      if (wheelConsumed) return

      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1
      wheelDistance += event.deltaY * unit
      if (Math.abs(wheelDistance) < wheelThreshold) return

      wheelConsumed = true
      const direction = wheelDistance > 0 ? 1 : -1
      // Buffer one distinct gesture until the current scene is reached.
      if (timeline.moving) queuedWheelStep = direction
      else step(direction)
    }

    function key(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey || event.defaultPrevented) return
      if (!['Home', 'End', 'ArrowDown', 'ArrowUp', 'PageDown', 'PageUp'].includes(event.key)) return

      event.preventDefault()
      if (event.repeat || timeline.moving) return

      switch (event.key) {
        case 'Home': goTo(0); break
        case 'End': goTo(1); break
        case 'ArrowDown':
        case 'PageDown': step(1); break
        case 'ArrowUp':
        case 'PageUp': step(-1); break
      }
    }

    function touchStart(event: PointerEvent) {
      if (timeline.moving || event.pointerType !== 'touch' || !event.isPrimary) return
      touch = { id: event.pointerId, x: event.clientX, y: event.clientY }
      svg?.setPointerCapture(event.pointerId)
    }

    function touchEnd(event: PointerEvent) {
      if (touch?.id !== event.pointerId) return
      const dx = touch.x - event.clientX
      const dy = touch.y - event.clientY
      touch = undefined
      if (Math.abs(dy) >= swipeThreshold && Math.abs(dy) > Math.abs(dx)) step(dy > 0 ? 1 : -1)
    }

    function touchCancel(event: PointerEvent) {
      if (touch?.id === event.pointerId) touch = undefined
    }

    function motionPreferenceChanged() {
      if (reduced.matches && timeline.moving) settle()
    }

    selectStop.current = (stop) => {
      if (timeline.moving) queuedStop = stop
      else goTo(stop)
    }

    surface.addEventListener('wheel', wheel, { passive: false })
    svg.addEventListener('pointerdown', touchStart)
    svg.addEventListener('pointerup', touchEnd)
    svg.addEventListener('lostpointercapture', touchCancel)
    window.addEventListener('keydown', key)
    reduced.addEventListener('change', motionPreferenceChanged)

    return () => {
      timeline.dispose()
      selectStop.current = null
      surface.removeEventListener('wheel', wheel)
      svg.removeEventListener('pointerdown', touchStart)
      svg.removeEventListener('pointerup', touchEnd)
      svg.removeEventListener('lostpointercapture', touchCancel)
      window.removeEventListener('keydown', key)
      reduced.removeEventListener('change', motionPreferenceChanged)
    }
  }, [scene])

  return { progress, activeStop, navigate }
}
