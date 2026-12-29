import type { Format } from 'number-flow'
import cn from '@/methods/ui/cn'
import FlowNumber from './FlowNumber'

interface Props {
  value: number
  // Intl number format options (e.g. { maximumFractionDigits: 1 }).
  format?: Format
  locales?: string
  // Typography scale from the theme (body 15px up to hero 72px).
  size?: 'body' | 'lead' | 'statement' | 'figure' | 'hero'
  className?: string
}

const SIZES = {
  body: 'text-body',
  lead: 'text-lead',
  statement: 'text-statement',
  figure: 'text-figure',
  hero: 'text-hero'
}

// A figure that animates when its value changes. Swiss formatting by
// default (1'234.5); pick the scale with `size`, tabular-nums keeps the
// width calm. Screen readers get the formatted value once, without the
// rolling digits. Reduced motion is respected.
export default function Figure({
  value,
  format,
  locales = 'de-CH',
  size = 'body',
  className
}: Props) {
  const text = new Intl.NumberFormat(locales, format).format(value)

  return (
    <span
      className={cn(
        'inline-flex items-baseline leading-none tabular-nums',
        SIZES[size],
        className
      )}
    >
      <span className="sr-only">{text}</span>
      <FlowNumber value={value} locales={locales} format={format} />
    </span>
  )
}
