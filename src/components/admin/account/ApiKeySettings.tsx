import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import authClient from '@/api/authClient'
import queryClient from '@/api/queryClient'
import AuthError from '@/components/admin/auth/AuthError'
import CopyBlock from '@/components/admin/settings/CopyBlock'
import SettingsRow from '@/components/admin/settings/SettingsRow'
import SettingsSection from '@/components/admin/settings/SettingsSection'
import Button from '@/components/admin/ui/Button'
import AlertDialog from '@/components/admin/ui/dialog/AlertDialog'
import AlertDialogAction from '@/components/admin/ui/dialog/AlertDialogAction'
import AlertDialogCancel from '@/components/admin/ui/dialog/AlertDialogCancel'
import AlertDialogContent from '@/components/admin/ui/dialog/AlertDialogContent'
import AlertDialogFooter from '@/components/admin/ui/dialog/AlertDialogFooter'
import AlertDialogHeader from '@/components/admin/ui/dialog/AlertDialogHeader'
import AlertDialogTitle from '@/components/admin/ui/dialog/AlertDialogTitle'
import Input from '@/components/admin/ui/Input'
import List from '@/components/admin/ui/list/List'
import ListItem from '@/components/admin/ui/list/ListItem'
import InfoTip from '@/components/admin/ui/tooltip/InfoTip'
import AUTH_QUERIES from '@/constants/AUTH_QUERIES'
import formatAdminDate from '@/methods/admin/formatAdminDate'
import readText from '@/methods/forms/readText'

// API keys for MCP clients (agents). The key is shown once after creating.
export default function ApiKeySettings() {
  const [created, setCreated] = useState<string>()
  const [error, setError] = useState<string>()
  const [creating, setCreating] = useState(false)
  const [revoking, setRevoking] = useState<{ id: string }>()
  const [revokingPending, setRevokingPending] = useState(false)
  const keys = useQuery({
    queryKey: AUTH_QUERIES.apiKeys,
    queryFn: async () => (await authClient.apiKey.list()).data?.apiKeys ?? []
  })
  const endpoint = `${window.location.origin}/mcp`

  const refresh = () =>
    queryClient.invalidateQueries({ queryKey: AUTH_QUERIES.apiKeys })

  const create = async (form: HTMLFormElement) => {
    const name = readText(new FormData(form), 'name').trim()

    setError(undefined)
    setCreating(true)

    const result = await authClient.apiKey.create({ name: name || 'MCP' })

    setCreating(false)

    if (result.error) {
      setError(result.error.message ?? 'Creating the key failed.')
    } else {
      setCreated(result.data.key)
      form.reset()
      await refresh()
    }
  }

  const revoke = async () => {
    if (!revoking) {
      return
    }

    setError(undefined)
    setRevokingPending(true)

    const result = await authClient.apiKey.delete({ keyId: revoking.id })

    setRevokingPending(false)

    if (result.error) {
      setError(result.error.message ?? 'Revoking the key failed.')
    }

    setRevoking(undefined)
    await refresh()
  }

  return (
    <SettingsSection
      title="API keys"
      info={
        <InfoTip label="API keys">
          For your agents on the MCP endpoint /mcp: the tools of every app,
          acting as you. Send the key as x-api-key header. A new key is shown
          only once.
        </InfoTip>
      }
    >
      <SettingsRow label="New key">
        <form
          className="flex w-full gap-2 sm:w-auto"
          onSubmit={(event) => {
            event.preventDefault()
            void create(event.currentTarget)
          }}
        >
          <div className="min-w-0 flex-1 sm:w-48 sm:flex-none">
            <Input name="name" placeholder="OpenCode" />
          </div>
          <Button type="submit" variant="secondary" pending={creating}>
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
          info={
            <InfoTip label="Your new key">
              Copy it now. It is not shown again.
            </InfoTip>
          }
          stacked
        >
          <div className="flex flex-col gap-3">
            <CopyBlock code={created} />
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
      {keys.data && keys.data.length > 0 && (
        <List>
          {keys.data.map((key) => (
            <ListItem
              key={key.id}
              title={key.name ?? 'API key'}
              subtitle={
                <span className="flex min-w-0 flex-wrap items-center gap-x-3">
                  {key.start && <span className="font-mono">{key.start}…</span>}
                  <span>
                    {key.lastRequest
                      ? `Last used ${formatAdminDate(key.lastRequest, true)}`
                      : 'Never used'}
                  </span>
                </span>
              }
            >
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setRevoking({ id: key.id })}
              >
                Revoke
              </Button>
            </ListItem>
          ))}
        </List>
      )}
      <AlertDialog
        open={Boolean(revoking)}
        onOpenChange={(next) => {
          if (!next && !revokingPending) {
            setRevoking(undefined)
          }
        }}
        dismissible={!revokingPending}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Revoke API key?</AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={revokingPending}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              variant="danger"
              pending={revokingPending}
              onClick={() => void revoke()}
            >
              Revoke
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </SettingsSection>
  )
}
