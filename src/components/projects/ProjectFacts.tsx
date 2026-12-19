import ExternalLink from '@/components/layout/ExternalLink'
import type Project from '@/interfaces/projects/Project'

interface Props {
  project: Project
}

export default function ProjectFacts({ project }: Props) {
  return (
    <dl className="grid grid-cols-2 border-t border-line font-mono text-meta md:grid-cols-4">
      <div className="border-r border-b border-line px-4 py-4 md:border-b-0 md:px-6">
        <dt className="text-faint">Year</dt>
        <dd className="mt-1 tabular-nums">{project.year}</dd>
      </div>
      <div className="border-b border-line px-4 py-4 md:border-r md:border-b-0 md:px-6">
        <dt className="text-faint">Type</dt>
        <dd className="mt-1">{project.kind}</dd>
      </div>
      <div className="border-r border-line px-4 py-4 md:px-6">
        <dt className="text-faint">Stack</dt>
        <dd className="mt-1">
          {project.stack.length > 0 ? project.stack.join(', ') : 'Soon'}
        </dd>
      </div>
      <div className="px-4 py-4 md:px-6">
        <dt className="text-faint">Links</dt>
        <dd className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
          {project.links.length > 0
            ? project.links.map((link) => (
                <ExternalLink key={link.href} href={link.href}>
                  {link.label}
                </ExternalLink>
              ))
            : 'Private'}
        </dd>
      </div>
    </dl>
  )
}
