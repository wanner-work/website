import List from '@/components/admin/ui/list/List'
import ListItem from '@/components/admin/ui/list/ListItem'
import ListRow from '@/components/admin/ui/list/ListRow'
import Section from '@/components/admin/ui/Section'
import SectionHeader from '@/components/admin/ui/SectionHeader'
import Table from '@/components/admin/ui/table/Table'
import TableBody from '@/components/admin/ui/table/TableBody'
import TableCell from '@/components/admin/ui/table/TableCell'
import TableFooter from '@/components/admin/ui/table/TableFooter'
import TableHead from '@/components/admin/ui/table/TableHead'
import TableHeader from '@/components/admin/ui/table/TableHeader'
import TableRow from '@/components/admin/ui/table/TableRow'
import ProjectDot from '@/components/worktime/ui/ProjectDot'
import formatDuration from '@/methods/worktime/format/formatDuration'
import formatHours from '@/methods/worktime/format/formatHours'
import type Summary from '@/types/worktime/Summary'

interface Props {
  summary: Summary
  showClient: boolean
  onProject: (projectId: string) => void
  onClient: (clientId: string) => void
}

// The hours of the selection per project and, with several clients, per
// client: framed tables on wide screens, framed lists on phones. A project
// row opens its entries in the same period; a client row narrows the
// report to that client.
export default function ReportBreakdown({
  summary,
  showClient,
  onProject,
  onClient
}: Props) {
  return (
    <div className="flex flex-col gap-10">
      <Section>
        <SectionHeader title="Nach Projekt" />
        <Table
          mobile={
            <List>
              {summary.projects.map((project) => (
                <ListRow
                  key={project.id}
                  leading={<ProjectDot color={project.color} />}
                  title={project.name}
                  subtitle={showClient ? project.clientName : undefined}
                  aside={
                    <span className="flex flex-col items-end gap-0.5">
                      <span className="text-foreground tabular-nums">
                        {formatDuration(project.seconds)} h
                      </span>
                      <span className="text-meta tabular-nums">
                        {formatHours(project.seconds)}
                      </span>
                    </span>
                  }
                  aria-label={`Einträge von ${project.name}`}
                  onClick={() => onProject(project.id)}
                />
              ))}
              <ListItem
                title={<span className="font-medium">Total</span>}
                aside={
                  <span className="flex items-baseline gap-4 font-medium">
                    <span className="text-foreground">
                      {formatDuration(summary.seconds)} h
                    </span>
                    <span>{formatHours(summary.seconds)}</span>
                  </span>
                }
              />
            </List>
          }
        >
          <colgroup>
            <col />
            {showClient && <col className="w-1/3" />}
            <col className="w-28" />
            <col className="w-24" />
            <col className="w-12 md:w-14" />
          </colgroup>
          <TableHeader cue>
            <TableHead>Projekt</TableHead>
            {showClient && <TableHead>Kunde</TableHead>}
            <TableHead numeric>Stunden</TableHead>
            <TableHead numeric>Dezimal</TableHead>
          </TableHeader>
          <TableBody>
            {summary.projects.map((project) => (
              <TableRow
                key={project.id}
                label={`Einträge von ${project.name}`}
                onActivate={() => onProject(project.id)}
              >
                <TableCell>
                  <span className="flex min-w-0 items-center gap-2.5">
                    <ProjectDot color={project.color} />
                    <span className="truncate">{project.name}</span>
                  </span>
                </TableCell>
                {showClient && (
                  <TableCell muted>
                    <span className="block truncate">{project.clientName}</span>
                  </TableCell>
                )}
                <TableCell numeric>{formatDuration(project.seconds)}</TableCell>
                <TableCell numeric muted>
                  {formatHours(project.seconds)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableCell colSpan={showClient ? 2 : 1}>Total</TableCell>
            <TableCell numeric>{formatDuration(summary.seconds)}</TableCell>
            <TableCell numeric muted>
              {formatHours(summary.seconds)}
            </TableCell>
          </TableFooter>
        </Table>
      </Section>
      {showClient && (
        <Section>
          <SectionHeader title="Nach Kunde" />
          <Table
            mobile={
              <List>
                {summary.clients.map((client) => (
                  <ListRow
                    key={client.id}
                    title={client.name}
                    aside={
                      <span className="flex flex-col items-end gap-0.5">
                        <span className="text-foreground tabular-nums">
                          {formatDuration(client.seconds)} h
                        </span>
                        <span className="text-meta tabular-nums">
                          {formatHours(client.seconds)}
                        </span>
                      </span>
                    }
                    aria-label={`Nur ${client.name} anzeigen`}
                    onClick={() => onClient(client.id)}
                  />
                ))}
                <ListItem
                  title={<span className="font-medium">Total</span>}
                  aside={
                    <span className="flex items-baseline gap-4 font-medium">
                      <span className="text-foreground">
                        {formatDuration(summary.seconds)} h
                      </span>
                      <span>{formatHours(summary.seconds)}</span>
                    </span>
                  }
                />
              </List>
            }
          >
            <colgroup>
              <col />
              <col className="w-28" />
              <col className="w-24" />
              <col className="w-12 md:w-14" />
            </colgroup>
            <TableHeader cue>
              <TableHead>Kunde</TableHead>
              <TableHead numeric>Stunden</TableHead>
              <TableHead numeric>Dezimal</TableHead>
            </TableHeader>
            <TableBody>
              {summary.clients.map((client) => (
                <TableRow
                  key={client.id}
                  label={`Nur ${client.name} anzeigen`}
                  onActivate={() => onClient(client.id)}
                >
                  <TableCell>
                    <span className="truncate">{client.name}</span>
                  </TableCell>
                  <TableCell numeric>
                    {formatDuration(client.seconds)}
                  </TableCell>
                  <TableCell numeric muted>
                    {formatHours(client.seconds)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
              <TableCell>Total</TableCell>
              <TableCell numeric>{formatDuration(summary.seconds)}</TableCell>
              <TableCell numeric muted>
                {formatHours(summary.seconds)}
              </TableCell>
            </TableFooter>
          </Table>
        </Section>
      )}
    </div>
  )
}
