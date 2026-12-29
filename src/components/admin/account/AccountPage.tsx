import { useEffect } from 'react'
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
    <div className="flex flex-col gap-10 px-4 py-8 md:px-6 md:py-10">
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
    </div>
  )
}
