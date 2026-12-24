import { defineHandler } from 'nitro'
import rpc from '../../handlers/rpc'
import hasSession from '../../methods/auth/hasSession'

// The API of the admin apps. Only for a signed-in browser.
export default defineHandler(async (event) => {
  if (!(await hasSession(event.req))) {
    return Response.json(
      { json: { defined: false, code: 'UNAUTHORIZED', status: 401 } },
      { status: 401 }
    )
  }

  const { matched, response } = await rpc.handle(event.req, {
    prefix: '/rpc',
    context: {}
  })

  return matched ? response : new Response('Not found', { status: 404 })
})
