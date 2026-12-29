import cn from '@/methods/ui/cn'
import FlowGroup from './FlowGroup'
import FlowNumber from './FlowNumber'

interface Props {
  seconds: number
  // The unit after the duration ("h" by default); pass false to hide it.
  unit?: string | false
  // Typography scale from the theme (body 15px up to hero 72px);
  // "responsive" is figure on phones and hero from md up; "summary" is the
  // section total of a chart (4xl on phones, 5xl from md).
  size?:
    | 'body'
    | 'lead'
    | 'statement'
    | 'figure'
    | 'hero'
    | 'responsive'
    | 'summary'
  className?: string
}

const HOURS = { useGrouping: false }
const MINUTES = { minimumIntegerDigits: 2, useGrouping: false }
const SIZES = {
  body: 'text-body',
  lead: 'text-lead',
  statement: 'text-statement',
  figure: 'text-figure',
  hero: 'text-hero',
  responsive: 'text-figure md:text-hero',
  summary: 'text-4xl font-medium tracking-tight md:text-5xl'
}

// A duration as "h:mm" with sliding digits (hours and minutes move
// together). 5400 → "1:30". The optional unit sits smaller and muted at
// half the figure size from `statement` up (in body text it keeps the text
// size, a tiny unit would read as a subscript): pick a scale (text-figure, text-hero, ...) with
// `size`; the unit follows automatically.
export default function DurationFigure({
  seconds,
  unit = 'h',
  size = 'body',
  className
}: Props) {
  const minutes = Math.floor(Math.max(0, seconds) / 60)
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  const text = `${hours}:${String(rest).padStart(2, '0')}${unit ? ` ${unit}` : ''}`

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
          <FlowNumber value={hours} format={HOURS} />
          <span>:</span>
          <FlowNumber value={rest} format={MINUTES} />
        </FlowGroup>
      </span>
      {unit && (
        <span
          aria-hidden="true"
          className={cn(
            'text-muted',
            size === 'body' || size === 'lead'
              ? 'ml-[0.25em]'
              : 'ml-[0.16em] text-unit'
          )}
        >
          {unit}
        </span>
      )}
    </span>
  )
}
