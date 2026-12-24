import type ToastTone from '@/types/worktime/ToastTone'

export default interface Toast {
  id: number
  tone: ToastTone
  title: string
  description?: string
}
