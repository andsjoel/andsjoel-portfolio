export const doorway = {
  left: 760,
  right: 1160,
  top: 277,
  sill: 906,
  radius: 22,
  revealScale: 0.928,
} as const

export function doorwayPath(left: number, top: number, right: number, bottom: number, radius: number) {
  return `M${left + radius} ${top}H${right - radius}Q${right} ${top} ${right} ${top + radius}
    V${bottom}H${left}V${top + radius}Q${left} ${top} ${left + radius} ${top}Z`
}

const { left, top, right, sill, radius } = doorway
export const aperture = doorwayPath(left, top, right, sill, radius)
