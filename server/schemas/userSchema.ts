import * as z from 'zod'

const userSchema = z.object({
  id: z.string(),
  name: z.string(),
  username: z.string().nullable(),
  email: z.string(),
  createdAt: z.date(),
  role: z.enum(['admin', 'normal']).optional(),
  apps: z.array(z.string()).optional()
})

export default userSchema
