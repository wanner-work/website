// The API key of an MCP client: `x-api-key: <key>` or
// `Authorization: Bearer <key>`.
export default function readApiKey(request: Request) {
  const header = request.headers.get('x-api-key')

  if (header) {
    return header.trim()
  }

  const authorization = request.headers.get('authorization') ?? ''
  const match = /^Bearer\s+(.+)$/i.exec(authorization)

  return match?.[1]?.trim()
}
