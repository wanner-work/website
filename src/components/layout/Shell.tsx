import { useBind } from '@anaarsonist/ruido/react'
import { Outlet } from '@tanstack/react-router'
import useTimerTitle from '@/hooks/useTimerTitle'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

// The app frame from the reference: a large rounded panel floating on the
// glowing backdrop, an icon rail on the left and the page on the right.
export default function Shell() {
  useBind()
  useTimerTitle()

  return (
    <div className="mx-auto flex min-h-dvh max-w-page flex-col p-0 md:p-5 lg:p-8">
      <div className="flex flex-1 flex-col overflow-hidden bg-panel shadow-2xl shadow-black/30 md:rounded-shell md:border md:border-line">
        <Topbar />
        <div className="flex flex-1 gap-2 md:pl-4">
          <Sidebar />
          <main className="min-w-0 flex-1 px-5 pt-6 pb-28 md:pr-8 md:pb-8 md:pl-2">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}
