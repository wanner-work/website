import { Outlet } from '@tanstack/react-router'
import { useEffect } from 'react'
import Page from '@/components/admin/ui/Page'
import useTimerTitle from '@/hooks/worktime/useTimerTitle'
import Navigation from './Navigation'

// Worktime inside the admin frame: a tab bar in the style of the website's
// header and the page below it.
export default function Shell() {
  useTimerTitle()

  useEffect(() => {
    // Worktime is German; the rest of wanner.work is English.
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
