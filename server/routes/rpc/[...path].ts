import { defineHandler } from 'nitro'
import rpc from '../../handlers/rpc'
import findSessionUser from '../../methods/auth/findSessionUser'

// The API of the admin apps. Only for a signed-in browser.
export default defineHandler(async (event) => {
  const user = await findSessionUser(event.req)

  if (!user) {
    return Response.json(
      { json: { defined: false, code: 'UNAUTHORIZED', status: 401 } },
      { status: 401 }
    )
  }

  const { matched, response } = await rpc.handle(event.req, {
    prefix: '/rpc',
    context: { user }
  })

  return matched ? response : new Response('Not found', { status: 404 })
})
