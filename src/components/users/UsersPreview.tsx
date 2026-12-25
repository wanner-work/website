import { useQuery } from '@tanstack/react-query'
import authClient from '@/api/authClient'
import orpc from '@/api/orpc'

// The cover of Users on the apps page: how many accounts there are and who.
export default function UsersPreview() {
  const session = authClient.useSession()
  const users = useQuery(orpc.users.list.queryOptions())
  const list = users.data ?? []
  const shown = list.slice(0, 4)

  return (
    <div className="absolute inset-0 flex flex-col justify-between p-4 font-mono text-meta md:p-5">
      <div className="flex justify-between gap-4">
        <span>
          Fig. 2 <span className="text-muted">Accounts</span>
        </span>
        <span className="text-muted">All apps</span>
      </div>
      <p className="font-sans text-display font-medium tabular-nums md:text-title">
        {list.length}
        <span className="ml-2 text-lead text-muted">
          {list.length === 1 ? 'user' : 'users'}
        </span>
      </p>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-muted">
        {shown.map((user) => (
          <li key={user.id}>
            {user.name}
            {user.id === session.data?.user.id && (
              <span className="text-faint"> (you)</span>
            )}
          </li>
        ))}
        {list.length > shown.length && (
          <li className="text-faint">+{list.length - shown.length}</li>
        )}
      </ul>
    </div>
  )
}
