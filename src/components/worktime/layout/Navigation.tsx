import NAVIGATION from '@/constants/worktime/NAVIGATION'
import NavItem from './NavItem'

// The tabs of Worktime: plain underlined text, scrolling sideways on phones.
export default function Navigation() {
  return (
    <div className="flex h-12 shrink-0 items-stretch border-b border-line px-4 md:px-6">
      <nav
        aria-label="Worktime"
        className="-mb-px flex min-w-0 flex-1 items-stretch gap-5 overflow-x-auto pr-4 text-sm md:gap-6 md:pr-0"
      >
        {NAVIGATION.main.map((item) => (
          <NavItem key={item.to} {...item} />
        ))}
        <NavItem {...NAVIGATION.settings} />
      </nav>
    </div>
  )
}
