import * as z from 'zod'
import APPS from '@/constants/APPS'

const accessSchema = z.object({
  role: z.enum(['admin', 'normal']),
  apps: z
    .array(
      z
        .string()
        .refine((id) =>
          APPS.items.some((app) => app.id === id && id !== 'users')
        )
    )
    .transform((apps) => [...new Set(apps)])
})

export default accessSchema
