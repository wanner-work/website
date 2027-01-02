import * as z from 'zod'
import PALETTE from '@/constants/clients/PALETTE'
import type ProjectColor from '@/types/clients/ProjectColor'

const colorSchema = z
  .enum(Object.keys(PALETTE) as [ProjectColor, ...ProjectColor[]])
  .describe('Project colour from the curated palette.')

export default colorSchema
