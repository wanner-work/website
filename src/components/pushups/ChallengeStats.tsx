import Figure from '@/components/admin/figure/Figure'
import BOARD_LAYOUT from '@/constants/pushups/BOARD_LAYOUT'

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
    <dl className={BOARD_LAYOUT.stats}>
      {items.map((item) => (
        <div key={item.label} className={BOARD_LAYOUT.stat}>
          <dt className="truncate text-xs text-muted">{item.label}</dt>
          <dd className="mt-1">
            <Figure value={item.value} size="lead" />
          </dd>
        </div>
      ))}
    </dl>
  )
}
