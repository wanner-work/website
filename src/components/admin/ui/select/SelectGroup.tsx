import { Select as SelectPrimitive } from '@base-ui/react/select'
import type { ReactNode } from 'react'

interface Props extends SelectPrimitive.Group.Props {
  children?: ReactNode
}

// A labelled group of options, e.g. projects of one client.
export default function SelectGroup({ children, ...props }: Props) {
  return (
    <SelectPrimitive.Group data-slot="select-group" className="py-1" {...props}>
      {children}
    </SelectPrimitive.Group>
  )
}
