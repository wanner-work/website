import ProjectCard from '@/components/projects/ProjectCard'
import PROJECTS from '@/constants/PROJECTS'

export default function WorkSection() {
  const years = PROJECTS.items.map((project) => project.year)

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="scroll-mt-4 px-4 py-14 md:px-6 md:py-20"
    >
      <div className="mb-8 flex items-baseline justify-between gap-4 md:mb-10">
        <h2 id="work-title" className="text-body font-medium">
          Selected work
        </h2>
        <p className="font-mono text-meta text-muted tabular-nums">
          {Math.min(...years)}–{Math.max(...years)}
        </p>
      </div>
      <ul className="grid gap-x-6 gap-y-14 md:grid-cols-2 md:gap-y-16">
        {PROJECTS.items.map((project, index) => (
          <li
            key={project.slug}
            data-reveal="rise"
            data-reveal-step={index % 2}
          >
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </section>
  )
}
