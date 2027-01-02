import { useEffect } from 'react'
import Page from '@/components/admin/ui/Page'
import PageHeader from '@/components/admin/ui/PageHeader'
import SITE from '@/constants/SITE'
import McpSettings from './McpSettings'
import SoundSettings from './SoundSettings'

// The global preferences of the admin: sounds per browser and the MCP
// connection. App-specific settings stay in their app.
export default function AdminSettingsPage() {
  useEffect(() => {
    document.title = `Settings · ${SITE.name}`
  }, [])

  return (
    <Page>
      <PageHeader title="Settings" />
      <div className="border-b border-line">
        <SoundSettings />
        <McpSettings />
      </div>
    </Page>
  )
}
