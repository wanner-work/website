import type { ComponentProps } from 'react'
import type { ReactNode } from 'react'
import DialogHeader from './DialogHeader'

interface Props extends ComponentProps<'div'> {
  children?: ReactNode
}

export default function AlertDialogHeader(props: Props) {
  return <DialogHeader showCloseButton={false} {...props} />
}
