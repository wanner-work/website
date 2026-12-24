import * as z from 'zod'

const userSchema = z.object({
  id: z.string(),
  name: z.string(),
  username: z.string().nullable(),
  email: z.string(),
  createdAt: z.date()
})

export default userSchema
