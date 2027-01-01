import SOCIAL from '@/constants/admin/SOCIAL'
import APPS from '@/constants/APPS'
import SITE from '@/constants/SITE'
import type PageMeta from '@/interfaces/meta/PageMeta'

export default function getAdminMeta(pathname: string): PageMeta {
  const path = pathname.replace(/\/+$/, '')
  const app = APPS.items.find(
    (item) => path === item.to || path.startsWith(`${item.to}/`)
  )
  const name = app?.name ?? SOCIAL.name
  const description = app?.summary ?? SOCIAL.summary

  return {
    title: `${name} · ${SITE.name}`,
    description,
    path,
    image: app ? `/og/admin/${app.id}.png` : SOCIAL.image,
    imageAlt: `${name}: ${description}`,
    found: true
  }
}
