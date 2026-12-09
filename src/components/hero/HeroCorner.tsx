import type LogoPoint from '@/interfaces/brand/LogoPoint'

interface Props {
  point: LogoPoint
  // Position in the flat list of corners, see LogoGeometry.
  index: number
}

// A corner of the logo: the small square, a focus ring and an invisible hit
// area that useConstruction turns into a drag handle after mount.
export default function HeroCorner({ point, index }: Props) {
  const mark = { x1: point.x, y1: point.y, x2: point.x, y2: point.y }

  return (
    <g
      data-part={`corner-${index}`}
      role="button"
      tabIndex={0}
      aria-label={`Corner ${point.x.toFixed(1)}, ${point.y.toFixed(1)}`}
      className="group/corner cursor-grab touch-none outline-none group-data-dragging/hero:cursor-grabbing group-data-intro/hero:pointer-events-none data-busy:pointer-events-none"
    >
      <g
        aria-hidden="true"
        className="motion-safe:animate-fade motion-safe:animation-delay-900"
      >
        <line
          {...mark}
          strokeLinecap="square"
          strokeWidth={15}
          className="hairline stroke-foreground opacity-0 group-focus-visible/corner:opacity-100"
        />
        <line
          {...mark}
          strokeLinecap="square"
          strokeWidth={13}
          className="hairline stroke-background opacity-0 group-focus-visible/corner:opacity-100"
        />
        <line
          {...mark}
          strokeLinecap="square"
          strokeWidth={7}
          className="hairline stroke-faint transition-colors duration-300 ease-glide group-hover/corner:stroke-foreground group-data-held/corner:stroke-foreground"
        />
        <line
          {...mark}
          strokeLinecap="square"
          strokeWidth={5}
          className="hairline stroke-background"
        />
      </g>
      <circle cx={point.x} cy={point.y} r={16} className="fill-transparent" />
    </g>
  )
}
