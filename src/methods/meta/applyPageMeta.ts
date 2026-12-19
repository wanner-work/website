import SITE from '@/constants/SITE'
import type PageMeta from '@/interfaces/meta/PageMeta'

export default function applyPageMeta(meta: PageMeta) {
  const url = `${SITE.url}${meta.path}`
  const image = `${SITE.url}${meta.image}`
  const updates = [
    ['meta[name="description"]', 'content', meta.description],
    ['link[rel="canonical"]', 'href', url],
    ['meta[property="og:url"]', 'content', url],
    ['meta[property="og:title"]', 'content', meta.title],
    ['meta[property="og:description"]', 'content', meta.description],
    ['meta[property="og:image"]', 'content', image],
    ['meta[property="og:image:alt"]', 'content', meta.imageAlt],
    ['meta[name="twitter:title"]', 'content', meta.title],
    ['meta[name="twitter:description"]', 'content', meta.description],
    ['meta[name="twitter:image"]', 'content', image]
  ]

  document.title = meta.title

  for (const [selector, attribute, value] of updates) {
    document.head.querySelector(selector)?.setAttribute(attribute, value)
  }
}
