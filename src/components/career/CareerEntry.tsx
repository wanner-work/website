import type { PointerEvent } from 'react'
import ProjectPeek from '@/components/career/ProjectPeek'
import ArrowUpRightIcon from '@/components/icons/ArrowUpRightIcon'
import PROJECTS from '@/constants/PROJECTS'
import type CareerPlace from '@/interfaces/career/CareerPlace'

interface Props {
  place: CareerPlace
  onActivate: (id: string | null) => void
}

export default function CareerEntry({ place, onActivate }: Props) {
  const project = PROJECTS.items.find(
    (item) => item.slug === place.project?.slug
  )

  // A tap keeps its highlight until the next one; a mouse lets go on leave.
  const handleLeave = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') {
      onActivate(null)
    }
  }

  return (
    <li
      data-reveal="rise"
      className="grid gap-3 border-t border-line py-8 sm:grid-cols-8 sm:gap-6"
      onPointerEnter={() => onActivate(place.id)}
      onPointerLeave={handleLeave}
      onFocus={() => onActivate(place.id)}
      onBlur={() => onActivate(null)}
    >
      <p className="font-mono text-meta text-muted tabular-nums sm:col-span-2 sm:pt-0.5">
        {place.period}
      </p>
      <div className="sm:col-span-6">
        <h3 className="text-body font-medium">
          <a
            href={place.href}
            target="_blank"
            rel="noreferrer"
            className="group/place inline-flex items-center gap-1"
          >
            <span className="relative after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-glide group-hover/place:after:origin-left group-hover/place:after:scale-x-100">
              {place.name}
            </span>
            <span className="size-2.5 text-muted transition duration-300 ease-glide group-hover/place:translate-x-px group-hover/place:-translate-y-px group-hover/place:text-foreground">
              <ArrowUpRightIcon className="size-full" />
            </span>
          </a>
        </h3>
        <p className="relative mt-1 max-w-prose text-body text-pretty text-muted">
          {place.summary}
          {place.project && project ? (
            <>
              {' '}
              {place.project.before} <ProjectPeek project={project} />
              {place.project.after}
            </>
          ) : null}
        </p>
      </div>
    </li>
  )
}
