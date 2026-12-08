import PROJECTS from '@/constants/PROJECTS'

export default function getNextProject(slug: string) {
  const index = PROJECTS.items.findIndex((project) => project.slug === slug)

  return PROJECTS.items[(index + 1) % PROJECTS.items.length]
}
