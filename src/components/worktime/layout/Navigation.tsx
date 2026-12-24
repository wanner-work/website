import { useNavigate } from '@tanstack/react-router'
import { Search } from 'lucide-react'
import { useState } from 'react'
import NAVIGATION from '@/constants/worktime/NAVIGATION'
import NavItem from './NavItem'

export default function Navigation() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  return (
    <div className="flex h-12 shrink-0 items-stretch gap-6 border-b border-line px-4 md:px-6">
      <nav
        aria-label="Worktime"
        className="-mb-px flex min-w-0 flex-1 items-stretch gap-5 overflow-x-auto text-sm md:gap-6"
      >
        {NAVIGATION.main.map((item) => (
          <NavItem key={item.to} {...item} />
        ))}
        <NavItem {...NAVIGATION.settings} />
      </nav>
      <form
        role="search"
        className="hidden items-center gap-2 text-sm lg:flex"
        onSubmit={(event) => {
          event.preventDefault()
          void navigate({ to: '/admin/worktime/entries', search: { search } })
        }}
      >
        <Search strokeWidth={1.5} className="size-3.5 text-muted" />
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Einträge suchen"
          aria-label="Einträge suchen"
          className="w-44 bg-transparent outline-none placeholder:text-faint"
        />
      </form>
    </div>
  )
}
