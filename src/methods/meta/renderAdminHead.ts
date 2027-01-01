import getAdminMeta from './getAdminMeta'
import renderHead from './renderHead'

// Only public app descriptions and illustrations are shared, never account data.
// The admin stays client-rendered and is never indexed.
export default function renderAdminHead(pathname: string) {
  return [
    renderHead(getAdminMeta(pathname)),
    '<meta name="robots" content="noindex, nofollow" />'
  ].join('\n    ')
}
