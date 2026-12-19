import PROJECTS from '@/constants/PROJECTS'

export default function getStaticPaths() {
  return ['/', ...PROJECTS.items.map((project) => `/projects/${project.slug}`)]
}
