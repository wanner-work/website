import type { ReactNode } from 'react'

interface Props {
  title: string
  info?: ReactNode
  action?: ReactNode
  children: ReactNode
}

// A group of settings in the layout of the website's project pages: the
// title on the left, the rows on the right, separated by hairlines.
export default function SettingsSection({
  title,
  info,
  action,
  children
}: Props) {
  return (
    <section className="grid gap-6 border-t border-line py-10 md:grid-cols-3 md:gap-10">
      <div>
        <div className="flex items-center gap-1.5">
          <h2 className="text-body font-medium">{title}</h2>
          {info}
        </div>
        {action && <div className="mt-4">{action}</div>}
      </div>
      <div className="flex min-w-0 flex-col md:col-span-2">{children}</div>
    </section>
  )
}
