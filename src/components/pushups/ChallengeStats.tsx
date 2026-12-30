import Figure from '@/components/admin/figure/Figure'

interface Props {
  total: number
  daysDone: number
  // Push-ups tomorrow asks for; hidden when the challenge is over.
  tomorrow?: number
}

// The figures of the whole challenge as the bottom row of its frame.
export default function ChallengeStats({ total, daysDone, tomorrow }: Props) {
  const items = [
    { label: 'Insgesamt', value: total },
    { label: 'Tage geschafft', value: daysDone },
    ...(tomorrow === undefined ? [] : [{ label: 'Morgen', value: tomorrow }])
  ]

  return (
    <dl className="grid grid-flow-col divide-x divide-line border-t border-line">
      {items.map((item) => (
        <div key={item.label} className="min-w-0 px-4 py-4 md:px-6">
          <dt className="truncate text-xs text-muted">{item.label}</dt>
          <dd className="mt-1">
            <Figure value={item.value} size="lead" />
          </dd>
        </div>
      ))}
    </dl>
  )
}
