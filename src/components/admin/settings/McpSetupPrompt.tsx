import { useMutation } from '@tanstack/react-query'
import authClient from '@/api/authClient'
import queryClient from '@/api/queryClient'
import CopyBlock from '@/components/admin/settings/CopyBlock'
import Button from '@/components/admin/ui/Button'
import Field from '@/components/admin/ui/Field'
import Input from '@/components/admin/ui/Input'
import AUTH_QUERIES from '@/constants/AUTH_QUERIES'
import useToast from '@/hooks/admin/useToast'
import createSetupPrompt from '@/methods/admin/mcp/createSetupPrompt'
import readText from '@/methods/forms/readText'

interface Props {
  url: string
}

export default function McpSetupPrompt({ url }: Props) {
  const { notify } = useToast()
  const create = useMutation({
    mutationFn: async (name: string) => {
      const result = await authClient.apiKey.create({
        name: name || 'Agent setup'
      })

      if (result.error) {
        throw new Error(result.error.message ?? 'Creating the key failed.')
      }

      return createSetupPrompt({ url, key: result.data.key })
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: AUTH_QUERIES.apiKeys }),
    onError: (error) => {
      console.error(error)
      notify({
        tone: 'error',
        title: 'The key could not be created',
        description: 'Check your connection and try again.'
      })
    }
  })

  const createAndCopy = async (name: string) => {
    const prompt = create.mutateAsync(name)

    try {
      if (typeof ClipboardItem === 'function' && navigator.clipboard?.write) {
        // Safari needs the clipboard write to start before the request finishes.
        const content = prompt.then(
          (text) => new Blob([text], { type: 'text/plain' })
        )
        void content.catch(() => {})
        await navigator.clipboard.write([
          new ClipboardItem({ 'text/plain': content })
        ])
      } else {
        const text = await prompt
        await navigator.clipboard.writeText(text)
      }
    } catch {
      if (await prompt.catch(() => undefined)) {
        notify({
          tone: 'warning',
          title: 'The prompt could not be copied',
          description: 'Use the Copy button to copy it.'
        })
      }
      return
    }

    notify({ tone: 'success', title: 'Setup prompt copied' })
  }

  if (create.isSuccess) {
    return <CopyBlock code={create.data} />
  }

  return (
    <form
      className="flex flex-col items-start gap-2 sm:flex-row sm:items-end"
      onSubmit={(event) => {
        event.preventDefault()
        if (create.isPending) {
          return
        }

        const name = readText(new FormData(event.currentTarget), 'name').trim()
        void createAndCopy(name)
      }}
    >
      <Field label="API key name" className="w-full sm:w-48">
        <Input name="name" size="lg" placeholder="Agent setup" maxLength={32} />
      </Field>
      <Button
        type="submit"
        variant="primary"
        size="lg"
        pending={create.isPending}
      >
        Create key and prompt
      </Button>
    </form>
  )
}
