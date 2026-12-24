import { useEffect } from 'react'
import SITE from '@/constants/SITE'
import ApiKeySettings from './ApiKeySettings'
import PasskeySettings from './PasskeySettings'
import ProfileSettings from './ProfileSettings'
import UserSettings from './UserSettings'

export default function AccountPage() {
  useEffect(() => {
    document.title = `Account · ${SITE.name}`
  }, [])

  return (
    <>
      <header className="px-4 pt-14 pb-12 md:px-6 md:pt-20 md:pb-16">
        <p className="font-mono text-meta text-muted">Admin</p>
        <h1 className="mt-4 text-display font-medium text-balance motion-safe:animate-rise md:text-title">
          Account
        </h1>
        <p className="mt-5 max-w-xl text-lead text-pretty text-muted motion-safe:animate-rise-late">
          Sign-in, passkeys, users and the API keys of agents.
        </p>
      </header>
      <div className="border-b border-line px-4 md:px-6">
        <ProfileSettings />
        <PasskeySettings />
        <UserSettings />
        <ApiKeySettings />
      </div>
    </>
  )
}
