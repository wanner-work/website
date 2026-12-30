import type CareerProject from './CareerProject'
import type CareerStage from './CareerStage'

export default interface CareerPlace {
  id: string
  name: string
  href: string
  period: string
  // Years as decimals (July 2026 is 2026.5), for the timeline.
  from: number
  to: number
  summary: string
  // Sections of the bar on the timeline; one bar without them.
  stages?: CareerStage[]
  project?: CareerProject
}
