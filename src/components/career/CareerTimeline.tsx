import type { PointerEvent } from 'react'
import CAREER from '@/constants/CAREER'

interface Props {
  active: string | null
  onActivate: (id: string | null) => void
}

// The years as a measuring tape: a bar per place, split into its stages, a
// tick per year and a dimension line over what is highlighted. Pointing at a
// stage measures it. Drawn in tenths of a year.
export default function CareerTimeline({ active, onActivate }: Props) {
  const width = (CAREER.end - CAREER.start) * 10
  const years = Array.from(
    { length: CAREER.end - CAREER.start },
    (_, index) => CAREER.start + index
  )
  const segments = CAREER.places.flatMap((place) =>
    (place.stages ?? [place]).map((stage) => ({ ...stage, place: place.id }))
  )
  // Everything that can be measured: every place and every stage. Each gets
  // its own dimension line, rendered once and only shown or hidden, so the
  // SVG never changes shape while the pointer moves.
  const measures = CAREER.places.flatMap((place) => [
    place,
    ...(place.stages ?? [])
  ])
  const span = measures.find((item) => item.id === active)

  const getX = (year: number) =>
    (Math.min(year, CAREER.end) - CAREER.start) * 10

  const getTone = (id: string, place: string) => {
    if (!active) {
      return 'text-muted'
    }

    return active === id || active === place ? 'text-foreground' : 'text-line'
  }

  // A tap keeps its highlight until the next one; a mouse lets go on leave.
  const handleLeave = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') {
      onActivate(null)
    }
  }

  return (
    <figure aria-hidden="true" className="select-none">
      <div className="mb-3 flex h-5 items-baseline justify-between gap-4 font-mono text-meta">
        <span className={span ? 'truncate' : 'truncate text-faint'}>
          {span ? span.name : 'Point at a line to measure it'}
        </span>
        <span className="shrink-0 text-muted tabular-nums">
          {span ? span.period : `${CAREER.start}–today`}
        </span>
      </div>
      <svg
        viewBox={`0 -4 ${width} 18`}
        preserveAspectRatio="none"
        className="block h-9 w-full overflow-visible"
      >
        {measures.map((measure) => (
          <g
            key={measure.id}
            className={`pointer-events-none text-foreground transition-opacity duration-300 ${active === measure.id ? 'opacity-100' : 'opacity-0'}`}
          >
            <line
              x1={getX(measure.from)}
              x2={getX(measure.to)}
              y1="-1"
              y2="-1"
              stroke="currentColor"
              className="hairline"
            />
            <line
              x1={getX(measure.from)}
              x2={getX(measure.from)}
              y1="-3"
              y2="1"
              stroke="currentColor"
              className="hairline"
            />
            <line
              x1={getX(measure.to)}
              x2={getX(measure.to)}
              y1="-3"
              y2="1"
              stroke="currentColor"
              className="hairline"
            />
          </g>
        ))}
        {segments.map((segment) => (
          <g
            key={segment.id}
            className="cursor-default"
            onPointerEnter={() => onActivate(segment.id)}
            onPointerLeave={handleLeave}
          >
            {/* The whole height of the tape answers the pointer. */}
            <rect
              x={getX(segment.from)}
              y="-4"
              width={getX(segment.to) - getX(segment.from)}
              height="18"
              fill="transparent"
            />
            <rect
              x={getX(segment.from)}
              y="3"
              width={Math.max(getX(segment.to) - getX(segment.from) - 0.6, 0.6)}
              height="5"
              fill="currentColor"
              className={`transition-colors duration-300 ${getTone(segment.id, segment.place)}`}
            />
          </g>
        ))}
        <line
          x1="0"
          x2={width}
          y1="11"
          y2="11"
          stroke="currentColor"
          className="pointer-events-none hairline text-line"
        />
        {years.map((year) => (
          <line
            key={year}
            x1={getX(year)}
            x2={getX(year)}
            y1="9"
            y2="14"
            stroke="currentColor"
            className="pointer-events-none hairline text-line"
          />
        ))}
      </svg>
      <ol className="mt-1.5 grid grid-cols-10 font-mono text-note text-faint tabular-nums">
        {years.map((year) => (
          <li key={year} className="max-sm:even:invisible">
            {year}
          </li>
        ))}
      </ol>
    </figure>
  )
}
