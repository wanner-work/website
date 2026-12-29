import { useState } from 'react'
import cn from '@/methods/ui/cn'
import getChartAxis from '@/methods/worktime/charts/getChartAxis'
import formatDate from '@/methods/worktime/format/formatDate'
import formatDuration from '@/methods/worktime/format/formatDuration'
import type Summary from '@/types/worktime/Summary'

interface Props {
  series: Summary['series']
  // date-fns pattern of the axis labels, e.g. "EEE" or "MMM".
  tick: string
  // date-fns pattern of the tooltip heading, e.g. "EEEE, d. MMMM".
  tooltip: string
  // Index of the current bucket; its bar is emphasised.
  highlight?: number
  // Dashed line at the average of the buckets with time.
  average?: boolean
  className?: string
}

const TICK_TOP: Record<number, string[]> = {
  1: ['top-0', 'top-full'],
  2: ['top-0', 'top-1/2', 'top-full'],
  3: ['top-0', 'top-1/3', 'top-2/3', 'top-full'],
  4: ['top-0', 'top-1/4', 'top-1/2', 'top-3/4', 'top-full']
}

// The hours per bucket of a period as straight square bars over quiet
// gridlines: one bar per bucket, the current bucket emphasised, an optional
// average line and a tooltip on hover, focus or tap. The y axis uses round
// steps, labelled in whole hours («50 h») or as h:mm for fractional steps.
export default function BarChart({
  series,
  tick,
  tooltip,
  highlight,
  average = true,
  className
}: Props) {
  const [active, setActive] = useState<number | null>(null)
  const axis = getChartAxis(
    Math.max(0, ...series.map((point) => point.seconds))
  )
  const scale = axis.max
  const tops = TICK_TOP[axis.ticks.length - 1]!
  const stepSeconds = axis.ticks[1]! - axis.ticks[0]!
  const wholeHours = stepSeconds >= 3600 && stepSeconds % 3600 === 0
  const tickLabel = (seconds: number) =>
    wholeHours ? `${seconds / 3600} h` : formatDuration(seconds)
  const filled = series.filter((point) => point.seconds > 0)
  const mean =
    filled.reduce((sum, point) => sum + point.seconds, 0) /
    Math.max(1, filled.length)
  const step = series.length <= 12 ? 1 : Math.ceil(series.length / 8)
  const dense = series.length > 16
  const shown = active !== null && active < series.length ? active : null

  return (
    <div className={cn('flex gap-3', className)}>
      <div className="h-chart w-10 shrink-0 pb-6 text-right text-note leading-none text-faint tabular-nums">
        <div className="relative h-full">
          {axis.ticks.map((value, index) => (
            <span
              key={value}
              className={cn(
                'absolute right-0 -translate-y-1/2',
                tops[tops.length - 1 - index]
              )}
            >
              {tickLabel(value)}
            </span>
          ))}
        </div>
      </div>
      <div className="relative min-w-0 flex-1">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 bottom-6 flex flex-col justify-between"
        >
          {axis.ticks.map((value) => (
            <span key={value} className="border-t border-line" />
          ))}
        </div>
        {average && filled.length > 1 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 bottom-6 z-10"
          >
            <div
              className="absolute inset-x-0 bottom-average border-t border-dashed border-muted"
              style={{ '--average': `${(mean / scale) * 100}%` }}
            >
              <span className="absolute right-0 -top-2 bg-background px-1.5 text-note leading-4 whitespace-nowrap text-muted">
                Ø {formatDuration(mean)} h
              </span>
            </div>
          </div>
        )}
        <div
          key={series.length}
          className={cn(
            'relative flex h-chart items-end pb-6',
            dense ? 'gap-px sm:gap-0.5' : 'gap-1 sm:gap-2'
          )}
        >
          {series.map((point, index) => {
            const share = (point.seconds / scale) * 100
            const offset =
              index === 0
                ? 'left-0'
                : index === series.length - 1
                  ? 'right-0'
                  : 'left-1/2 -translate-x-1/2'

            return (
              <button
                key={index}
                type="button"
                aria-label={`${formatDate(point.start, tooltip)}: ${formatDuration(point.seconds)} h`}
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse') {
                    setActive(index)
                  }
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === 'mouse') {
                    setActive(null)
                  }
                }}
                onFocus={() => setActive(index)}
                onBlur={() =>
                  setActive((current) => (current === index ? null : current))
                }
                onClick={() => setActive(index)}
                className="group relative flex h-full min-w-0 flex-1 cursor-pointer items-end"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'h-bar w-full transition-all duration-500 ease-glide motion-reduce:transition-none',
                    index === highlight
                      ? 'bg-foreground'
                      : point.seconds > 0
                        ? 'bg-faint group-hover:bg-foreground/70 group-focus-visible:bg-foreground/70'
                        : 'bg-transparent'
                  )}
                  style={{ '--bar-height': `${share}%` }}
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute -bottom-6 left-1/2 -translate-x-1/2 text-note whitespace-nowrap transition-colors duration-200',
                    index === highlight ? 'text-foreground' : 'text-faint',
                    index % step !== 0 && 'invisible',
                    series.length > 8 &&
                      (index === series.length - 2 ||
                        (index % 2 !== 0 && index !== series.length - 1)) &&
                      'max-sm:invisible'
                  )}
                >
                  {formatDate(point.start, tick)}
                </span>
                {shown === index && (
                  <span
                    className={cn(
                      'pointer-events-none absolute bottom-full z-20 mb-1 block bg-foreground px-2.5 py-1.5 text-left whitespace-nowrap text-background shadow-md',
                      offset
                    )}
                  >
                    <span className="block text-xs leading-4 text-background/70">
                      {formatDate(point.start, tooltip)}
                    </span>
                    <span className="block text-sm leading-5 tabular-nums">
                      {formatDuration(point.seconds)} h
                    </span>
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
