import { createContext } from 'react'
import type DialogState from '@/interfaces/admin/DialogState'

const DialogContext = createContext<DialogState>({
  mobile: false,
  alert: false
})

export default DialogContext
