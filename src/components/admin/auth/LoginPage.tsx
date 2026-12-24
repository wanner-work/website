import { useQuery } from '@tanstack/react-query'
import { getRouteApi, useNavigate } from '@tanstack/react-router'
import { useEffect } from 'react'
import queryClient from '@/api/queryClient'
import AUTH_QUERIES from '@/constants/AUTH_QUERIES'
import SITE from '@/constants/SITE'
import SetupForm from './SetupForm'
import SignInForm from './SignInForm'

const route = getRouteApi('/admin/login')

// Sign-in to the admin. On the very first start there is no account yet:
// then the page creates it instead.
export default function LoginPage() {
  const { redirect } = route.useSearch()
  const navigate = useNavigate()
  const setup = useQuery({
    queryKey: AUTH_QUERIES.setup,
    queryFn: async () => {
      const response = await fetch('/api/setup')
      const body = (await response.json()) as { needsSetup: boolean }

      return body.needsSetup
    }
  })

  useEffect(() => {
    document.title = `Sign in · ${SITE.name}`
  }, [])

  const onDone = async () => {
    queryClient.removeQueries({ queryKey: AUTH_QUERIES.all })
    await navigate({ href: redirect ?? '/admin' })
  }

  return (
    <div className="flex flex-1 flex-col">
      <header className="px-4 pt-14 pb-12 md:px-6 md:pt-20 md:pb-16">
        <p className="font-mono text-meta text-muted">Admin</p>
        <h1 className="mt-4 text-display font-medium text-balance motion-safe:animate-rise md:text-title">
          {setup.data ? 'Set up' : 'Sign in'}
        </h1>
        <p className="mt-5 max-w-xl text-lead text-pretty text-muted motion-safe:animate-rise-late">
          {setup.data
            ? 'Create the first account. After that, only signed-in users can add more.'
            : 'With your username or e-mail and password, or a passkey.'}
        </p>
      </header>
      <section className="flex-1 border-t border-line px-4 py-10 md:px-6">
        {setup.isSuccess &&
          (setup.data ? (
            <SetupForm onDone={onDone} />
          ) : (
            <SignInForm onDone={onDone} />
          ))}
      </section>
    </div>
  )
}
