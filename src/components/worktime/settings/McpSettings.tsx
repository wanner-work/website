import { Link } from '@tanstack/react-router'
import CopyBlock from '@/components/admin/settings/CopyBlock'
import SettingsRow from '@/components/admin/settings/SettingsRow'
import SettingsSection from '@/components/admin/settings/SettingsSection'

// How to connect an agent to the MCP endpoint of this app.
export default function McpSettings() {
  const url = `${window.location.origin}/mcp`

  return (
    <SettingsSection
      title="MCP"
      description="Alle Funktionen gibt es auch als MCP-Tools (Streamable HTTP): Timer, Nachtragen, Kunden und Projekte, Auswertungen und PDF-Rapporte. Jeder Aufruf braucht einen API-Key."
      action={
        <Link
          to="/admin/account"
          className="text-sm text-muted underline decoration-line underline-offset-4 transition-colors duration-200 hover:text-foreground"
        >
          API-Keys verwalten
        </Link>
      }
    >
      <SettingsRow label="Endpoint" stacked>
        <CopyBlock code={url} />
      </SettingsRow>
      <SettingsRow label="OpenCode" description="In opencode.json" stacked>
        <CopyBlock
          code={JSON.stringify(
            {
              mcp: {
                servers: {
                  worktime: {
                    type: 'remote',
                    url,
                    oauth: false,
                    headers: { 'x-api-key': '<API-Key>' }
                  }
                }
              }
            },
            null,
            2
          )}
        />
      </SettingsRow>
      <SettingsRow label="Claude Code" stacked>
        <CopyBlock
          code={`claude mcp add --transport http worktime ${url} --header "x-api-key: <API-Key>"`}
        />
      </SettingsRow>
    </SettingsSection>
  )
}
