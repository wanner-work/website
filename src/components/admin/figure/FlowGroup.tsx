import 'number-flow/group'
import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
}

// Numbers inside move as one (hours and minutes of a duration), so a
// carry from 0:59 to 1:00 slides both parts at the same time.
export default function FlowGroup({ children }: Props) {
  return (
    <number-flow-group className="inline-flex items-baseline">
      {children}
    </number-flow-group>
  )
}
