import { useBind } from '@anaarsonist/ruido/react'
import { QueryClientProvider } from '@tanstack/react-query'
import { useEffect } from 'react'
import queryClient from '@/api/queryClient'
import AdminHeader from '@/components/admin/AdminHeader'
import AppOutlet from '@/components/admin/AppOutlet'
import ToastProvider from '@/components/admin/toast/ToastProvider'
import applySoundSettings from '@/methods/admin/sound/applySoundSettings'
import loadSoundSettings from '@/methods/admin/sound/loadSoundSettings'

// The frame of the admin area: the page column of the website with its own
// header. Everything below /admin renders on the client only. Interaction
// sounds are global to the admin and stored per browser.
export default function AdminLayout() {
  useBind()

  useEffect(() => {
    applySoundSettings(loadSoundSettings())
  }, [])

  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <div className="mx-auto flex min-h-dvh w-full max-w-page flex-col border-line wide:border-x">
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-foreground focus:px-3 focus:py-2 focus:text-sm focus:text-background"
          >
            Skip to content
          </a>
          <AdminHeader />
          <main id="content" className="flex flex-1 flex-col">
            <AppOutlet />
          </main>
        </div>
      </ToastProvider>
    </QueryClientProvider>
  )
}
