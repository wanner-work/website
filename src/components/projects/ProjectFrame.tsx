import InternalPlaceholder from '@/components/projects/InternalPlaceholder'
import ProjectScreenshot from '@/components/projects/ProjectScreenshot'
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
        <ProjectScreenshot image={cover} eager={size === 'cover'} />
      ) : (
        <InternalPlaceholder />
      )}
    </div>
  )
}
