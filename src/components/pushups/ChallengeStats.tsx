import Figure from '@/components/admin/figure/Figure'

interface Props {
  total: number
  daysDone: number
  tomorrow: number
}

// The figures of the whole challenge as the bottom row of its frame.
export default function ChallengeStats({ total, daysDone, tomorrow }: Props) {
  const items = [
    { label: 'Insgesamt', value: total },
    { label: 'Tage geschafft', value: daysDone },
    { label: 'Morgen', value: tomorrow }
  ]

  return (
    <dl className="grid grid-cols-3 gap-px border-t border-line bg-line">
      {items.map((item) => (
        <div
          key={item.label}
          className="min-w-0 bg-background px-4 py-4 md:px-6"
        >
          <dt className="truncate text-xs text-muted">{item.label}</dt>
          <dd className="mt-1">
            <Figure value={item.value} size="lead" />
          </dd>
        </div>
      ))}
    </dl>
  )
}
