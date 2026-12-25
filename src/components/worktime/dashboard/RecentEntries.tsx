import { useQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import orpc from '@/api/orpc'
import Empty from '@/components/admin/ui/Empty'
import Section from '@/components/admin/ui/Section'
import SectionHeader from '@/components/admin/ui/SectionHeader'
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
    <Section className={className}>
      <SectionHeader title="Letzte Einträge">
        <Link
          to="/admin/worktime/entries"
          className="text-sm text-muted transition hover:text-foreground"
        >
          Alle anzeigen
        </Link>
      </SectionHeader>
      {entries.data?.length === 0 ? (
        <Empty title="Noch keine Einträge. Starte den Timer oder trag Zeit nach." />
      ) : (
        <EntryTable entries={entries.data ?? []} showDate />
      )}
    </Section>
  )
}
