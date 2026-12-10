import type { GroupNode } from '../../../../engine/sceneGraph'

export const hybridBookDemo: GroupNode = {
  id: 'library-hybrid-demo',
  kind: 'group',
  transform: { position: [1506, 944], scale: 1 },
  children: [
    {
      id: 'book-shadow',
      kind: 'renderable',
      transform: { position: [0, 0], scale: 1 },
      renderable: {
        kind: 'svg',
        content: <ellipse cx="112" cy="65" rx="116" ry="11" fill="var(--library-floor-shadow)" />,
      },
    },
    {
      id: 'book-raster',
      kind: 'renderable',
      transform: { position: [0, 0], scale: 1 },
      renderable: {
        kind: 'image',
        src: `${import.meta.env.BASE_URL}engine-demo/temporary-book-stacks.png`,
        width: 240,
        height: 76,
      },
    },
    {
      id: 'book-html-anchor',
      kind: 'renderable',
      transform: { position: [84, -8], scale: 1 },
      renderable: { kind: 'html', content: <span className="hybrid-demo-label">Âncora HTML · Livro raster</span> },
    },
  ],
}
