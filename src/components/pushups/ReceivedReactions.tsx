import { Heart } from 'lucide-react'
import type Reaction from '@/types/pushups/Reaction'

interface Props {
  reactions: Reaction[]
}

export default function ReceivedReactions({ reactions }: Props) {
  const senders = reactions
    .map(({ sender }) => sender)
    .filter((sender) => sender !== null)

  if (senders.length === 0) {
    return null
  }

  return (
    <div className="flex items-start gap-2 border-t border-line bg-surface px-4 py-3 text-sm md:px-6">
      <Heart aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <p className="min-w-0 wrap-break-word">
        <span className="text-muted">Angefeuert von </span>
        {new Intl.ListFormat('de-CH').format(senders)}
      </p>
    </div>
  )
}
