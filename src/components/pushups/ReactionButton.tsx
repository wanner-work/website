import { play } from '@anaarsonist/ruido'
import { Heart } from 'lucide-react'
import { useRef } from 'react'
import Button from '@/components/admin/ui/Button'
import Tooltip from '@/components/admin/ui/tooltip/Tooltip'
import useReactionMutation from '@/hooks/pushups/useReactionMutation'
import cn from '@/methods/ui/cn'
import type Reaction from '@/types/pushups/Reaction'

interface Props {
  challengeId: string
  day: string
  name: string
  reactions: Reaction[]
  ready: boolean
}

export default function ReactionButton({
  challengeId,
  day,
  name,
  reactions,
  ready
}: Props) {
  const mutation = useReactionMutation()
  const heart = useRef<HTMLSpanElement>(null)
  const particles = useRef<HTMLSpanElement>(null)
  const saved = reactions.some((reaction) => reaction.mine)
  const selected = mutation.isPending
    ? mutation.variables?.kind === 'cheer'
    : saved
  const count = reactions.length + Number(selected) - Number(saved)
  const countLabel = count === 1 ? '1 Reaktion' : `${count} Reaktionen`

  const animateHeart = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    heart.current?.getAnimations().forEach((animation) => animation.cancel())
    heart.current?.animate(
      [
        { transform: 'scale(1)' },
        { transform: 'scale(1.65)', offset: 0.35 },
        { transform: 'scale(0.88)', offset: 0.68 },
        { transform: 'scale(1)' }
      ],
      { duration: 440, easing: 'ease-out' }
    )

    Array.from(particles.current?.children ?? []).forEach((particle, index) => {
      particle.getAnimations().forEach((animation) => animation.cancel())
      const drift = (index - 1) * 20

      particle.animate(
        [
          { opacity: 0, transform: 'scale(0.35)' },
          { opacity: 1, offset: 0.24 },
          { opacity: 0, transform: `translate(${drift}px, -1.8rem) scale(0.6)` }
        ],
        { duration: 620, easing: 'ease-out' }
      )
    })
  }

  const react = () => {
    if (!ready || mutation.isPending) {
      return
    }

    mutation.mutate({ challengeId, day, kind: selected ? null : 'cheer' })
    if (selected) {
      play('tap')
      return
    }

    animateHeart()
    play('success', { emphasis: 'strong' })
    navigator.vibrate?.(22)
  }

  return (
    <Tooltip content={selected ? 'Reaktion zurücknehmen' : 'Anfeuern'}>
      <Button
        variant="ghost"
        size="sm"
        className="min-w-11"
        data-ruido={undefined}
        aria-label={`${name} anfeuern. ${countLabel}`}
        aria-pressed={selected}
        aria-disabled={!ready || mutation.isPending}
        onClick={react}
      >
        <span aria-hidden="true" className="relative inline-flex">
          <span ref={heart} className="inline-flex">
            <Heart
              className={selected ? 'fill-current text-foreground' : undefined}
            />
          </span>
          <span
            ref={particles}
            className="pointer-events-none absolute inset-0 text-foreground motion-reduce:hidden"
          >
            {['left', 'center', 'right'].map((direction) => (
              <span key={direction} className="absolute inset-0 opacity-0">
                <Heart className="fill-current" />
              </span>
            ))}
          </span>
        </span>
        <span
          aria-hidden="true"
          className={cn('tabular-nums', count === 0 && 'invisible')}
        >
          {count}
        </span>
      </Button>
    </Tooltip>
  )
}
