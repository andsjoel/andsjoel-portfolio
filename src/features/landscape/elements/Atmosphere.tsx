import type { CSSProperties } from 'react'

export function Sky() {
  return <rect x="-900" y="-400" width="3720" height="1900" fill="var(--sky)" />
}

export function Sun() {
  return <circle cx="916" cy="408" r="144" fill="var(--sun)" className="landscape-outline" />
}

export function Clouds({ near = false }: { near?: boolean }) {
  return near ? (
    <g className="clouds-near" fill="var(--cream)">
      <path d="M1104 302C1104 284 1127 272 1156 270C1185 268 1193 236 1238 234C1276 232 1295 255 1317 261C1342 268 1374 267 1387 283C1402 302 1375 316 1344 321C1286 330 1207 329 1149 322C1121 319 1104 315 1104 302Z" />
      <path d="M228 246C229 230 249 225 272 223C296 221 306 193 344 193C374 193 391 211 411 216C438 223 463 223 466 239C470 258 432 268 365 270C294 272 227 263 228 246Z" />
    </g>
  ) : (
    <g className="clouds-distant" fill="var(--cloud-distant)">
      <path d="M524 369C525 358 544 349 567 348C594 346 600 321 634 322C661 323 671 343 694 345C719 348 741 352 741 366C741 385 686 390 632 390C579 390 522 385 524 369Z" />
    </g>
  )
}

const birds = [
  { x: 1103, y: 383, scale: 1, duration: 28, delay: -5 },
  { x: 1135, y: 364, scale: 0.7, duration: 35, delay: -9 },
  { x: 1167, y: 375, scale: 0.54, duration: 31, delay: -13 },
]

export function Birds() {
  return (
    <g fill="var(--ink)">
      {birds.map(({ x, y, scale, duration, delay }) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <g className="bird" style={{ '--flight-time': `${duration}s`, '--flight-delay': `${delay}s` } as CSSProperties}>
            <path
              transform={`scale(${scale})`}
              d="M-17-3C-11-6-4-4 0-1C5-5 12-6 17-3C10-3 5 0 2 3C1 4-1 4-2 3C-5 0-10-3-17-3Z"
            />
          </g>
        </g>
      ))}
    </g>
  )
}
