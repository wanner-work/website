import { createMcpHandler, McpServer } from '@modelcontextprotocol/server'
import { SmartCoercionHandlerPlugin } from '@orpc/json-schema'
import { McpRegistrar } from '@orpc/mcp'
import { onError } from '@orpc/server'
import { ZodToJsonSchemaConverter } from '@orpc/zod'
import MCP from '../constants/MCP'
import router from '../router'

const converters = [new ZodToJsonSchemaConverter()]

const registrar = new McpRegistrar(router, {
  converters,
  plugins: [new SmartCoercionHandlerPlugin({ converters })],
  clientInterceptors: [
    onError((error) => {
      console.error('[mcp]', error)
    })
  ]
})

// A fresh server per request with the same tools as the RPC router.
const mcp = createMcpHandler(
  async () => {
    const server = new McpServer(
      { name: MCP.name, title: MCP.title, version: MCP.version },
      { instructions: MCP.instructions }
    )

    await registrar.register(server, { context: {} })

    return server
  },
  {
    onerror: (error) => {
      console.error('[mcp]', error)
    }
  }
)

export default mcp
