import CAREER from '@/constants/CAREER'

// The roles at clavis IT as a staircase: one bar per role, each placed on
// the same span of years.
export default function StagesDrawing() {
  const place = CAREER.clavis
  const width = (place.to - place.from) * 10

  return (
    <div className="flex size-full flex-col justify-end gap-6 p-5 md:p-7">
      <ol className="grid gap-5">
        {place.stages.map((stage) => (
          <li key={stage.id}>
            <p className="flex items-baseline justify-between gap-4 text-meta">
              <span className="truncate">{stage.name}</span>
              <span className="shrink-0 font-mono text-muted tabular-nums">
                {stage.period}
              </span>
            </p>
            <svg
              viewBox={`0 0 ${width} 4`}
              preserveAspectRatio="none"
              className="mt-2 block h-2 w-full"
            >
              <line
                x1="0"
                x2={width}
                y1="2"
                y2="2"
                stroke="currentColor"
                className="hairline text-line"
              />
              <rect
                x={(stage.from - place.from) * 10}
                y="0"
                width={(stage.to - stage.from) * 10 - 0.4}
                height="4"
                fill="currentColor"
              />
            </svg>
          </li>
        ))}
      </ol>
    </div>
  )
}
