import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { Drawer as DrawerPrimitive } from '@base-ui/react/drawer'
import { useContext, useLayoutEffect, useRef, type CSSProperties } from 'react'
import DialogCompactContext from '@/contexts/admin/DialogCompactContext'
import DialogContext from '@/contexts/admin/DialogContext'
import useVisualViewport from '@/hooks/ui/useVisualViewport'
import cn from '@/methods/ui/cn'

interface Props extends Omit<DialogPrimitive.Popup.Props, 'ref' | 'className'> {
  size?: 'sm' | 'default' | 'lg'
  className?: string
}

const contentSizes = {
  sm: 'max-w-sm',
  default: 'max-w-lg',
  lg: 'max-w-2xl'
}

const desktopBackdrop =
  'fixed inset-0 z-50 bg-foreground/20 transition-opacity duration-200 dark:bg-black/50 ease-glide data-starting-style:opacity-0 data-ending-style:opacity-0 data-ending-style:duration-150 motion-reduce:transition-none'

// Centered with `inset-0 m-auto` instead of a translate, so the enter and
// exit animation can move `translate` freely.
const desktopPopup =
  'fixed inset-0 z-50 m-auto flex h-fit max-h-[calc(100dvh-4rem)] w-[calc(100%-2rem)] flex-col overflow-hidden border border-line bg-background text-foreground shadow-md outline-none ' +
  'transition duration-200 ease-glide ' +
  'data-starting-style:translate-y-3 data-starting-style:scale-97 data-starting-style:opacity-0 ' +
  'data-ending-style:translate-y-1.5 data-ending-style:scale-98 data-ending-style:opacity-0 data-ending-style:duration-150 data-ending-style:ease-snap ' +
  'motion-reduce:transition-none'

const mobileBackdrop =
  'fixed inset-0 z-50 min-h-dvh bg-foreground/20 dark:bg-black/50 opacity-(--backdrop-opacity) transition-opacity duration-450 ease-glide data-starting-style:opacity-0 data-ending-style:opacity-0 data-swiping:duration-0 motion-reduce:transition-none'

// The popup bleeds 3rem below the screen so an upward overshoot never
// reveals a gap; the bottom padding compensates and adds the safe area.
const mobilePopup =
  'relative -mb-12 flex max-h-[calc(92%+3rem)] w-full min-w-0 flex-col overflow-y-auto overscroll-contain border-t border-line bg-background pb-[calc(env(safe-area-inset-bottom)+3rem)] wrap-anywhere text-foreground outline-none ' +
  '[transform-origin:50%_0] [transform:translateY(var(--drawer-swipe-movement-y,0px))] ' +
  'transition-transform duration-450 ease-glide data-swiping:duration-0 data-swiping:select-none ' +
  'data-starting-style:[transform:translateY(100%)] data-ending-style:[transform:translateY(100%)] ' +
  'motion-reduce:transition-none'

// One dialog for wide screens and phones: a centered modal or a bottom
// sheet. On phones the sheet sits in the visual viewport so it ends at the
// keyboard; when the viewport gets short the whole sheet scrolls as one
// piece and the focused field is scrolled back into view.
export default function DialogContent({
  className,
  size,
  children,
  ...props
}: Props) {
  const { mobile, alert } = useContext(DialogContext)
  const sheet = useRef<HTMLDivElement | null>(null)
  const viewport = useRef<HTMLDivElement | null>(null)
  const { top, height } = useVisualViewport(mobile)
  const compact = mobile && height < 500
  const role = alert ? 'alertdialog' : 'dialog'

  useLayoutEffect(() => {
    if (!mobile || !compact) {
      return
    }

    const field = document.activeElement

    if (
      !field?.matches('input, textarea, select') ||
      !sheet.current?.contains(field)
    ) {
      return
    }

    const popup = sheet.current
    const rect = field.getBoundingClientRect()
    const start = popup.getBoundingClientRect().top + 8
    const end = (viewport.current?.getBoundingClientRect().bottom ?? height) - 8

    if (rect.top < start) {
      popup.scrollTop += rect.top - start
    } else if (rect.bottom > end) {
      popup.scrollTop += rect.bottom - end
    }
  }, [mobile, compact, height])

  // Desktop: the first field (or [data-autofocus]), never the close button.
  // After a touch on a phone the sheet itself gets focus so the virtual
  // keyboard does not pop up; an alertdialog focuses its cancel button.
  const initialFocus = (
    openType: 'mouse' | 'touch' | 'pen' | 'keyboard' | ''
  ) => {
    const popup = sheet.current

    if (!popup) {
      return true
    }

    const touch =
      openType === 'touch' ||
      (openType !== 'keyboard' &&
        window.matchMedia('(pointer: coarse)').matches)

    if (mobile && touch && !alert) {
      return popup
    }

    const preferred = popup.querySelector<HTMLElement>('[data-autofocus]')

    if (preferred) {
      return preferred
    }

    const field = popup.querySelector<HTMLElement>(
      'input:not([type="hidden"]):not([disabled]), textarea:not([disabled]), select:not([disabled]), [role="combobox"]:not([disabled])'
    )

    return field ?? true
  }

  const content = (
    <DialogCompactContext value={compact}>{children}</DialogCompactContext>
  )

  if (mobile) {
    return (
      <DialogPrimitive.Portal>
        <DrawerPrimitive.Backdrop
          className={mobileBackdrop}
          style={
            {
              // Fades with the swipe so the page shows through as the sheet
              // follows the finger.
              '--backdrop-opacity': 'calc(1 - var(--drawer-swipe-progress, 0))'
            } as CSSProperties
          }
        />
        <DrawerPrimitive.Viewport
          ref={viewport}
          className="fixed inset-x-0 top-(--visual-viewport-top) z-50 flex h-(--visual-viewport-height) items-end overflow-clip"
          style={
            {
              '--visual-viewport-top': `${top}px`,
              '--visual-viewport-height': `${height}px`
            } as CSSProperties
          }
        >
          <DrawerPrimitive.Popup
            {...(props as DrawerPrimitive.Popup.Props)}
            ref={sheet}
            data-slot="dialog-content"
            role={role}
            className={cn(mobilePopup, compact && 'overflow-y-auto', className)}
            initialFocus={initialFocus}
          >
            <div
              aria-hidden="true"
              className="flex shrink-0 justify-center pt-2.5 pb-1"
            >
              <span className="h-1 w-10 rounded-full bg-foreground/20" />
            </div>
            {content}
          </DrawerPrimitive.Popup>
        </DrawerPrimitive.Viewport>
      </DialogPrimitive.Portal>
    )
  }

  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop className={desktopBackdrop} />
      <DialogPrimitive.Popup
        {...props}
        ref={sheet}
        data-slot="dialog-content"
        role={role}
        className={cn(
          desktopPopup,
          contentSizes[size ?? (alert ? 'sm' : 'default')],
          className
        )}
        initialFocus={initialFocus}
      >
        {content}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  )
}
