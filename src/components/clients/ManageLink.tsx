import { Link } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import useApps from '@/hooks/admin/useApps'

interface Props {
  children: ReactNode
}

// The way from a form of another app to Clients, the only place where clients
// and projects are created and changed. It opens a new tab, so nothing typed
// gets lost; the pickers refresh on the way back. Hidden without access.
export default function ManageLink({ children }: Props) {
  const { apps } = useApps()

  if (!apps.some((app) => app.id === 'clients')) {
    return null
  }

  return (
    <Link
      to="/admin/clients"
      target="_blank"
      data-ruido="tap"
      className="inline-flex min-h-6 items-center gap-1 text-xs text-muted underline-offset-4 transition-colors duration-200 hover:text-foreground hover:underline pointer-coarse:min-h-11"
    >
      {children}
      <ArrowUpRight aria-hidden="true" className="size-3.5" />
    </Link>
  )
}
