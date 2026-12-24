import { createMcpHandler, McpServer } from '@modelcontextprotocol/server'
import { SmartCoercionHandlerPlugin } from '@orpc/json-schema'
import { McpRegistrar } from '@orpc/mcp'
import { onError } from '@orpc/server'
import { ZodToJsonSchemaConverter } from '@orpc/zod'
import MCP from '../constants/MCP'
import type CurrentUser from '../interfaces/CurrentUser'
import router from '../router'

const converters = [new ZodToJsonSchemaConverter()]

// Accounts are managed only in the admin; agents can only list users.
const tools = { ...router, users: { list: router.users.list } }

const registrar = new McpRegistrar(tools, {
  converters,
  plugins: [new SmartCoercionHandlerPlugin({ converters })],
  clientInterceptors: [
    onError((error) => {
      console.error('[mcp]', error)
    })
  ]
})

// A fresh server per request with the same tools as the RPC router, acting
// as the owner of the API key (server/routes/mcp.ts).
const mcp = createMcpHandler(
  async ({ authInfo }) => {
    const user = authInfo?.extra?.user as CurrentUser | undefined

    if (!user) {
      throw new Error('MCP request without a user.')
    }

    const server = new McpServer(
      { name: MCP.name, title: MCP.title, version: MCP.version },
      { instructions: MCP.instructions }
    )

    await registrar.register(server, { context: { user } })

    return server
  },
  {
    onerror: (error) => {
      console.error('[mcp]', error)
    }
  }
)

export default mcp
