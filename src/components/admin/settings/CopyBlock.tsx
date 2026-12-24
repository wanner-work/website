import { Check, Copy } from 'lucide-react'
import { useState } from 'react'

interface Props {
  code: string
}

export default function CopyBlock({ code }: Props) {
  const [copied, setCopied] = useState(false)

  return (
    <div className="flex items-start justify-between gap-4 border border-line px-4 py-3">
      <pre className="min-w-0 overflow-x-auto font-mono text-meta whitespace-pre-wrap">
        {code}
      </pre>
      <button
        type="button"
        aria-label="Kopieren"
        data-ruido="tap"
        onClick={() => {
          void navigator.clipboard.writeText(code).then(() => {
            setCopied(true)
            window.setTimeout(() => setCopied(false), 1500)
          })
        }}
        className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 font-mono text-meta text-muted transition-colors duration-200 hover:text-foreground [&_svg]:size-3"
      >
        {copied ? <Check /> : <Copy />}
        {copied ? 'Kopiert' : 'Kopieren'}
      </button>
    </div>
  )
}
