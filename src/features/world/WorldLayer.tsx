import type { CSSProperties, ReactNode } from 'react'
import { ProjectedLayer } from '../../engine/RenderSceneNode'
import type { SpatialLayer } from './world.config'

export function WorldLayer({ config, progress, parentScale = 1, children }: {
  config: SpatialLayer
  progress: number
  parentScale?: number
  children: ReactNode
}) {
  // Keep parallax in world units so objects on different planes can share a seam.
  const depth = config.parallax / (parentScale * (config.baseScale + config.depth * progress))

  return (
    <ProjectedLayer plane={config} progress={progress}>
      <g className="landscape-layer" style={{ '--depth': depth } as CSSProperties}>
        {children}
      </g>
    </ProjectedLayer>
  )
}
