import { play } from '@anaarsonist/ruido'
import { X } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'
import Button from './Button'

interface Props {
  open: boolean
  title: string
  description?: string
  onClose: () => void
  children: ReactNode
}

// A modal on the native <dialog>: focus trap, Escape and backdrop for free.
export default function Dialog({
  open,
  title,
  description,
  onClose,
  children
}: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current

    if (!dialog) {
      return
    }

    if (open && !dialog.open) {
      dialog.showModal()
      dialog.querySelector<HTMLElement>('[data-autofocus]')?.focus()
      play('open', { emphasis: 'subtle' })
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  const handleClose = () => {
    play('close', { emphasis: 'subtle' })
    onClose()
  }

  return (
    <dialog
      ref={ref}
      onCancel={(event) => {
        event.preventDefault()
        handleClose()
      }}
      onClick={(event) => {
        if (event.target === ref.current) {
          handleClose()
        }
      }}
      className="m-auto w-full max-w-dialog rounded-card border border-line bg-panel p-0 text-foreground shadow-2xl shadow-black/40 backdrop:animate-none open:animate-rise"
    >
      {open && (
        <div className="p-6">
          <header className="mb-5 flex items-start justify-between gap-4">
            <div>
              <h2 className="text-xl tracking-tight">{title}</h2>
              {description && (
                <p className="mt-1 text-sm text-muted">{description}</p>
              )}
            </div>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Schliessen"
              sound="close"
              onClick={handleClose}
            >
              <X />
            </Button>
          </header>
          {children}
        </div>
      )}
    </dialog>
  )
}
