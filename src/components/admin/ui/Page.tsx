import type { HTMLAttributes } from 'react'

interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'className'> {}

// The content of every admin page below the header or the tabs of an app: one
// margin to the frame and one gap between the sections, the same everywhere.
// An app with a shell renders it once there, around the outlet.
export default function Page(props: Props) {
  return (
    <div
      {...props}
      className="flex min-w-0 flex-1 flex-col gap-10 px-4 py-8 md:px-6 md:py-10"
    />
  )
}
