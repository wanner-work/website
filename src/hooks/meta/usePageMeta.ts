import { useEffect } from 'react'
import applyPageMeta from '@/methods/meta/applyPageMeta'
import getPageMeta from '@/methods/meta/getPageMeta'

export default function usePageMeta(pathname: string | undefined) {
  useEffect(() => {
    if (pathname) {
      applyPageMeta(getPageMeta(pathname))
    }
  }, [pathname])
}
