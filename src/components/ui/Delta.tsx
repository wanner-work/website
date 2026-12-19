import { ArrowDown, ArrowUp } from 'lucide-react'
import cn from '@/methods/ui/cn'

interface Props {
  current: number
  previous: number
  label: string
}

// "↑ +12% vs. Vorwoche", like the change badge in the reference.
export default function Delta({ current, previous, label }: Props) {
  if (previous <= 0) {
    return <span className="text-xs text-muted">{label}</span>
  }

  const change = (current - previous) / previous
  const up = change >= 0

  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-muted">
      <span
        className={cn(
          'inline-flex size-4 items-center justify-center rounded-full [&_svg]:size-2.5',
          up
            ? 'bg-accent-strong text-accent-foreground'
            : 'bg-raised text-muted'
        )}
      >
        {up ? <ArrowUp strokeWidth={3} /> : <ArrowDown strokeWidth={3} />}
      </span>
      <span className="text-foreground">
        {up ? '+' : '−'}
        {Math.abs(Math.round(change * 100))}%
      </span>
      {label}
    </span>
  )
}
