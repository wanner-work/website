import PROJECTS from '@/constants/PROJECTS'

export default function getProject(slug: string) {
  return PROJECTS.items.find((project) => project.slug === slug)
}
