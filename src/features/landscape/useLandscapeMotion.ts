import { useEffect, useRef } from 'react'
import { landscape } from './landscape.config'

export function useLandscapeMotion() {
  const scene = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = scene.current
    if (!svg) return

    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let x = 0
    let y = 0
    let targetX = 0
    let targetY = 0

    const draw = () => {
      x += (targetX - x) * 0.09
      y += (targetY - y) * 0.09
      const moving = Math.abs(targetX - x) + Math.abs(targetY - y) > 0.025
      if (!moving) {
        x = targetX
        y = targetY
      }
      svg.style.setProperty('--pointer-x', `${x}px`)
      svg.style.setProperty('--pointer-y', `${y}px`)
      frame = moving ? requestAnimationFrame(draw) : 0
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw)
    }

    const move = (event: PointerEvent) => {
      if (preference.matches || event.pointerType !== 'mouse') return
      const bounds = svg.getBoundingClientRect()
      targetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * landscape.parallax
      targetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * landscape.parallax
      schedule()
    }

    function leave() {
      targetX = 0
      targetY = 0
      if (!preference.matches) schedule()
    }

    const reset = () => {
      cancelAnimationFrame(frame)
      frame = x = y = targetX = targetY = 0
      svg.style.removeProperty('--pointer-x')
      svg.style.removeProperty('--pointer-y')
    }

    svg.addEventListener('pointermove', move)
    svg.addEventListener('pointerleave', leave)
    preference.addEventListener('change', reset)
    return () => {
      svg.removeEventListener('pointermove', move)
      svg.removeEventListener('pointerleave', leave)
      preference.removeEventListener('change', reset)
      reset()
    }
  }, [])

  return scene
}
