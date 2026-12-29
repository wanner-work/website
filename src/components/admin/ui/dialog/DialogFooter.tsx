import { useContext, type ComponentProps } from 'react'
import type { ReactNode } from 'react'
import DialogContext from '@/contexts/admin/DialogContext'
import cn from '@/methods/ui/cn'

interface Props extends ComponentProps<'div'> {
  children?: ReactNode
}

// Actions. Wide screens: right-aligned under a hairline. Phones: full-width
// thumb-sized buttons stacked with the primary action (last child) on top.
export default function DialogFooter({ className, ...props }: Props) {
  const { mobile } = useContext(DialogContext)

  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        'flex shrink-0 flex-wrap justify-end gap-2 border-t border-line px-6 py-4',
        mobile &&
          'flex-col-reverse flex-nowrap px-5 pb-2 *:h-auto *:min-h-12 *:w-full *:py-2 *:text-base *:whitespace-normal',
        className
      )}
      {...props}
    />
  )
}
