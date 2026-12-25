import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import authClient from '@/api/authClient'
import queryClient from '@/api/queryClient'
import AuthError from '@/components/admin/auth/AuthError'
import CopyBlock from '@/components/admin/settings/CopyBlock'
import SettingsRow from '@/components/admin/settings/SettingsRow'
import SettingsSection from '@/components/admin/settings/SettingsSection'
import Button from '@/components/admin/ui/Button'
import Input from '@/components/admin/ui/Input'
import AUTH_QUERIES from '@/constants/AUTH_QUERIES'
import formatAdminDate from '@/methods/admin/formatAdminDate'
import readText from '@/methods/forms/readText'

// API keys for MCP clients (agents). The key is shown once after creating.
export default function ApiKeySettings() {
  const [created, setCreated] = useState<string>()
  const [error, setError] = useState<string>()
  const keys = useQuery({
    queryKey: AUTH_QUERIES.apiKeys,
    queryFn: async () => (await authClient.apiKey.list()).data?.apiKeys ?? []
  })
  const endpoint = `${window.location.origin}/mcp`

  const refresh = () =>
    queryClient.invalidateQueries({ queryKey: AUTH_QUERIES.apiKeys })

  return (
    <SettingsSection
      title="API keys"
      description={
        <>
          For your agents on the MCP endpoint <code>/mcp</code>: the tools of
          every app, acting as you. Send the key as <code>x-api-key</code>{' '}
          header. It is shown only once.
        </>
      }
    >
      <SettingsRow label="New key" description="Name it after the client.">
        <form
          className="flex gap-2"
          onSubmit={async (event) => {
            event.preventDefault()

            const form = event.currentTarget
            const name = readText(new FormData(form), 'name').trim()

            setError(undefined)

            const result = await authClient.apiKey.create({
              name: name || 'MCP'
            })

            if (result.error) {
              setError(result.error.message ?? 'Creating the key failed.')
            } else {
              setCreated(result.data.key)
              form.reset()
              await refresh()
            }
          }}
        >
          <Input name="name" placeholder="OpenCode" className="sm:w-48" />
          <Button type="submit" variant="primary">
            Create
          </Button>
        </form>
      </SettingsRow>
      {error && (
        <div className="py-5">
          <AuthError>{error}</AuthError>
        </div>
      )}
      {created && (
        <SettingsRow
          label="Your new key"
          description="Copy it now, it is not shown again."
          stacked
        >
          <CopyBlock code={created} />
          <div className="mt-3">
            <CopyBlock
              code={JSON.stringify(
                {
                  mcp: {
                    servers: {
                      'wanner-work': {
                        type: 'remote',
                        url: endpoint,
                        oauth: false,
                        headers: { 'x-api-key': created }
                      }
                    }
                  }
                },
                null,
                2
              )}
            />
          </div>
        </SettingsRow>
      )}
      {keys.data?.map((key) => (
        <SettingsRow
          key={key.id}
          label={key.name ?? 'API key'}
          description={[
            key.start ? `${key.start}…` : undefined,
            `created ${formatAdminDate(key.createdAt)}`,
            key.lastRequest
              ? `last used ${formatAdminDate(key.lastRequest, true)}`
              : 'never used'
          ]
            .filter(Boolean)
            .join(' · ')}
        >
          <Button
            size="sm"
            variant="ghost"
            onClick={async () => {
              await authClient.apiKey.delete({ keyId: key.id })
              await refresh()
            }}
          >
            Revoke
          </Button>
        </SettingsRow>
      ))}
    </SettingsSection>
  )
}
