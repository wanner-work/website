import {
  ChartPie,
  FolderKanban,
  LayoutGrid,
  ListTodo,
  Settings
} from 'lucide-react'

const NAVIGATION = {
  main: [
    { to: '/admin/worktime', label: 'Dashboard', icon: LayoutGrid },
    { to: '/admin/worktime/entries', label: 'Einträge', icon: ListTodo },
    { to: '/admin/worktime/projects', label: 'Projekte', icon: FolderKanban },
    { to: '/admin/worktime/reports', label: 'Auswertung', icon: ChartPie }
  ],
  settings: {
    to: '/admin/worktime/settings',
    label: 'Einstellungen',
    icon: Settings
  }
}

export default NAVIGATION
