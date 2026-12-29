import { useContext, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, ComponentProps } from 'react'
import DialogCompactContext from '@/contexts/admin/DialogCompactContext'
import DialogContext from '@/contexts/admin/DialogContext'
import cn from '@/methods/ui/cn'

interface Props extends ComponentProps<'div'> {
  // "none" drops the padding for full-bleed rows (menus, lists whose rows
  // bring their own padding).
  inset?: 'default' | 'none'
}

// Scrollable content between header and footer. Its height animates to the
// content (ResizeObserver and a height transition), so loading states,
// errors and confirm steps never make the dialog jump.
export default function DialogBody({
  className,
  children,
  inset = 'default',
  ...props
}: Props) {
  const { mobile } = useContext(DialogContext)
  const compact = useContext(DialogCompactContext)
  const inner = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState<number>()

  useLayoutEffect(() => {
    const element = inner.current

    if (!element) {
      return
    }

    const observer = new ResizeObserver(([entry]) => {
      setHeight(entry.borderBoxSize[0].blockSize)
    })

    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <div
      data-slot="dialog-body"
      className={
        compact
          ? 'flex-none'
          : 'min-h-0 flex-1 overflow-y-auto overscroll-contain'
      }
    >
      <div
        className={cn(
          'overflow-hidden',
          height !== undefined &&
            'h-(--body-height) transition-all duration-300 ease-glide motion-reduce:transition-none'
        )}
        style={
          height !== undefined
            ? ({ '--body-height': `${height}px` } as CSSProperties)
            : undefined
        }
      >
        <div
          ref={inner}
          className={cn(
            inset === 'default' && 'px-6 pb-5',
            inset === 'default' && mobile && 'px-5',
            className
          )}
          {...props}
        >
          {children}
        </div>
      </div>
    </div>
  )
}
