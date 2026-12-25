import { useEffect } from 'react'
import AppCard from '@/components/admin/AppCard'
import Hatch from '@/components/brand/Hatch'
import APPS from '@/constants/APPS'
import SITE from '@/constants/SITE'

export default function AppsPage() {
  useEffect(() => {
    document.title = `Admin · ${SITE.name}`
  }, [])

  return (
    <>
      <header className="px-4 pt-14 pb-12 md:px-6 md:pt-20 md:pb-16">
        <h1 className="text-display font-medium text-balance motion-safe:animate-rise md:text-title">
          Apps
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
        </ul>
      </section>
    </>
  )
}
