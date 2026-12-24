import auth from '../../handlers/auth'
import readApiKey from './readApiKey'

// Whether the request carries a valid, enabled API key.
export default async function hasApiKey(request: Request) {
  const key = readApiKey(request)

  if (!key) {
    return false
  }

  const result = await auth.api.verifyApiKey({ body: { key } })

  return result.valid
}
