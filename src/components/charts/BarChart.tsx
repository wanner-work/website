import formatDate from '@/methods/format/formatDate'
import formatDuration from '@/methods/format/formatDuration'
import cn from '@/methods/ui/cn'
import type Summary from '@/types/Summary'

interface Props {
  series: Summary['series']
  tick: string
  tooltip: string
  highlight?: number
}

// Hours per bucket as bars over the hairline texture of the reference, with
// the average of the active buckets as a dashed line.
export default function BarChart({ series, tick, tooltip, highlight }: Props) {
  const max = Math.max(3600, ...series.map((point) => point.seconds))
  const scale = Math.ceil(max / 3600)
  const active = series.filter((point) => point.seconds > 0)
  const average =
    active.reduce((sum, point) => sum + point.seconds, 0) /
    Math.max(1, active.length)
  const step = Math.ceil(series.length / 12)
  const dense = series.length > 16

  return (
    <div className="flex gap-3">
      <div className="flex h-chart flex-col justify-between pb-6 text-right text-note text-faint tabular-nums">
        {[scale, (scale * 2) / 3, scale / 3, 0].map((hours) => (
          <span key={hours}>{formatDuration(hours * 3600)}</span>
        ))}
      </div>
      <div className="relative min-w-0 flex-1">
        <div className="absolute inset-x-0 top-0 bottom-6 bg-stripes" />
        {active.length > 0 && (
          <div
            className="pointer-events-none absolute inset-x-0 bottom-average z-10 mb-6 border-t border-dashed border-accent/60"
            style={{ '--average': `${(average / (scale * 3600)) * 100}%` }}
          >
            <span className="absolute -top-5 right-0 rounded-full bg-panel px-2 text-note text-accent-ink">
              Ø {formatDuration(average)} h
            </span>
          </div>
        )}
        <div
          className={cn(
            'relative flex h-chart items-end pb-6',
            dense ? 'gap-0.5' : 'gap-2'
          )}
        >
          {series.map((point, index) => (
            <div
              key={point.start.getTime()}
              className="group relative flex h-full flex-1 items-end"
            >
              <div
                className={cn(
                  'h-bar w-full origin-bottom animate-grow transition-colors duration-300',
                  dense ? 'rounded-t-sm' : 'rounded-t-lg',
                  index === highlight
                    ? 'bg-linear-to-t from-accent-strong to-accent'
                    : point.seconds > 0
                      ? 'bg-faint/50 group-hover:bg-accent/70'
                      : 'bg-transparent'
                )}
                style={{
                  '--bar-height': `${(point.seconds / (scale * 3600)) * 100}%`
                }}
              />
              <span
                className={cn(
                  'absolute -bottom-6 left-1/2 -translate-x-1/2 text-note whitespace-nowrap',
                  index === highlight ? 'text-foreground' : 'text-faint',
                  index % step !== 0 && 'hidden'
                )}
              >
                {formatDate(point.start, tick)}
              </span>
              <span className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 hidden -translate-x-1/2 rounded-xl border border-line bg-card px-3 py-2 text-xs whitespace-nowrap shadow-lg group-hover:block">
                <span className="block text-muted">
                  {formatDate(point.start, tooltip)}
                </span>
                <span className="text-base">
                  {formatDuration(point.seconds)} h
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
