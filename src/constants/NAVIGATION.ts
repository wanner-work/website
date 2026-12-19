import {
  ChartPie,
  FolderKanban,
  LayoutGrid,
  ListTodo,
  Settings
} from 'lucide-react'

const NAVIGATION = {
  main: [
    { to: '/', label: 'Dashboard', icon: LayoutGrid },
    { to: '/entries', label: 'Einträge', icon: ListTodo },
    { to: '/projects', label: 'Kunden & Projekte', icon: FolderKanban },
    { to: '/reports', label: 'Auswertung', icon: ChartPie }
  ],
  settings: { to: '/settings', label: 'Einstellungen', icon: Settings }
}

export default NAVIGATION
