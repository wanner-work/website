import { Link } from '@tanstack/react-router'
import WorktimePreview from '@/components/admin/WorktimePreview'
import ArrowRightIcon from '@/components/icons/ArrowRightIcon'
import type AdminApp from '@/interfaces/admin/AdminApp'

interface Props {
  app: AdminApp
}

export default function AppCard({ app }: Props) {
  return (
    <Link to={app.to} className="group block focus-visible:outline-offset-4">
      <div className="relative aspect-card overflow-hidden border border-line bg-surface transition-colors duration-300 group-hover:border-faint">
        <WorktimePreview />
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="flex items-center gap-2 text-body font-medium tracking-tight">
          {app.name}
          <span className="size-3 -translate-x-1 text-muted opacity-0 transition duration-300 ease-glide group-hover:translate-x-0 group-hover:opacity-100">
            <ArrowRightIcon className="size-full" />
          </span>
        </h3>
        <span className="font-mono text-meta text-muted">{app.language}</span>
      </div>
      <p className="mt-1 text-body text-pretty text-muted">{app.summary}</p>
      <p className="mt-3 font-mono text-meta text-faint">
        {app.tags.join(' / ')}
      </p>
    </Link>
  )
}
