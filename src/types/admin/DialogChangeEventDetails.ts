import type { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import type { Drawer as DrawerPrimitive } from '@base-ui/react/drawer'

// The change details of a dialog root, whether it renders as a modal or as
// a bottom sheet.
type DialogChangeEventDetails =
  | DialogPrimitive.Root.ChangeEventDetails
  | DrawerPrimitive.Root.ChangeEventDetails

export type { DialogChangeEventDetails as default }
