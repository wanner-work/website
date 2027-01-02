import { useEffect } from 'react'
import Page from '@/components/admin/ui/Page'
import PageHeader from '@/components/admin/ui/PageHeader'
import InfoTip from '@/components/admin/ui/tooltip/InfoTip'
import SITE from '@/constants/SITE'
import ApiKeySettings from './ApiKeySettings'
import PasskeySettings from './PasskeySettings'
import PasswordSettings from './PasswordSettings'
import ProfileSettings from './ProfileSettings'

export default function AccountPage() {
  useEffect(() => {
    document.title = `Account · ${SITE.name}`
  }, [])

  return (
    <Page>
      <PageHeader
        title="Account"
        info={
          <InfoTip label="Account">
            Your own account: profile, password, passkeys and the API keys of
            your agents. Other people are managed in the Users app.
          </InfoTip>
        }
      />
      <div className="border-b border-line">
        <ProfileSettings />
        <PasswordSettings />
        <PasskeySettings />
        <ApiKeySettings />
      </div>
    </Page>
  )
}
