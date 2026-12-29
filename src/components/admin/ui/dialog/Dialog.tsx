import { play } from '@anaarsonist/ruido'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { Drawer as DrawerPrimitive } from '@base-ui/react/drawer'
import { useMediaQuery } from '@base-ui/react/unstable-use-media-query'
import { useEffect, useMemo, useRef, useState } from 'react'
import DialogContext from '@/contexts/admin/DialogContext'
import type DialogChangeEventDetails from '@/types/admin/DialogChangeEventDetails'

interface Props extends Omit<DialogPrimitive.Root.Props, 'onOpenChange'> {
  onOpenChange?: (open: boolean, details: DialogChangeEventDetails) => void
  // false blocks every way of closing by the user (Escape, outside press,
  // swipe, close buttons), e.g. while a save is running.
  dismissible?: boolean
  // Internal: AlertDialog shares the shell.
  alert?: boolean
}

// One dialog for the whole admin: a centered modal on wide screens and a
// bottom sheet (Base UI Drawer) below 40rem. Callers never branch on the
// device; Trigger, Close, Title and Description are the same parts in both.
//
// Behaviour:
// - Enter 200 ms (rise 0.75rem, scale 0.97), exit 150 ms.
// - Mobile: 450 ms glide, the sheet follows the finger and its release
//   closes it; grab handle, safe area and the visual viewport keep it above
//   the iOS keyboard.
// - The presentation only switches while closed, so resizing never swaps a
//   modal for a sheet under the user's hands.
// - Content changes animate the body height instead of jumping (DialogBody).
// - Keep the content mounted while closing (control `open`, do not unmount
//   the dialog or null its data on close), otherwise there is no exit
//   animation.
// - No nested dialogs: a dialog that asks for confirmation switches to a
//   confirm step inside its own content (state for the step, DialogBody and
//   DialogFooter with the two actions), which the body height animation
//   turns into a smooth transition. For a standalone confirmation from a
//   page use AlertDialog.
export default function Dialog({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  dismissible = true,
  alert = false,
  disablePointerDismissal,
  children,
  ...props
}: Props) {
  const narrow = useMediaQuery('(width < 40rem)', { noSsr: true })
  const [innerOpen, setInnerOpen] = useState(defaultOpen)
  const open = openProp ?? innerOpen
  const [mode, setMode] = useState(narrow)

  if (!open && mode !== narrow) {
    setMode(narrow)
  }

  const wasOpen = useRef(false)

  useEffect(() => {
    if (open === wasOpen.current) {
      return
    }

    wasOpen.current = open
    play(open ? 'open' : 'close', { emphasis: 'subtle' })
  }, [open])

  const change = (next: boolean, details: DialogChangeEventDetails) => {
    if (!next && !dismissible) {
      details.cancel()
      return
    }

    if (openProp === undefined) {
      setInnerOpen(next)
    }

    onOpenChange?.(next, details)
  }

  const context = useMemo(() => ({ mobile: mode, alert }), [mode, alert])
  const pointerDismissal = disablePointerDismissal ?? alert

  return (
    <DialogContext value={context}>
      {mode ? (
        <DrawerPrimitive.Root
          {...(props as DrawerPrimitive.Root.Props)}
          open={open}
          onOpenChange={change}
          disablePointerDismissal={pointerDismissal}
          swipeDirection="down"
        >
          {children}
        </DrawerPrimitive.Root>
      ) : (
        <DialogPrimitive.Root
          {...props}
          open={open}
          onOpenChange={change}
          disablePointerDismissal={pointerDismissal}
        >
          {children}
        </DialogPrimitive.Root>
      )}
    </DialogContext>
  )
}
