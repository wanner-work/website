import SITE from '@/constants/SITE'
import getStaticPaths from '@/methods/meta/getStaticPaths'

// The sitemap of the public website, prerendered at build time.
export default function renderSitemap(date: Date) {
  const day = date.toISOString().slice(0, 10)
  const urls = getStaticPaths()
    .map(
      (pathname) =>
        `  <url>\n    <loc>${SITE.url}${pathname}</loc>\n    <lastmod>${day}</lastmod>\n  </url>`
    )
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}
