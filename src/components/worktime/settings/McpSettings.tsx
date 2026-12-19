import Card from '@/components/worktime/ui/Card'
import CardHeader from '@/components/worktime/ui/CardHeader'
import CopyBlock from './CopyBlock'

// How to connect an agent to the MCP endpoint of this app.
export default function McpSettings() {
  const url = `${window.location.origin}/mcp`
  const snippets = [
    {
      label: 'OpenCode (opencode.json)',
      code: JSON.stringify(
        { mcp: { servers: { worktime: { type: 'remote', url } } } },
        null,
        2
      )
    },
    {
      label: 'Claude Code',
      code: `claude mcp add --transport http worktime ${url}`
    }
  ]

  return (
    <Card>
      <CardHeader title="MCP" />
      <p className="mb-4 text-sm text-muted">
        Alle Funktionen der App gibt es auch als MCP-Tools (Streamable HTTP):
        Timer starten und stoppen, Zeit nachtragen, Kunden und Projekte
        verwalten, Auswertungen und PDF-Rapporte. Nur von localhost erreichbar.
      </p>
      <div className="flex flex-col gap-3">
        <CopyBlock label="Endpoint" code={url} />
        {snippets.map((snippet) => (
          <CopyBlock key={snippet.label} {...snippet} />
        ))}
      </div>
    </Card>
  )
}
