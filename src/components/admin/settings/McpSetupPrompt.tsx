import { useMutation } from '@tanstack/react-query'
import authClient from '@/api/authClient'
import queryClient from '@/api/queryClient'
import CopyBlock from '@/components/admin/settings/CopyBlock'
import Button from '@/components/admin/ui/Button'
import AUTH_QUERIES from '@/constants/AUTH_QUERIES'
import useToast from '@/hooks/admin/useToast'
import createSetupPrompt from '@/methods/admin/mcp/createSetupPrompt'

interface Props {
  url: string
  // The key created here, shared with the snippets below it.
  apiKey?: string
  onCreated: (key: string) => void
}

// One click to a ready prompt for an agent: creates a new API key and puts
// it, the endpoint and the setup steps into one copyable text. The key is
// shown only now; it is listed (and can be revoked) under Account.
export default function McpSetupPrompt({ url, apiKey, onCreated }: Props) {
  const { notify } = useToast()
  const create = useMutation({
    mutationFn: async () => {
      const result = await authClient.apiKey.create({ name: 'Agent setup' })

      if (result.error) {
        throw new Error(result.error.message ?? 'Creating the key failed.')
      }

      return result.data.key
    },
    onSuccess: async (key) => {
      onCreated(key)
      await queryClient.invalidateQueries({ queryKey: AUTH_QUERIES.apiKeys })
    },
    onError: (error) => {
      console.error(error)
      notify({
        tone: 'error',
        title: 'The key could not be created',
        description: 'Check your connection and try again.'
      })
    }
  })

  if (apiKey) {
    return <CopyBlock code={createSetupPrompt({ url, key: apiKey })} />
  }

  return (
    <Button
      variant="primary"
      pending={create.isPending}
      onClick={() => create.mutate()}
    >
      Create key and prompt
    </Button>
  )
}
