import type { ComponentProps } from 'react'
import type { ReactNode } from 'react'
import DialogFooter from './DialogFooter'

interface Props extends ComponentProps<'div'> {
  children?: ReactNode
}

export default function AlertDialogFooter(props: Props) {
  return <DialogFooter {...props} />
}
