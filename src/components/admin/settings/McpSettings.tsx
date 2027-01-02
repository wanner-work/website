import { Link } from '@tanstack/react-router'
import CopyBlock from '@/components/admin/settings/CopyBlock'
import McpSetupPrompt from '@/components/admin/settings/McpSetupPrompt'
import SettingsRow from '@/components/admin/settings/SettingsRow'
import SettingsSection from '@/components/admin/settings/SettingsSection'
import InfoTip from '@/components/admin/ui/tooltip/InfoTip'

// How to connect an agent to the MCP endpoint of the admin.
export default function McpSettings() {
  const url = `${window.location.origin}/mcp`

  return (
    <SettingsSection
      title="MCP"
      info={
        <InfoTip label="MCP">
          Every app's functions are available as MCP tools over Streamable HTTP,
          and each call needs an API key.
        </InfoTip>
      }
      action={
        <Link
          to="/admin/account"
          className="text-sm text-muted underline decoration-line underline-offset-4 transition-colors duration-200 hover:text-foreground"
        >
          Manage API keys
        </Link>
      }
    >
      <SettingsRow
        label="Setup prompt"
        info={
          <InfoTip label="Setup prompt">
            Creates a new API key and a prompt with everything an agent needs to
            connect itself. Paste it into OpenCode, Claude Code or any other
            agent. The key is shown only now; revoke it under Account.
          </InfoTip>
        }
        stacked
      >
        <McpSetupPrompt url={url} />
      </SettingsRow>
      <SettingsRow label="Endpoint" stacked>
        <CopyBlock code={url} />
      </SettingsRow>
    </SettingsSection>
  )
}
