import { useEffect } from 'react'
import AppCard from '@/components/admin/AppCard'
import Empty from '@/components/admin/ui/Empty'
import Hatch from '@/components/brand/Hatch'
import SITE from '@/constants/SITE'
import useApps from '@/hooks/admin/useApps'

export default function AppsPage() {
  const { apps } = useApps()
  useEffect(() => {
    document.title = `Workspace · ${SITE.name}`
  }, [])

  return (
    <>
      <header className="px-4 pt-14 pb-12 md:px-6 md:pt-20 md:pb-16">
        <h1 className="text-display font-medium text-balance motion-safe:animate-rise-quick md:text-title">
          Workspace
        </h1>
      </header>
      <div className="h-10 border-y border-line">
        <Hatch />
      </div>
      <section
        aria-labelledby="apps-title"
        className="flex-1 px-4 py-14 md:px-6 md:py-20"
      >
        <div className="mb-8 flex items-baseline justify-between gap-4 md:mb-10">
          <h2 id="apps-title" className="text-body font-medium">
            Your apps
          </h2>
          <p className="font-mono text-meta text-muted tabular-nums">
            {apps.length} live
          </p>
        </div>
        <ul className="grid gap-x-6 gap-y-14 md:grid-cols-2 md:gap-y-16">
          {apps.map((app) => (
            <li key={app.id}>
              <AppCard app={app} />
            </li>
          ))}
        </ul>
        {!apps.length && (
          <Empty title="No apps available. Ask an admin for access." />
        )}
      </section>
    </>
  )
}
