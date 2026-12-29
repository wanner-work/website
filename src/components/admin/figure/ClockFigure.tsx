import cn from '@/methods/ui/cn'
import FlowGroup from './FlowGroup'
import FlowNumber from './FlowNumber'

interface Props {
  seconds: number
  // Digits roll forward (1) for a running timer; 0 animates in both ways.
  trend?: number
  // Typography scale from the theme (body 15px up to hero 72px).
  size?: 'body' | 'lead' | 'statement' | 'figure' | 'hero'
  className?: string
}

const TWO_DIGITS = { minimumIntegerDigits: 2, useGrouping: false }
const SIZES = {
  body: 'text-body',
  lead: 'text-lead',
  statement: 'text-statement',
  figure: 'text-figure',
  hero: 'text-hero'
}

// Elapsed time as "hh:mm:ss" with rolling digits. Every part has a fixed
// two-digit width and tabular numerals, so the width never jitters while the
// timer runs. Pick the scale with `size`.
export default function ClockFigure({
  seconds,
  trend = 1,
  size = 'body',
  className
}: Props) {
  const total = Math.floor(Math.max(0, seconds))
  const hours = Math.floor(total / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  const rest = total % 60
  const text = [hours, minutes, rest]
    .map((part) => String(part).padStart(2, '0'))
    .join(':')

  return (
    <span
      className={cn(
        'inline-flex items-baseline leading-none tabular-nums',
        SIZES[size],
        className
      )}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex items-baseline">
        <FlowGroup>
          <FlowNumber
            value={hours}
            trend={trend}

            format={TWO_DIGITS}
          />
          <span>:</span>
          <FlowNumber
            value={minutes}
            trend={trend}

            format={TWO_DIGITS}
          />
          <span>:</span>
          <FlowNumber
            value={rest}
            trend={trend}

            format={TWO_DIGITS}
          />
        </FlowGroup>
      </span>
    </span>
  )
}
