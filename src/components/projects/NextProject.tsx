import { Link } from '@tanstack/react-router'
import ArrowRightIcon from '@/components/icons/ArrowRightIcon'
import type Project from '@/interfaces/projects/Project'

interface Props {
  project: Project
}

export default function NextProject({ project }: Props) {
  return (
    <Link
      to="/projects/$slug"
      params={{ slug: project.slug }}
      className="group relative block overflow-hidden border-t border-line px-4 py-12 md:px-6 md:py-16"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-surface clip-slash-out transition-all duration-700 ease-snap group-hover:clip-slash-in group-focus-visible:clip-slash-in motion-reduce:transition-none"
      />
      <span className="relative flex items-end justify-between gap-6">
        <span>
          <span className="block font-mono text-meta text-muted">
            Next project
          </span>
          <span className="mt-2 block text-display font-medium">
            {project.name}
          </span>
        </span>
        <span className="mb-2 size-6 shrink-0 transition-transform duration-500 ease-glide group-hover:translate-x-1 md:size-8">
          <ArrowRightIcon className="size-full" />
        </span>
      </span>
    </Link>
  )
}
