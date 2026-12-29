import type { ReactNode } from 'react'

// One option of the Select kit.
export default interface SelectOption {
  value: string
  label: ReactNode
  disabled?: boolean
}
