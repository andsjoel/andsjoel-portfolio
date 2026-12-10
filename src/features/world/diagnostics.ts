import { cameraStageCount } from '../experience/cameraStages'

const scenes = ['Biblioteca', 'Chalé', 'Terraço', 'Praia']
const mainLayers = '[data-layer=library], [data-layer=threshold], [data-layer=approach], [data-layer=destination]'
const sampleInterval = 750

export function mountWorldDiagnostics(svg: SVGSVGElement) {
  const panel = document.createElement('aside')
  panel.dataset.worldDiagnostics = ''
  panel.setAttribute('aria-label', 'Diagnóstico de desempenho')
  panel.style.cssText = 'position:fixed;top:12px;right:12px;z-index:20;pointer-events:none;background:#191919;color:#f2ede1;padding:10px 13px;border-radius:5px;white-space:pre;font:12px/1.5 ui-monospace,monospace'
  document.body.append(panel)

  let frame = 0
  let last = 0
  let updated = 0
  const samples: number[] = []

  function draw(now: number) {
    if (last) samples.push(now - last)
    last = now

    if (now - updated >= sampleInterval && samples.length) {
      const mean = samples.reduce((total, value) => total + value, 0) / samples.length
      samples.sort((a, b) => a - b)
      const p95 = samples[Math.ceil(samples.length * .95) - 1]
      const progress = Number(svg.dataset.cameraProgress ?? 0)
      const scene = scenes[Math.round(progress * cameraStageCount)]
      const visible = svg.querySelectorAll(mainLayers).length - svg.querySelectorAll('[data-culled]').length
      const active = svg.getAnimations({ subtree: true }).filter((animation) => animation.playState === 'running').length
      const nodes = svg.querySelectorAll('*').length + 1
      const mounted = document.querySelectorAll('*').length

      panel.textContent = [
        'Diagnóstico · Alt+P',
        `FPS estimado       ${(1000 / mean).toFixed(1)}`,
        `Frame médio / p95  ${mean.toFixed(1)} / ${p95.toFixed(1)} ms`,
        `Cena               ${scene}`,
        `Câmera             ${(progress * 100).toFixed(1)}%`,
        `Camadas visíveis   ${visible}`,
        `Nós SVG            ${nodes}`,
        `Animações ativas   ${active}`,
        `Elementos DOM      ${mounted}`,
      ].join('\n')
      samples.length = 0
      updated = now
    }

    frame = requestAnimationFrame(draw)
  }

  function sync() {
    cancelAnimationFrame(frame)
    samples.length = 0
    last = 0
    updated = performance.now()
    if (!document.hidden && !panel.hidden) frame = requestAnimationFrame(draw)
  }

  function key(event: KeyboardEvent) {
    if (!event.altKey || event.ctrlKey || event.metaKey || event.repeat || event.key.toLowerCase() !== 'p') return
    event.preventDefault()
    panel.hidden = !panel.hidden
    sync()
  }

  document.addEventListener('visibilitychange', sync)
  window.addEventListener('keydown', key)
  sync()

  return () => {
    cancelAnimationFrame(frame)
    document.removeEventListener('visibilitychange', sync)
    window.removeEventListener('keydown', key)
    panel.remove()
  }
}
