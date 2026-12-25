import { play } from '@anaarsonist/ruido'
import { AlertTriangle, Check, Info, X } from 'lucide-react'
import { useMemo, useRef, useState, type ReactNode } from 'react'
import ToastContext from '@/contexts/admin/ToastContext'
import type Toast from '@/interfaces/admin/Toast'
import cn from '@/methods/ui/cn'

interface Props {
  children: ReactNode
}

const icons = {
  success: Check,
  warning: AlertTriangle,
  error: X,
  info: Info
}

const sounds = {
  success: 'success',
  warning: 'warning',
  error: 'error',
  info: 'notify'
}

export default function ToastProvider({ children }: Props) {
  const [toasts, setToasts] = useState<Toast[]>([])
  const counter = useRef(0)

  const dismiss = (id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }

  const api = useMemo(
    () => ({
      notify: (toast: Omit<Toast, 'id'>) => {
        counter.current += 1

        const id = counter.current

        play(sounds[toast.tone])
        setToasts((current) => [...current.slice(-3), { ...toast, id }])
        window.setTimeout(
          () => dismiss(id),
          toast.tone === 'warning' || toast.tone === 'error' ? 7000 : 3500
        )
      }
    }),
    []
  )

  return (
    <ToastContext value={api}>
      {children}
      <ol
        aria-live="polite"
        className="pointer-events-none fixed right-6 bottom-6 z-50 flex w-full max-w-sm flex-col gap-2"
      >
        {toasts.map((toast) => {
          const Icon = icons[toast.tone]

          return (
            <li
              key={toast.id}
              className="pointer-events-auto flex animate-enter items-start gap-3 border border-line bg-background p-4"
            >
              <span
                className={cn(
                  'inline-flex size-5 shrink-0 items-center justify-center [&_svg]:size-3',
                  toast.tone === 'success' && 'bg-foreground text-background',
                  toast.tone === 'warning' && 'bg-warning text-black',
                  toast.tone === 'error' && 'bg-danger text-white',
                  toast.tone === 'info' && 'bg-surface text-foreground'
                )}
              >
                <Icon strokeWidth={3} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm/5">{toast.title}</p>
                {toast.description && (
                  <p className="mt-0.5 text-xs text-muted">
                    {toast.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                aria-label="Schliessen"
                onClick={() => dismiss(toast.id)}
                className="-m-1 inline-flex size-7 shrink-0 cursor-pointer items-center justify-center text-faint hover:text-foreground [&_svg]:size-3.5"
              >
                <X />
              </button>
            </li>
          )
        })}
      </ol>
    </ToastContext>
  )
}
