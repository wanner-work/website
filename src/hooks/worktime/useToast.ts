import { useContext } from 'react'
import ToastContext from '@/contexts/worktime/ToastContext'

export default function useToast() {
  return useContext(ToastContext)
}
