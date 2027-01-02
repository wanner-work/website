import { Outlet } from '@tanstack/react-router'
import { useEffect } from 'react'
import Page from '@/components/admin/ui/Page'
import SITE from '@/constants/SITE'
import Navigation from './Navigation'

// Invoices inside the admin frame: the tab bar and the page below it.
export default function Shell() {
  useEffect(() => {
    document.title = `Invoices · ${SITE.name}`
    document.documentElement.lang = 'de-CH'

    return () => {
      document.documentElement.lang = 'en'
    }
  }, [])

  return (
    <div className="flex flex-1 flex-col">
      <Navigation />
      <Page>
        <Outlet />
      </Page>
    </div>
  )
}
