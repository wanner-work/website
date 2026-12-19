import RingChart from '@/components/worktime/charts/RingChart'
import Card from '@/components/worktime/ui/Card'
import CardHeader from '@/components/worktime/ui/CardHeader'
import ProjectDot from '@/components/worktime/ui/ProjectDot'
import PALETTE_CLASSES from '@/constants/worktime/PALETTE_CLASSES'
import cn from '@/methods/ui/cn'
import formatDuration from '@/methods/worktime/format/formatDuration'
import formatHours from '@/methods/worktime/format/formatHours'
import type Summary from '@/types/worktime/Summary'

interface Props {
  summary: Summary
}

export default function ReportBreakdown({ summary }: Props) {
  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
      <Card className="xl:col-span-4">
        <CardHeader title="Verteilung" />
        <RingChart
          label="Total"
          seconds={summary.seconds}
          items={summary.projects}
        />
      </Card>
      <Card className="xl:col-span-8">
        <CardHeader title="Nach Projekt" />
        <ul className="flex flex-col gap-1">
          {summary.projects.map((project) => (
            <li
              key={project.id}
              className="grid grid-cols-12 items-center gap-3 px-3 py-2.5 transition hover:bg-surface/60"
            >
              <span className="col-span-4 flex min-w-0 items-center gap-2.5">
                <ProjectDot color={project.color} size="md" />
                <span className="truncate text-sm">{project.name}</span>
                <span className="truncate text-xs text-faint">
                  {project.clientName}
                </span>
              </span>
              <span className="col-span-5 h-2 overflow-hidden bg-surface">
                <span
                  className={cn(
                    'block h-full w-share transition-all duration-700 ease-glide',
                    PALETTE_CLASSES[project.color].bg
                  )}
                  style={{ '--share': `${project.share * 100}%` }}
                />
              </span>
              <span className="col-span-1 text-right text-xs text-muted tabular-nums">
                {Math.round(project.share * 100)}%
              </span>
              <span className="col-span-2 text-right tabular-nums">
                {formatDuration(project.seconds)}
                <span className="ml-2 text-xs text-faint">
                  {formatHours(project.seconds)}
                </span>
              </span>
            </li>
          ))}
        </ul>
        {summary.clients.length > 1 && (
          <>
            <h3 className="mt-6 mb-2 px-3 text-sm text-muted">Nach Kunde</h3>
            <ul className="flex flex-col gap-1">
              {summary.clients.map((client) => (
                <li
                  key={client.id}
                  className="flex items-center justify-between px-3 py-2 text-sm hover:bg-surface/60"
                >
                  <span>{client.name}</span>
                  <span className="tabular-nums">
                    {formatDuration(client.seconds)} h
                    <span className="ml-3 text-xs text-faint">
                      {Math.round(client.share * 100)}%
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
      </Card>
    </div>
  )
}
