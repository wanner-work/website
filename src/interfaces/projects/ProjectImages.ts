import type ProjectImage from './ProjectImage'

export default interface ProjectImages {
  cover?: ProjectImage
  mobile?: ProjectImage
  page?: ProjectImage
  gallery: ProjectImage[]
  social?: string
}
