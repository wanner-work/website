import { Link } from '@tanstack/react-router'
import ArrowRightIcon from '@/components/icons/ArrowRightIcon'
import type Project from '@/interfaces/projects/Project'

interface Props {
  project: Project
}

// A link to a project that lifts its cover out of the text on hover. The
// cover is placed by the nearest positioned ancestor (the paragraph), so it
// stays inside the column wherever the link wraps.
export default function ProjectPeek({ project }: Props) {
  const cover = project.images.cover

  return (
    <Link
      to="/projects/$slug"
      params={{ slug: project.slug }}
      className="group/peek inline-flex items-baseline gap-1 font-medium text-foreground"
    >
      <span className="relative after:absolute after:inset-x-0 after:-bottom-px after:h-px after:bg-line after:transition-colors after:duration-300 group-hover/peek:after:bg-current">
        {project.name}
      </span>
      <span className="size-2.5 self-center transition-transform duration-300 ease-glide group-hover/peek:translate-x-0.5">
        <ArrowRightIcon className="size-full" />
      </span>
      {cover ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-full z-10 mb-3 w-72 translate-y-2 rotate-2 border border-line bg-background p-1.5 opacity-0 transition duration-500 ease-glide group-hover/peek:translate-y-0 group-hover/peek:rotate-0 group-hover/peek:opacity-100 group-focus-visible/peek:translate-y-0 group-focus-visible/peek:rotate-0 group-focus-visible/peek:opacity-100 motion-reduce:transition-none pointer-coarse:hidden"
        >
          <span className="block aspect-card overflow-hidden bg-surface">
            <img
              src={cover.src}
              alt=""
              width={cover.width}
              height={cover.height}
              loading="lazy"
              decoding="async"
              className="size-full object-cover object-left-top"
            />
          </span>
          <span className="flex justify-between gap-4 px-0.5 pt-1.5 font-mono text-note font-normal text-muted">
            <span>{project.kind}</span>
            <span className="tabular-nums">{project.year}</span>
          </span>
        </span>
      ) : null}
    </Link>
  )
}
