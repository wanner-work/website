import { Link, useNavigate } from '@tanstack/react-router'
import { Search } from 'lucide-react'
import { useState } from 'react'
import Logo from '@/components/brand/Logo'
import TimerChip from '@/components/timer/TimerChip'

export default function Topbar() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  return (
    <header className="flex items-center gap-4 px-5 pt-5 md:gap-8 md:px-8 md:pt-7">
      <Link
        to="/"
        className="flex shrink-0 items-center gap-3 md:w-rail-wide"
        aria-label="worktime, Dashboard"
      >
        <Logo className="h-6 w-10" />
        <span className="flex items-baseline gap-2">
          <span className="text-xl font-medium tracking-tight">
            wanner.work
          </span>
          <span className="hidden text-sm text-muted sm:inline">worktime</span>
        </span>
      </Link>

      <form
        role="search"
        className="hidden flex-1 items-center gap-3 lg:flex"
        onSubmit={(event) => {
          event.preventDefault()
          void navigate({ to: '/entries', search: { search } })
        }}
      >
        <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-raised text-muted [&_svg]:size-4.5">
          <Search strokeWidth={1.75} />
        </span>
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Einträge, Projekte oder Kunden suchen"
          aria-label="Suchen"
          className="w-full max-w-sm bg-transparent text-sm outline-none placeholder:text-faint"
        />
      </form>

      <div className="ml-auto flex items-center gap-3">
        <TimerChip />
        <div className="hidden items-center gap-3 sm:flex">
          <img
            src="/avatar.webp"
            alt=""
            className="size-11 rounded-full object-cover object-top ring-1 ring-line"
          />
          <div className="leading-tight">
            <p className="text-sm">Jonas Wanner</p>
            <p className="text-xs text-muted">wanner.work</p>
          </div>
        </div>
      </div>
    </header>
  )
}
