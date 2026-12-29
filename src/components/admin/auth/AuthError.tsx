import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
}

export default function AuthError({ children }: Props) {
  return (
    <p role="alert" className="text-sm text-danger">
      {children}
    </p>
  )
}
