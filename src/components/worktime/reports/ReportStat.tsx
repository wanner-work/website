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
        'flex animate-enter flex-col justify-between gap-6 border p-5',
        accent
          ? 'border-foreground bg-foreground text-background'
          : 'border-line bg-background'
      )}
    >
      <p className={cn('text-sm', accent ? 'opacity-70' : 'text-muted')}>
        {label}
      </p>
      <div>
        <p className="text-figure font-medium tabular-nums">{value}</p>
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
