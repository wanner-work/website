import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import cn from '@/methods/ui/cn'

interface Props {
  current: number
  previous: number
  // Optional trailing words, e.g. "vs. Vorwoche bis jetzt".
  label?: string
  className?: string
}

const percent = new Intl.NumberFormat('de-CH', {
  style: 'percent',
  maximumFractionDigits: 0
})

// The change against a previous value as plain muted text: an arrow and
// "+12 %" / "−8 %" (Swiss percent formatting). Nothing when there is no
// previous value (0); no filled badge.
export default function ChangeFigure({
  current,
  previous,
  label,
  className
}: Props) {
  if (previous <= 0) {
    return null
  }

  const change = (current - previous) / previous
  const up = change >= 0
  const Icon = up ? ArrowUpRight : ArrowDownRight

  return (
    <span
      className={cn(
        'inline-flex items-baseline gap-1.5 text-base text-muted tabular-nums md:text-lg',
        className
      )}
    >
      <Icon aria-hidden="true" className="size-4 shrink-0 self-center" />
      <span>
        {up ? '+' : '−'}
        {percent.format(Math.abs(change))}
      </span>
      {label && <span>{label}</span>}
    </span>
  )
}
