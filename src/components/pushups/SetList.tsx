import { X } from 'lucide-react'
import Button from '@/components/admin/ui/Button'
import List from '@/components/admin/ui/list/List'
import ListItem from '@/components/admin/ui/list/ListItem'
import Tooltip from '@/components/admin/ui/tooltip/Tooltip'
import formatPeriodDate from '@/methods/admin/period/formatPeriodDate'
import type ChallengeState from '@/types/pushups/ChallengeState'

interface Props {
  sets: ChallengeState['sets']
  onRemove: (id: string) => void
}

// The sets of a day, newest first, each with a delete button for typos.
export default function SetList({ sets, onRemove }: Props) {
  return (
    <List>
      {sets.toReversed().map((set) => (
        <ListItem
          key={set.id}
          title={<span className="tabular-nums">{set.count}</span>}
          aside={formatPeriodDate(set.createdAt, 'HH:mm')}
        >
          <Tooltip content="Satz löschen">
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Satz löschen"
              disabled={set.id.startsWith('pending-')}
              onClick={() => onRemove(set.id)}
            >
              <X />
            </Button>
          </Tooltip>
        </ListItem>
      ))}
    </List>
  )
}
