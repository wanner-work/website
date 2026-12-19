import SITE from '@/constants/SITE'
import type PageMeta from '@/interfaces/meta/PageMeta'

export default function getStructuredData(meta: PageMeta) {
  const person = {
    '@type': 'Person',
    '@id': `${SITE.url}/#person`,
    name: SITE.author,
    url: SITE.url,
    jobTitle: 'Developer',
    email: `mailto:${SITE.email}`,
    image: `${SITE.url}/apple-touch-icon.png`,
    address: { '@type': 'PostalAddress', addressCountry: 'CH' },
    sameAs: [SITE.github]
  }
  const website = {
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    name: SITE.name,
    url: SITE.url,
    inLanguage: SITE.locale,
    author: { '@id': person['@id'] },
    publisher: { '@id': person['@id'] }
  }
  const page = {
    '@type': 'WebPage',
    '@id': `${SITE.url}${meta.path}#page`,
    url: `${SITE.url}${meta.path}`,
    name: meta.title,
    description: meta.description,
    isPartOf: { '@id': website['@id'] },
    about: { '@id': person['@id'] }
  }

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [person, website, page]
  }).replaceAll('<', '\\u003c')
}
