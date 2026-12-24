import { KeyRound } from 'lucide-react'
import { useEffect, useState } from 'react'
import authClient from '@/api/authClient'
import Button from '@/components/worktime/ui/Button'
import Field from '@/components/worktime/ui/Field'
import Input from '@/components/worktime/ui/Input'
import readText from '@/methods/forms/readText'
import AuthError from './AuthError'

interface Props {
  onDone: () => Promise<void>
}

export default function SignInForm({ onDone }: Props) {
  const [error, setError] = useState<string>()
  const [pending, setPending] = useState(false)

  // Offer saved passkeys in the autofill of the username field.
  useEffect(() => {
    if (window.PublicKeyCredential) {
      void authClient.signIn
        .passkey({ autoFill: true })
        .then((result) => (result?.error ? undefined : onDone()))
    }
  }, [onDone])

  const signInWithPasskey = async () => {
    setError(undefined)

    const result = await authClient.signIn.passkey()

    if (result?.error) {
      setError(result.error.message ?? 'Passkey sign-in failed.')
    } else {
      await onDone()
    }
  }

  return (
    <form
      className="flex max-w-sm flex-col gap-5"
      onSubmit={async (event) => {
        event.preventDefault()

        const form = new FormData(event.currentTarget)

        setPending(true)
        setError(undefined)

        // One field for both: an @ means the e-mail address.
        const login = readText(form, 'login').trim()
        const password = readText(form, 'password')
        const result = login.includes('@')
          ? await authClient.signIn.email({ email: login, password })
          : await authClient.signIn.username({ username: login, password })

        setPending(false)

        if (result.error) {
          setError(
            result.error.status === 401
              ? 'Wrong username, e-mail or password.'
              : (result.error.message ?? 'Sign-in failed.')
          )
        } else {
          await onDone()
        }
      }}
    >
      <Field label="Username or e-mail">
        <Input
          name="login"
          size="lg"
          required
          autoComplete="username webauthn"
          autoCapitalize="none"
          spellCheck={false}
        />
      </Field>
      <Field label="Password">
        <Input
          name="password"
          type="password"
          size="lg"
          required
          autoComplete="current-password"
        />
      </Field>
      {error && <AuthError>{error}</AuthError>}
      <div className="flex flex-wrap gap-3">
        <Button type="submit" variant="primary" size="lg" disabled={pending}>
          Sign in
        </Button>
        <Button size="lg" onClick={() => void signInWithPasskey()}>
          <KeyRound /> Passkey
        </Button>
      </div>
    </form>
  )
}
