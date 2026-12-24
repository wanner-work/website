import Application from '@/components/Application'
import NotFoundPage from '@/components/layout/NotFoundPage'

// Paths no route matches: the 404 page inside the website frame.
export default function NotFoundFrame() {
  return (
    <Application>
      <NotFoundPage />
    </Application>
  )
}
