import * as z from 'zod'

const reactionKindSchema = z.enum(['cheer', 'together', 'clap'])

export default reactionKindSchema
