import { createContext } from 'react'
import type ToastApi from '@/interfaces/admin/ToastApi'

const ToastContext = createContext<ToastApi>({ notify: () => {} })

export default ToastContext
