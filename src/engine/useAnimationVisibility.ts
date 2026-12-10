import { useLayoutEffect, useRef } from 'react'
import type { RefObject } from 'react'

export function useAnimationVisibility(scene: RefObject<SVGSVGElement | null>, visibility: number) {
  const refresh = useRef<(() => void) | null>(null)

  useLayoutEffect(() => {
    const svg = scene.current
    if (!svg) return

    const paused = new Map<Animation, { time: number; at: number }>()
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let inactiveTime = 0
    let hiddenAt = document.hidden ? performance.now() : undefined

    const sync = () => {
      const now = performance.now()
      const activeTime = (hiddenAt ?? now) - inactiveTime
      const animations = new Set(svg.getAnimations({ subtree: true }))

      for (const animation of paused.keys()) {
        if (!animations.has(animation)) paused.delete(animation)
      }

      for (const animation of animations) {
        const target = animation.effect instanceof KeyframeEffect ? animation.effect.target : null
        const save = paused.get(animation)
        if (document.hidden || target?.closest('[data-culled]')) {
          if (!save) {
            const time = typeof animation.currentTime === 'number' ? animation.currentTime : 0
            paused.set(animation, { time, at: activeTime })
            animation.pause()
          }
        } else if (save) {
          // Catch up offscreen motion while excluding time spent in an inactive tab.
          animation.currentTime = save.time + (activeTime - save.at) * animation.playbackRate
          animation.play()
          paused.delete(animation)
        }
      }
    }

    function visibilityChanged() {
      const now = performance.now()
      if (document.hidden) hiddenAt = now
      else if (hiddenAt !== undefined) {
        inactiveTime += now - hiddenAt
        hiddenAt = undefined
      }
      sync()
    }

    refresh.current = sync
    document.addEventListener('visibilitychange', visibilityChanged)
    reduced.addEventListener('change', sync)
    return () => {
      refresh.current = null
      document.removeEventListener('visibilitychange', visibilityChanged)
      reduced.removeEventListener('change', sync)
      for (const animation of paused.keys()) animation.play()
    }
  }, [scene])

  useLayoutEffect(() => {
    refresh.current?.()
  }, [visibility])
}
