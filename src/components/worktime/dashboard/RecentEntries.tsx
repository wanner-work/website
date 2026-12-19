import { useQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import orpc from '@/api/orpc'
import EntryTable from '@/components/worktime/entries/EntryTable'
import Card from '@/components/worktime/ui/Card'
import CardHeader from '@/components/worktime/ui/CardHeader'
import Empty from '@/components/worktime/ui/Empty'

interface Props {
  className?: string
}

// "Recent Transactions": the latest entries.
export default function RecentEntries({ className }: Props) {
  const entries = useQuery(
    orpc.entries.list.queryOptions({ input: { limit: 8 } })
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
