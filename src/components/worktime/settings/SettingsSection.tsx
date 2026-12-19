import type { ReactNode } from 'react'

interface Props {
  title: string
  description?: ReactNode
  action?: ReactNode
  children: ReactNode
}

// A group of settings in the layout of the website's project pages: the
// title on the left, the rows on the right, separated by hairlines.
export default function SettingsSection({
  title,
  description,
  action,
  children
}: Props) {
  return (
    <section className="grid gap-6 border-t border-line py-10 md:grid-cols-3 md:gap-10">
      <div>
        <h2 className="text-body font-medium">{title}</h2>
        {description && (
          <p className="mt-2 text-sm text-pretty text-muted">{description}</p>
        )}
        {action && <div className="mt-4">{action}</div>}
      </div>
      <div className="flex flex-col md:col-span-2">{children}</div>
    </section>
  )
}
