import { useQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import ListHeading from '@/components/admin/ui/list/ListHeading'
import ListSkeleton from '@/components/admin/ui/ListSkeleton'
import TableSkeleton from '@/components/admin/ui/TableSkeleton'
import EntryTable from '@/components/worktime/entries/EntryTable'
import useSessionUser from '@/hooks/auth/useSessionUser'
import useUsers from '@/hooks/worktime/useUsers'
import entriesQuery from '@/methods/worktime/queries/entriesQuery'

// The latest finished entries of the signed-in person, as the same framed
// table as the entries page; a click opens the entry edit dialog.
export default function RecentEntries() {
  const user = useSessionUser()
  const { several } = useUsers()
  const entries = useQuery({
    ...entriesQuery({ limit: 6, userIds: user ? [user.id] : undefined }),
    enabled: Boolean(user)
  })
  const finished =
    entries.data?.filter((entry) => entry.endedAt !== null).slice(0, 5) ?? []

  if (entries.data && finished.length === 0) {
    return null
  }

  return (
    <section>
      <ListHeading
        title="Letzte Einträge"
        aside={
          <Link
            to="/admin/worktime/entries"
            search={{ userId: user?.id }}
            data-ruido="tap"
            className="text-sm text-muted transition-colors duration-200 hover:text-foreground"
          >
            Alle Einträge
          </Link>
        }
      />
      {entries.data === undefined ? (
        <>
          <TableSkeleton
            rows={5}
            columns={several ? 6 : 5}
            lines={2}
            cue
            className="max-md:hidden"
          />
          <ListSkeleton rows={5} lines={2} className="md:hidden" />
        </>
      ) : (
        <EntryTable entries={finished} showDate />
      )}
    </section>
  )
}
