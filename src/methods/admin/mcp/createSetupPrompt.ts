interface Options {
  url: string
  key: string
}

// The prompt that lets an agent connect itself to the MCP endpoint: where
// it is, how to authenticate, and the commands of the common clients.
export default function createSetupPrompt({ url, key }: Options) {
  return `Connect yourself to my MCP server "wanner-work".

- Transport: Streamable HTTP (a remote MCP server)
- URL: ${url}
- Authentication: send the header "x-api-key: ${key}" with every request. No OAuth.
- The server offers the tools of all wanner.work admin apps (e.g. Clients: clients and their projects; Worktime: timer, entries, reports and PDF reports; Invoices: invoices with a Swiss QR-bill as PDF). They act as my account.

Add the server to the MCP configuration of the client you are running in, for my user (global), not for a project:
- OpenCode: opencode mcp add wanner-work --global --url ${url} --header 'x-api-key=${key}' (or in ~/.config/opencode/opencode.json under mcp.servers: { "wanner-work": { "type": "remote", "url": "${url}", "oauth": false, "headers": { "x-api-key": "${key}" } } })
- Claude Code: claude mcp add --scope user --transport http wanner-work ${url} --header "x-api-key: ${key}"
- Any other client: use the URL and the header above.

The key is a secret: never commit it to a repository or paste it into project files. Afterwards, list the tools of "wanner-work" to confirm the connection works and tell me which ones you see.`
}
