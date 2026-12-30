import type CareerStage from './CareerStage'

export default interface CareerPlace {
  id: string
  name: string
  href: string
  period: string
  // Years as decimals (July 2026 is 2026.5).
  from: number
  to: number
  stages: CareerStage[]
}
