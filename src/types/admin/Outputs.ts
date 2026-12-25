import type { InferClientOutputs } from '@orpc/client'
import type client from '@/api/client'

type Outputs = InferClientOutputs<typeof client>

export type { Outputs as default }
