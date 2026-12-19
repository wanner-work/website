import { Link } from '@tanstack/react-router'
import ArrowRightIcon from '@/components/icons/ArrowRightIcon'
import ProjectFrame from '@/components/projects/ProjectFrame'
import type Project from '@/interfaces/projects/Project'

interface Props {
  project: Project
}

export default function ProjectCard({ project }: Props) {
  return (
    <Link
      to="/projects/$slug"
      params={{ slug: project.slug }}
      className="group block focus-visible:outline-offset-4"
    >
      <ProjectFrame project={project} size="card" />
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="flex items-center gap-2 text-body font-medium tracking-tight">
          {project.name}
          <span className="size-3 -translate-x-1 text-muted opacity-0 transition duration-300 ease-glide group-hover:translate-x-0 group-hover:opacity-100">
            <ArrowRightIcon className="size-full" />
          </span>
        </h3>
        <span className="font-mono text-meta text-muted tabular-nums">
          {project.year}
        </span>
      </div>
      <p className="mt-1 text-body text-pretty text-muted">{project.summary}</p>
      <p className="mt-3 font-mono text-meta text-faint">
        {project.stack.length > 0 ? project.stack.join(' / ') : project.kind}
      </p>
    </Link>
  )
}
