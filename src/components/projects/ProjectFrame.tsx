import InternalPlaceholder from '@/components/projects/InternalPlaceholder'
import type Project from '@/interfaces/projects/Project'

interface Props {
  project: Project
  size: 'card' | 'cover'
}

export default function ProjectFrame({ project, size }: Props) {
  const cover = project.images.cover

  return (
    <div
      className={
        size === 'card'
          ? 'relative aspect-card overflow-hidden border border-line bg-surface'
          : 'relative aspect-card overflow-hidden bg-surface md:aspect-hero'
      }
    >
      {cover ? (
        <img
          src={cover.src}
          alt={cover.alt}
          width={cover.width}
          height={cover.height}
          loading={size === 'cover' ? 'eager' : 'lazy'}
          fetchPriority={size === 'cover' ? 'high' : 'auto'}
          decoding="async"
          className={
            size === 'card'
              ? 'absolute top-6 left-6 w-full max-w-none outline-1 outline-line transition-transform duration-700 ease-glide group-hover:-translate-x-1 group-hover:-translate-y-2 md:top-9 md:left-9'
              : 'absolute top-8 left-8 w-full max-w-none outline-1 outline-line md:top-16 md:left-16 lg:top-20 lg:left-20'
          }
        />
      ) : (
        <InternalPlaceholder />
      )}
    </div>
  )
}
