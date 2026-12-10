import type { CSSProperties, ReactNode } from 'react'
import { landscape } from './landscape.config'
import { Sky, Sun, Clouds, Birds } from './elements/Atmosphere'
import { Ocean, OceanReflections } from './elements/Water'
import { DistantMountains, Coastline, NearMountains, Foreground } from './elements/Terrain'
import './landscape.css'

type LayerName = keyof typeof landscape.depth | 'sky' | 'ocean'

function Layer({ name, children }: { name: LayerName; children: ReactNode }) {
  const depth = name in landscape.depth ? landscape.depth[name as keyof typeof landscape.depth] : 0

  return (
    <g data-layer={name} className="landscape-layer" style={{ '--depth': depth } as CSSProperties}>
      {children}
    </g>
  )
}

export function DestinationLayer() {
  return (
    <>
      <Layer name="sky"><Sky /></Layer>
      <Layer name="sun"><Sun /></Layer>
      <Layer name="distantClouds"><Clouds /></Layer>
      <Layer name="ocean"><Ocean /></Layer>
      <Layer name="distantMountains"><DistantMountains /></Layer>
      <Layer name="reflections"><OceanReflections /></Layer>
      <Layer name="coastline"><Coastline /></Layer>
      <Layer name="nearMountains"><NearMountains /></Layer>
      <Layer name="nearClouds"><Clouds near /></Layer>
      <Layer name="birds"><Birds /></Layer>
      <Layer name="foreground"><Foreground /></Layer>
    </>
  )
}
