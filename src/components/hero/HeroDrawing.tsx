import LogoGeometry from '@/classes/brand/LogoGeometry'
import HeroCorner from '@/components/hero/HeroCorner'
import LOGO from '@/constants/LOGO'
import getGridLines from '@/methods/brand/getGridLines'

// Static class names for the draw-in sequence, so Tailwind can see them.
const steps = [
  'motion-safe:animation-delay-0',
  'motion-safe:animation-delay-90',
  'motion-safe:animation-delay-180',
  'motion-safe:animation-delay-270',
  'motion-safe:animation-delay-360',
  'motion-safe:animation-delay-450'
]
const fills = [
  'motion-safe:animation-delay-1000',
  'motion-safe:animation-delay-1120',
  'motion-safe:animation-delay-1320'
]
const outlines = [
  'motion-safe:animation-delay-600',
  'motion-safe:animation-delay-680',
  'motion-safe:animation-delay-820'
]

// The logo with its construction lines, in logo units. The lines run past the
// SVG box and are cut off by the hero. Only the corners are exposed to
// assistive technology, as handles that move them. It is drawn with the
// corner of the intro dragged out, the same on the server and the client;
// useConstruction drags it back after mount.
export default function HeroDrawing() {
  const { left, top, right, bottom } = LOGO.reach
  const geometry = new LogoGeometry()

  geometry.move(LOGO.intro.vertex, LOGO.intro.from)

  const paths = geometry.shapes.map((_, index) => geometry.getPath(index))
  const offsets = LOGO.shapes.map((_, index) =>
    LOGO.shapes
      .slice(0, index)
      .reduce((sum, shape) => sum + shape.points.length, 0)
  )

  return (
    <svg
      viewBox={LOGO.viewBox}
      role="group"
      aria-label="Corners of the mark"
      focusable="false"
      className="block h-auto w-full overflow-visible text-foreground"
    >
      <defs aria-hidden="true">
        <radialGradient
          id="hero-grid-fade"
          gradientUnits="userSpaceOnUse"
          cx="400"
          cy="240"
          r="820"
        >
          <stop offset="0" className="stop-current" />
          <stop offset="1" className="stop-current stop-clear" />
        </radialGradient>
        <mask
          id="hero-grid-mask"
          className="mask-type-alpha"
          maskUnits="userSpaceOnUse"
          x={left}
          y={top}
          width={right - left}
          height={bottom - top}
        >
          <rect
            x={left}
            y={top}
            width={right - left}
            height={bottom - top}
            fill="url(#hero-grid-fade)"
          />
        </mask>
      </defs>
      <g mask="url(#hero-grid-mask)" aria-hidden="true">
        <path
          d={getGridLines()}
          className="hairline fill-none stroke-current opacity-5 motion-safe:animate-fade"
        />
      </g>
      <g aria-hidden="true">
        {geometry.getLines().map((line, index) => (
          <line
            key={`${line.x1} ${line.y1} ${line.x2} ${line.y2}`}
            data-part={`line-${index}`}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            pathLength={1}
            className={`hairline stroke-current ${line.primary ? 'opacity-25' : 'opacity-12'} motion-safe:animate-draw ${steps[line.step]}`}
          />
        ))}
      </g>
      {LOGO.shapes.map((shape, index) => (
        <g
          key={shape.name}
          data-part={`shape-${index}`}
          className="will-change-transform"
        >
          <path
            data-part={`outline-${index}`}
            aria-hidden="true"
            d={paths[index]}
            pathLength={1}
            className={`hairline fill-none stroke-current opacity-60 motion-safe:animate-draw ${outlines[index]}`}
          />
          <path
            data-part={`fill-${index}`}
            aria-hidden="true"
            d={paths[index]}
            className={`fill-current motion-safe:animate-fill ${fills[index]}`}
          />
          {geometry.shapes[index].map((point, pointIndex) => (
            <HeroCorner
              key={`${point.x} ${point.y}`}
              point={point}
              index={offsets[index] + pointIndex}
            />
          ))}
        </g>
      ))}
    </svg>
  )
}
