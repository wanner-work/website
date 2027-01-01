import { Link, useRouterState } from '@tanstack/react-router'
import { Settings, UserRound } from 'lucide-react'
import LoadingBar from '@/components/admin/LoadingBar'
import Tooltip from '@/components/admin/ui/tooltip/Tooltip'
import Logo from '@/components/brand/Logo'
import APP_VIEWS from '@/constants/admin/APP_VIEWS'
import APPS from '@/constants/APPS'
import useApps from '@/hooks/admin/useApps'

export default function AdminHeader() {
  const { apps } = useApps()
  const pathname = useRouterState({
    select: (state) => state.location.pathname
  })
  const app = APPS.items.find((item) => pathname.startsWith(item.to))
  const signedIn = pathname !== '/admin/login'
  const overview = pathname === '/admin' || pathname === '/admin/'
  const link =
    'text-muted transition-colors duration-200 hover:text-foreground data-[status=active]:text-foreground'

  return (
    <header className="relative flex h-14 shrink-0 items-center justify-between gap-2 border-b border-line px-4 sm:gap-4 md:px-6">
      <nav
        aria-label="Breadcrumb"
        className="flex min-w-0 items-center gap-2.5 text-sm"
      >
        <Link
          to={overview ? '/' : '/admin'}
          aria-label={overview ? 'wanner.work' : 'Apps'}
          className="group/home flex shrink-0 items-center gap-2.5 font-medium tracking-tight"
        >
          <span className="w-6 transition-transform duration-500 ease-glide group-hover/home:-translate-x-px group-hover/home:-translate-y-0.5">
            <Logo />
          </span>
          <span className="hidden sm:inline">wanner.work</span>
        </Link>
        <span aria-hidden="true" className="hidden text-faint sm:inline">
          /
        </span>
        <Link
          to="/admin"
          activeOptions={{ exact: true }}
          className={`hidden sm:inline ${link}`}
        >
          Admin
        </Link>
        {app && (
          <>
            <span aria-hidden="true" className="hidden text-faint sm:inline">
              /
            </span>
            <Link to={app.to} className="truncate text-foreground">
              {app.name}
            </Link>
          </>
        )}
      </nav>
      <div className="flex shrink-0 items-center gap-3 text-sm sm:gap-5">
        {signedIn && (
          <>
            {apps.map((item) => {
              const Indicator = APP_VIEWS[item.id].indicator
              return Indicator ? <Indicator key={item.id} /> : null
            })}
            <div className="flex items-center">
              <Tooltip content="Settings">
                <Link
                  to="/admin/settings"
                  aria-label="Settings"
                  className={`flex size-11 items-center justify-center ${link}`}
                >
                  <Settings className="size-4" />
                </Link>
              </Tooltip>
              <Tooltip content="Account">
                <Link
                  to="/admin/account"
                  aria-label="Account"
                  className={`flex size-11 items-center justify-center ${link}`}
                >
                  <UserRound className="size-4" />
                </Link>
              </Tooltip>
            </div>
          </>
        )}
      </div>
      <LoadingBar />
    </header>
  )
}
