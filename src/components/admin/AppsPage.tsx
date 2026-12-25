import { useEffect } from 'react'
import authClient from '@/api/authClient'
import AppCard from '@/components/admin/AppCard'
import ComingSoonCard from '@/components/admin/ComingSoonCard'
import Hatch from '@/components/brand/Hatch'
import APPS from '@/constants/APPS'
import SITE from '@/constants/SITE'

export default function AppsPage() {
  const session = authClient.useSession()
  const user = session.data?.user

  useEffect(() => {
    document.title = `Admin · ${SITE.name}`
  }, [])

  return (
    <>
      <header className="px-4 pt-14 pb-12 md:px-6 md:pt-20 md:pb-16">
        <p className="font-mono text-meta text-muted">Admin</p>
        <h1 className="mt-4 text-display font-medium text-balance motion-safe:animate-rise md:text-title">
          Apps
        </h1>
        <p className="mt-5 max-w-xl text-lead text-pretty text-muted motion-safe:animate-rise-late">
          The tools behind wanner.work. Pick one to open it.
        </p>
      </header>
      <dl className="grid grid-cols-2 border-t border-line font-mono text-meta md:grid-cols-4">
        <div className="border-r border-b border-line px-4 py-4 md:border-b-0 md:px-6">
          <dt className="text-faint">Apps</dt>
          <dd className="mt-1 tabular-nums">{APPS.items.length}</dd>
        </div>
        <div className="border-b border-line px-4 py-4 md:border-r md:border-b-0 md:px-6">
          <dt className="text-faint">Access</dt>
          <dd className="mt-1 truncate">
            {user ? `Signed in as ${user.name}` : 'Signed in'}
          </dd>
        </div>
        <div className="border-r border-line px-4 py-4 md:px-6">
          <dt className="text-faint">API</dt>
          <dd className="mt-1">/rpc, /mcp</dd>
        </div>
        <div className="px-4 py-4 md:px-6">
          <dt className="text-faint">Owner</dt>
          <dd className="mt-1">{SITE.author}</dd>
        </div>
      </dl>
      <div className="h-10 border-y border-line">
        <Hatch />
      </div>
      <section
        aria-labelledby="apps-title"
        className="flex-1 px-4 py-14 md:px-6 md:py-20"
      >
        <div className="mb-8 flex items-baseline justify-between gap-4 md:mb-10">
          <h2 id="apps-title" className="text-body font-medium">
            All apps
          </h2>
          <p className="font-mono text-meta text-muted tabular-nums">
            {APPS.items.length} live
          </p>
        </div>
        <ul className="grid gap-x-6 gap-y-14 md:grid-cols-2 md:gap-y-16">
          {APPS.items.map((app) => (
            <li key={app.id}>
              <AppCard app={app} />
            </li>
          ))}
          <li>
            <ComingSoonCard />
          </li>
        </ul>
      </section>
    </>
  )
}
