import { useContext } from 'react'
import ToastContext from '@/contexts/admin/ToastContext'

export default function useToast() {
  return useContext(ToastContext)
}
