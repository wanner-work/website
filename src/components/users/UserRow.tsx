import ListRow from '@/components/admin/ui/list/ListRow'
import type UserItem from '@/types/users/UserItem'

interface Props {
  user: UserItem
  self: boolean
  onEdit: () => void
}

// One account as a row of the framed people list; the whole row opens its
// edit dialog.
export default function UserRow({ user, self, onEdit }: Props) {
  return (
    <ListRow
      title={self ? `${user.name} (you)` : user.name}
      subtitle={
        <span className="flex min-w-0 flex-wrap items-center gap-x-2">
          <span>{user.username}</span>
          <span className="text-faint">{user.email}</span>
        </span>
      }
      cue="Edit"
      aside={user.role === 'admin' ? 'Admin' : 'Normal'}
      onClick={onEdit}
    />
  )
}
