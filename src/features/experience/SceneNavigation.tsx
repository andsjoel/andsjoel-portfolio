import { memo } from 'react'
import { cameraStops } from './cameraStages'

const labels = ['Biblioteca', 'Chalé', 'Terraço', 'Praia']

export const SceneNavigation = memo(function SceneNavigation({ activeStop, navigate }: {
  activeStop: number
  navigate: (stop: number) => void
}) {
  return (
    <nav className="scene-navigation" aria-label="Navegação entre cenas">
      {cameraStops.map((stop, index) => (
        <button
          key={stop}
          type="button"
          aria-label={labels[index]}
          aria-current={activeStop === stop ? 'step' : undefined}
          title={labels[index]}
          onClick={() => navigate(stop)}
        >
          <span aria-hidden="true" />
        </button>
      ))}
    </nav>
  )
})
