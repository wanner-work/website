import type ClientItem from './ClientItem'
import type ProjectItem from './ProjectItem'

// What the dialog on the projects page is editing.
type CatalogEditing =
  | { kind: 'client'; client?: ClientItem }
  | { kind: 'project'; project?: ProjectItem; clientId?: string }

export type { CatalogEditing as default }
