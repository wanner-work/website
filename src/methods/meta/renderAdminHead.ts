import SITE from '@/constants/SITE'

// The admin is private and rendered on the client: no social tags, never
// indexed. The pages set their own titles.
export default function renderAdminHead() {
  return [
    `<title>Admin · ${SITE.name}</title>`,
    '<meta name="robots" content="noindex, nofollow" />'
  ].join('\n    ')
}
