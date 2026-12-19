import NAVIGATION from '@/constants/NAVIGATION'
import NavItem from './NavItem'

export default function Sidebar() {
  return (
    <nav
      aria-label="Hauptnavigation"
      className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-around gap-3 border-t border-line bg-panel/90 px-4 py-3 backdrop-blur md:static md:w-rail md:flex-col md:justify-between md:border-t-0 md:bg-transparent md:px-0 md:py-6 md:backdrop-blur-none"
    >
      <div className="flex items-center gap-3 md:flex-col">
        {NAVIGATION.main.map((item) => (
          <NavItem key={item.to} {...item} />
        ))}
      </div>
      <NavItem {...NAVIGATION.settings} />
    </nav>
  )
}
