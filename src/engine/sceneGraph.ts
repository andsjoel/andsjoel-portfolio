import type { ReactNode } from 'react'
import type { SpatialLayer, Transform } from './spatial'

export type SvgRenderable = { kind: 'svg'; content: ReactNode }
export type ImageRenderable = { kind: 'image'; src: string; width: number; height: number }
export type HtmlRenderable = { kind: 'html'; content: ReactNode; interactive?: boolean }
export type Renderable = SvgRenderable | ImageRenderable | HtmlRenderable

type NodeIdentity = { id: string; visible?: boolean }

export type GroupNode = NodeIdentity & {
  kind: 'group'
  transform: Transform
  children: readonly SceneNode[]
}

export type LayerNode = NodeIdentity & {
  kind: 'layer'
  plane: SpatialLayer
  children: readonly SceneNode[]
}

export type RenderableNode = NodeIdentity & {
  kind: 'renderable'
  transform: Transform
  renderable: Renderable
}

export type SceneNode = GroupNode | LayerNode | RenderableNode
