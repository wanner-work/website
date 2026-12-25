import Section from '@/components/admin/ui/Section'
import SectionHeader from '@/components/admin/ui/SectionHeader'
import ProjectDot from '@/components/worktime/ui/ProjectDot'
import PALETTE_CLASSES from '@/constants/worktime/PALETTE_CLASSES'
import cn from '@/methods/ui/cn'
import formatDuration from '@/methods/worktime/format/formatDuration'
import formatHours from '@/methods/worktime/format/formatHours'
import type Summary from '@/types/worktime/Summary'

interface Props {
  summary: Summary
}

const head = 'border-b border-line py-2.5 font-normal'
const cell = 'border-b border-line py-3'

// The hours of the period as a table: one row per project, the share as a
// thin bar, the total at the bottom, then the same per client.
export default function ReportBreakdown({ summary }: Props) {
  return (
    <Section>
      <SectionHeader title="Nach Projekt" />
      <div className="overflow-x-auto">
        <table className="w-full min-w-2xl table-fixed border-separate border-spacing-0 text-sm">
          <colgroup>
            <col className="w-1/4" />
            <col className="w-1/4" />
            <col />
            <col className="w-16" />
            <col className="w-24" />
            <col className="w-24" />
          </colgroup>
          <thead>
            <tr className="text-left font-mono text-meta text-faint">
              <th className={cn(head, 'pl-2')}>Projekt</th>
              <th className={head}>Kunde</th>
              <th className={head}>Anteil</th>
              <th className={cn(head, 'text-right')}>%</th>
              <th className={cn(head, 'text-right')}>Dezimal</th>
              <th className={cn(head, 'pr-2 text-right')}>Stunden</th>
            </tr>
          </thead>
          <tbody>
            {summary.projects.map((project) => (
              <tr
                key={project.id}
                className="transition-colors hover:bg-surface"
              >
                <td className={cn(cell, 'pr-4 pl-2')}>
                  <span className="flex min-w-0 items-center gap-2.5">
                    <ProjectDot color={project.color} />
                    <span className="truncate">{project.name}</span>
                  </span>
                </td>
                <td className={cn(cell, 'truncate pr-4 text-muted')}>
                  {project.clientName}
                </td>
                <td className={cn(cell, 'pr-4')}>
                  <span className="block h-1.5 bg-bar">
                    <span
                      className={cn(
                        'block h-full w-share transition-all duration-700 ease-glide',
                        PALETTE_CLASSES[project.color].bg
                      )}
                      style={{ '--share': `${project.share * 100}%` }}
                    />
                  </span>
                </td>
                <td className={cn(cell, 'text-right text-muted tabular-nums')}>
                  {Math.round(project.share * 100)}%
                </td>
                <td className={cn(cell, 'text-right text-muted tabular-nums')}>
                  {formatHours(project.seconds)}
                </td>
                <td className={cn(cell, 'pr-2 text-right tabular-nums')}>
                  {formatDuration(project.seconds)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="font-medium">
              <td className="py-3 pl-2" colSpan={4}>
                Total
              </td>
              <td className="py-3 text-right tabular-nums">
                {formatHours(summary.seconds)}
              </td>
              <td className="py-3 pr-2 text-right tabular-nums">
                {formatDuration(summary.seconds)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
      {summary.clients.length > 1 && (
        <>
          <h3 className="mt-10 mb-2 text-body font-medium">Nach Kunde</h3>
          <ul className="border-t border-line text-sm">
            {summary.clients.map((client) => (
              <li
                key={client.id}
                className="flex items-center justify-between border-b border-line px-2 py-3 transition-colors hover:bg-surface"
              >
                <span className="truncate">{client.name}</span>
                <span className="tabular-nums">
                  <span className="mr-6 text-muted">
                    {Math.round(client.share * 100)}%
                  </span>
                  {formatDuration(client.seconds)} h
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </Section>
  )
}
