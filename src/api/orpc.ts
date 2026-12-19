import { createTanstackQueryUtils } from '@orpc/tanstack-query'
import client from './client'

// TanStack Query options and keys for every procedure.
const orpc = createTanstackQueryUtils(client)

export default orpc
