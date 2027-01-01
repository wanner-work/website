import { Link, useParams } from '@tanstack/react-router'
import ArrowLeftIcon from '@/components/icons/ArrowLeftIcon'
import NotFoundPage from '@/components/layout/NotFoundPage'
import NextProject from '@/components/projects/NextProject'
import ProjectFacts from '@/components/projects/ProjectFacts'
import ProjectFrame from '@/components/projects/ProjectFrame'
import ProjectGallery from '@/components/projects/ProjectGallery'
import getNextProject from '@/methods/projects/getNextProject'
import getProject from '@/methods/projects/getProject'

export default function ProjectPage() {
  const { slug } = useParams({ from: '/_site/projects/$slug' })
  const project = getProject(slug)

  if (!project) {
    return <NotFoundPage />
  }

  return (
    <article>
      <header className="px-4 pt-8 pb-12 md:px-6 md:pt-10 md:pb-16">
        <Link
          to="/"
          hash="work"
          className="group/back inline-flex items-center gap-2 font-mono text-meta text-muted transition-colors duration-200 hover:text-foreground"
        >
          <span className="size-3 transition-transform duration-300 ease-glide group-hover/back:-translate-x-0.5">
            <ArrowLeftIcon className="size-full" />
          </span>
          All work
        </Link>
        <h1 className="mt-14 text-display font-medium text-balance motion-safe:animate-rise-quick md:mt-20 md:text-title">
          {project.name}
        </h1>
        <p className="mt-5 max-w-xl text-lead text-pretty text-muted motion-safe:animate-rise-quick-late">
          {project.summary}
        </p>
      </header>
      <ProjectFacts project={project} />
      <ProjectFrame project={project} size="cover" />
      <section className="grid gap-6 border-t border-line px-4 py-14 md:grid-cols-12 md:px-6 md:py-20">
        <h2 className="text-body font-medium md:col-span-4">About</h2>
        <div className="space-y-5 text-copy text-pretty md:col-span-8 md:max-w-2xl">
          {project.description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>
      {project.highlights.length > 0 ? (
        <section className="grid gap-6 border-t border-line px-4 py-14 md:grid-cols-12 md:px-6 md:py-20">
          <h2 className="text-body font-medium md:col-span-4">Highlights</h2>
          <ol className="border-t border-line md:col-span-8">
            {project.highlights.map((highlight, index) => (
              <li
                key={highlight}
                data-reveal="rise"
                data-reveal-step={Math.min(index, 5)}
                className="flex items-baseline gap-6 border-b border-line py-3.5 text-body"
              >
                <span className="font-mono text-meta text-faint tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {highlight}
              </li>
            ))}
          </ol>
        </section>
      ) : null}
      <ProjectGallery project={project} />
      <NextProject project={getNextProject(project.slug)} />
    </article>
  )
}
