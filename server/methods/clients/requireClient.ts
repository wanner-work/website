import { ORPCError } from '@orpc/server'
import type Executor from '../../types/Executor'
import findClients from './findClients'

// The client, archived or not, or NOT_FOUND.
export default async function requireClient(executor: Executor, id: string) {
  const [client] = await findClients(executor, {
    ids: [id],
    includeArchived: true
  })

  if (!client) {
    throw new ORPCError('NOT_FOUND', { message: 'Kunde nicht gefunden.' })
  }

  return client
}
