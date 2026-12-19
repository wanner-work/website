import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import Button from '@/components/ui/Button'

interface Props {
  label: string
  code: string
}

export default function CopyBlock({ label, code }: Props) {
  const [copied, setCopied] = useState(false)

  return (
    <div className="rounded-2xl bg-raised p-3">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs text-muted">{label}</span>
        <Button
          size="icon-sm"
          variant="ghost"
          aria-label="Kopieren"
          onClick={() => {
            void navigator.clipboard.writeText(code).then(() => {
              setCopied(true)
              window.setTimeout(() => setCopied(false), 1500)
            })
          }}
        >
          {copied ? <Check /> : <Copy />}
        </Button>
      </div>
      <pre className="overflow-x-auto font-mono text-xs whitespace-pre-wrap">
        {code}
      </pre>
    </div>
  )
}
