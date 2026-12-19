import type Toast from './Toast'

export default interface ToastApi {
  notify: (toast: Omit<Toast, 'id'>) => void
}
