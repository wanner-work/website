import auth from '../../handlers/auth'

// Whether the request comes from a signed-in browser (session cookie).
export default async function hasSession(request: Request) {
  const session = await auth.api.getSession({ headers: request.headers })

  return Boolean(session)
}
