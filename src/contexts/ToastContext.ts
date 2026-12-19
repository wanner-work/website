import { createContext } from 'react'
import type ToastApi from '@/interfaces/ToastApi'

const ToastContext = createContext<ToastApi>({ notify: () => {} })

export default ToastContext
