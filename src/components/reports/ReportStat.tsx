import cn from '@/methods/ui/cn'

interface Props {
  label: string
  value: string
  hint?: string
  accent?: boolean
}

export default function ReportStat({ label, value, hint, accent }: Props) {
  return (
    <div
      className={cn(
        'flex animate-rise flex-col justify-between gap-6 rounded-card border p-5',
        accent
          ? 'border-transparent bg-linear-to-br from-accent to-accent-strong text-accent-foreground'
          : 'border-line bg-card'
      )}
    >
      <p className={cn('text-sm', accent ? 'opacity-70' : 'text-muted')}>
        {label}
      </p>
      <div>
        <p className="text-figure font-light tabular-nums">{value}</p>
        {hint && (
          <p
            className={cn('mt-1 text-xs', accent ? 'opacity-70' : 'text-faint')}
          >
            {hint}
          </p>
        )}
      </div>
    </div>
  )
}
