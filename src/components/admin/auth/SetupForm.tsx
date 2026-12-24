import { useState } from 'react'
import authClient from '@/api/authClient'
import Button from '@/components/worktime/ui/Button'
import Field from '@/components/worktime/ui/Field'
import Input from '@/components/worktime/ui/Input'
import readText from '@/methods/forms/readText'
import AuthError from './AuthError'

interface Props {
  onDone: () => Promise<void>
}

// Creates the admin account on the first start and signs it in.
export default function SetupForm({ onDone }: Props) {
  const [error, setError] = useState<string>()
  const [pending, setPending] = useState(false)

  return (
    <form
      className="grid max-w-xl gap-5 sm:grid-cols-2"
      onSubmit={async (event) => {
        event.preventDefault()

        const form = new FormData(event.currentTarget)
        const read = (name: string) => readText(form, name).trim()

        if (readText(form, 'password') !== readText(form, 'repeat')) {
          setError('The passwords do not match.')

          return
        }

        setPending(true)
        setError(undefined)

        const result = await authClient.signUp.email({
          name: read('name'),
          username: read('username'),
          email: read('email'),
          password: readText(form, 'password')
        })

        setPending(false)

        if (result.error) {
          setError(result.error.message ?? 'The account could not be created.')
        } else {
          await onDone()
        }
      }}
    >
      <Field label="Name">
        <Input name="name" size="lg" required autoComplete="name" />
      </Field>
      <Field label="Username">
        <Input
          name="username"
          size="lg"
          required
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
        />
      </Field>
      <Field label="E-mail" className="sm:col-span-2">
        <Input
          name="email"
          type="email"
          size="lg"
          required
          autoComplete="email"
        />
      </Field>
      <Field label="Password" hint="At least 10 characters.">
        <Input
          name="password"
          type="password"
          size="lg"
          required
          minLength={10}
          autoComplete="new-password"
        />
      </Field>
      <Field label="Repeat password">
        <Input
          name="repeat"
          type="password"
          size="lg"
          required
          minLength={10}
          autoComplete="new-password"
        />
      </Field>
      {error && (
        <div className="sm:col-span-2">
          <AuthError>{error}</AuthError>
        </div>
      )}
      <div className="sm:col-span-2">
        <Button type="submit" variant="primary" size="lg" disabled={pending}>
          Create account
        </Button>
      </div>
    </form>
  )
}
