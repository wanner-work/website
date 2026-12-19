import * as z from 'zod'
import PALETTE from '@/constants/PALETTE'
import type ProjectColor from '@/types/ProjectColor'

const colorSchema = z
  .enum(Object.keys(PALETTE) as [ProjectColor, ...ProjectColor[]])
  .describe('Project colour from the curated palette.')

export default colorSchema
