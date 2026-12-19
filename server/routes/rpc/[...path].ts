import { defineHandler } from 'nitro'
import rpc from '../../handlers/rpc'

export default defineHandler(async (event) => {
  const { matched, response } = await rpc.handle(event.req, {
    prefix: '/rpc',
    context: {}
  })

  return matched ? response : new Response('Not found', { status: 404 })
})
