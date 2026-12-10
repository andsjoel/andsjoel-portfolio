export function createCameraTimeline() {
  let frame = 0
  let inactiveTime = 0
  let hiddenAt = document.hidden ? performance.now() : undefined

  function visibilityChanged() {
    const now = performance.now()
    if (document.hidden) hiddenAt = now
    else if (hiddenAt !== undefined) {
      inactiveTime += now - hiddenAt
      hiddenAt = undefined
    }
  }

  function cancel() {
    cancelAnimationFrame(frame)
    frame = 0
  }

  document.addEventListener('visibilitychange', visibilityChanged)

  return {
    get moving() { return frame !== 0 },
    start(from: number, to: number, duration: number, update: (value: number) => void, complete: () => void) {
      const start = (hiddenAt ?? performance.now()) - inactiveTime
      function draw(now: number) {
        const elapsed = Math.max(0, (hiddenAt ?? now) - inactiveTime - start)
        if (elapsed >= duration) {
          frame = 0
          complete()
          return
        }
        update(from + (to - from) * (elapsed / duration))
        frame = requestAnimationFrame(draw)
      }
      frame = requestAnimationFrame(draw)
    },
    cancel,
    dispose() {
      cancel()
      document.removeEventListener('visibilitychange', visibilityChanged)
    },
  }
}
