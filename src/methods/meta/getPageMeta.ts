import SITE from '@/constants/SITE'
import type PageMeta from '@/interfaces/meta/PageMeta'
import getProject from '@/methods/projects/getProject'

export default function getPageMeta(pathname: string): PageMeta {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/'

  if (path === '/') {
    return {
      title: SITE.title,
      description: SITE.description,
      path,
      image: SITE.image,
      imageAlt: SITE.imageAlt,
      found: true
    }
  }

  const slug = /^\/projects\/([^/]+)$/.exec(path)?.[1]
  const project = slug ? getProject(slug) : undefined

  if (project) {
    return {
      title: `${project.name} · ${SITE.name}`,
      description: project.summary,
      path,
      image: project.images.social ?? SITE.image,
      imageAlt: `${project.name}: ${project.summary}`,
      found: true
    }
  }

  return {
    title: `Not found · ${SITE.name}`,
    description: 'This page does not exist.',
    path,
    image: SITE.image,
    imageAlt: SITE.imageAlt,
    found: false
  }
}
