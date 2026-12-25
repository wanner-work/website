import type ToastTone from '@/types/admin/ToastTone'

export default interface Toast {
  id: number
  tone: ToastTone
  title: string
  description?: string
}
