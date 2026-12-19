import CopyBlock from './CopyBlock'
import SettingsRow from './SettingsRow'
import SettingsSection from './SettingsSection'

// How to connect an agent to the MCP endpoint of this app.
export default function McpSettings() {
  const url = `${window.location.origin}/mcp`

  return (
    <SettingsSection
      title="MCP"
      description="Alle Funktionen gibt es auch als MCP-Tools (Streamable HTTP): Timer, Nachtragen, Kunden und Projekte, Auswertungen und PDF-Rapporte. Nur von localhost erreichbar."
    >
      <SettingsRow label="Endpoint" stacked>
        <CopyBlock code={url} />
      </SettingsRow>
      <SettingsRow label="OpenCode" description="In opencode.json" stacked>
        <CopyBlock
          code={JSON.stringify(
            { mcp: { servers: { worktime: { type: 'remote', url } } } },
            null,
            2
          )}
        />
      </SettingsRow>
      <SettingsRow label="Claude Code" stacked>
        <CopyBlock code={`claude mcp add --transport http worktime ${url}`} />
      </SettingsRow>
    </SettingsSection>
  )
}
