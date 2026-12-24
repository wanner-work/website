import { useBind } from '@anaarsonist/ruido/react'
import { Outlet } from '@tanstack/react-router'
import { useEffect } from 'react'
import useTimerTitle from '@/hooks/worktime/useTimerTitle'
import applySoundSettings from '@/methods/worktime/sound/applySoundSettings'
import loadSoundSettings from '@/methods/worktime/sound/loadSoundSettings'
import Navigation from './Navigation'

// Worktime inside the admin frame: a tab bar in the style of the website's
// header and the page below it.
export default function Shell() {
  useBind()
  useTimerTitle()

  useEffect(() => {
    applySoundSettings(loadSoundSettings())

    // Worktime is German; the rest of wanner.work is English.
    document.documentElement.lang = 'de-CH'

    return () => {
      document.documentElement.lang = 'en'
    }
  }, [])

  return (
    <div className="flex flex-1 flex-col">
      <Navigation />
      <div className="min-w-0 flex-1 px-4 py-8 md:px-6 md:py-10">
        <Outlet />
      </div>
    </div>
  )
}
