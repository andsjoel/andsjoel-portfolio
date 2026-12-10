import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { projectLayer } from './projection'
import type { SceneNode } from './sceneGraph'
import type { SpatialLayer, Transform } from './spatial'

export function ProjectedLayer({ plane, progress, visible = true, children }: {
  plane: SpatialLayer
  progress: number
  visible?: boolean
  children: ReactNode
}) {
  return <g data-layer={plane.id} data-culled={visible ? undefined : ''} transform={projectLayer(plane, progress)}>{children}</g>
}

function localMatrix({ position: [x, y], scale }: Transform) {
  return `matrix(${scale} 0 0 ${scale} ${x} ${y})`
}

function HtmlAnchor({ content, interactive }: { content: ReactNode; interactive?: boolean }) {
  const anchor = useRef<SVGGElement>(null)
  const overlay = useRef<HTMLDivElement>(null)
  const [host, setHost] = useState<HTMLElement | null>(null)

  useEffect(() => {
    setHost(anchor.current?.ownerSVGElement?.parentElement ?? null)
  }, [])

  useEffect(() => {
    const node = anchor.current
    const element = overlay.current
    const svg = node?.ownerSVGElement
    if (!node || !element || !svg) return

    let frame = 0
    let previous = ''
    function update() {
      if (!node || !element || !svg) return
      const matrix = node.getScreenCTM()
      const bounds = svg.getBoundingClientRect()
      const visible = matrix && !node.closest('[data-culled]') && getComputedStyle(node).visibility === 'visible'
        && matrix.e >= bounds.left && matrix.e <= bounds.right && matrix.f >= bounds.top && matrix.f <= bounds.bottom
      element.hidden = !visible
      if (visible) {
        const transform = `translate(${matrix.e.toFixed(2)}px, ${matrix.f.toFixed(2)}px)`
        if (previous !== transform) element.style.transform = previous = transform
      }
      frame = requestAnimationFrame(update)
    }

    function visibilityChanged() {
      cancelAnimationFrame(frame)
      if (!document.hidden) update()
    }

    visibilityChanged()
    document.addEventListener('visibilitychange', visibilityChanged)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange', visibilityChanged)
    }
  }, [host])

  return (
    <>
      <g ref={anchor} />
      {host && createPortal(
        <div ref={overlay} hidden data-engine-html-anchor="" style={{
          position: 'fixed', left: 0, top: 0, zIndex: 1, pointerEvents: interactive ? 'auto' : 'none',
        }}>{content}</div>,
        host,
      )}
    </>
  )
}

export function RenderSceneNode({ node, progress = 0 }: { node: SceneNode; progress?: number }) {
  if (node.kind === 'layer') {
    return (
      <ProjectedLayer plane={node.plane} visible={node.visible} progress={progress}>
        {node.children.map((child) => <RenderSceneNode key={child.id} node={child} progress={progress} />)}
      </ProjectedLayer>
    )
  }

  return (
    <g data-scene-node={node.id} data-culled={node.visible === false ? '' : undefined} transform={localMatrix(node.transform)}>
      {node.kind === 'group'
        ? node.children.map((child) => <RenderSceneNode key={child.id} node={child} progress={progress} />)
        : renderLeaf(node.renderable)}
    </g>
  )
}

function renderLeaf(renderable: Extract<SceneNode, { kind: 'renderable' }>['renderable']) {
  switch (renderable.kind) {
    case 'svg': return renderable.content
    case 'image': return <image href={renderable.src} width={renderable.width} height={renderable.height} preserveAspectRatio="xMidYMid meet" />
    case 'html': return <HtmlAnchor content={renderable.content} interactive={renderable.interactive} />
  }
}
