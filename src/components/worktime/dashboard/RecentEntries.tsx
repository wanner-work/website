import { useQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import orpc from '@/api/orpc'
import Card from '@/components/admin/ui/Card'
import CardHeader from '@/components/admin/ui/CardHeader'
import Empty from '@/components/admin/ui/Empty'
import EntryTable from '@/components/worktime/entries/EntryTable'

interface Props {
  className?: string
}

// "Recent Transactions": the latest entries.
export default function RecentEntries({ className }: Props) {
  const entries = useQuery(
    orpc.worktime.entries.list.queryOptions({ input: { limit: 8 } })
  )

  return (
    <Card className={className}>
      <CardHeader title="Letzte Einträge">
        <Link
          to="/admin/worktime/entries"
          className="text-sm text-muted transition hover:text-foreground"
        >
          Alle anzeigen
        </Link>
      </CardHeader>
      {entries.data?.length === 0 ? (
        <Empty title="Noch keine Einträge. Starte den Timer oder trag Zeit nach." />
      ) : (
        <EntryTable entries={entries.data ?? []} showDate />
      )}
    </Card>
  )
}
