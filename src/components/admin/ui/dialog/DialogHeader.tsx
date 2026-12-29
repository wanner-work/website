import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { X } from 'lucide-react'
import { useContext, type ComponentProps } from 'react'
import Button from '@/components/admin/ui/Button'
import Tooltip from '@/components/admin/ui/tooltip/Tooltip'
import DialogContext from '@/contexts/admin/DialogContext'
import cn from '@/methods/ui/cn'

interface Props extends ComponentProps<'div'> {
  showCloseButton?: boolean
}

// Title row with the close button on wide screens; on phones the sheet is
// closed by its footer, a swipe or the backdrop. Alert dialogs have none.
export default function DialogHeader({
  className,
  children,
  showCloseButton = true,
  ...props
}: Props) {
  const { mobile, alert } = useContext(DialogContext)

  return (
    <div
      data-slot="dialog-header"
      className={cn(
        'flex shrink-0 items-start gap-3 px-6 pt-5 pb-4 wrap-anywhere',
        mobile && 'px-5 pt-2',
        className
      )}
      {...props}
    >
      <div className="grid min-w-0 flex-1 gap-1.5">{children}</div>
      {showCloseButton && !mobile && !alert && (
        <Tooltip content="Schliessen">
          <DialogPrimitive.Close
            render={
              <Button
                variant="ghost"
                size="icon-sm"
                className="-mt-1 -mr-2"
                aria-label="Schliessen"
              />
            }
          >
            <X aria-hidden="true" />
          </DialogPrimitive.Close>
        </Tooltip>
      )}
    </div>
  )
}
