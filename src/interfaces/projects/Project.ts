import type ProjectImages from './ProjectImages'
import type ProjectLink from './ProjectLink'

export default interface Project {
  slug: string
  name: string
  year: number
  kind: string
  summary: string
  description: string[]
  highlights: string[]
  stack: string[]
  internal: boolean
  links: ProjectLink[]
  images: ProjectImages
}
