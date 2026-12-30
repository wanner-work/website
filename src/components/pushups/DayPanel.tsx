import { useEffect, useRef, type ReactNode } from 'react'
import Figure from '@/components/admin/figure/Figure'
import MOTION from '@/constants/MOTION'
import formatDay from '@/methods/pushups/days/formatDay'
import cn from '@/methods/ui/cn'
import type ChallengeDay from '@/types/pushups/ChallengeDay'
import Celebration from './Celebration'

interface Props {
  day: ChallengeDay
  // Counts up on every completion seen in this session; the burst plays
  // once per new value.
  burst?: number
  // The day switch, when yesterday is still open.
  switcher?: ReactNode
}

// The dominant part of the page: the push-ups of one day against its
// target and a bar towards it. A finished day turns to ink with a check.
export default function DayPanel({ day, burst, switcher }: Props) {
  const figure = useRef<HTMLParagraphElement>(null)
  const share = Math.min(100, (day.done / Math.max(1, day.target)) * 100)
  const rest = Math.max(0, day.target - day.done)

  useEffect(() => {
    if (
      burst === undefined ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    figure.current?.animate(
      [
        { transform: 'scale(1)' },
        { transform: 'scale(1.06)', offset: 0.4 },
        { transform: 'scale(1)' }
      ],
      { duration: 650, easing: `cubic-bezier(${MOTION.glide.join(', ')})` }
    )
  }, [burst])

  return (
    <div
      className={cn(
        'overflow-hidden px-4 py-5 transition-colors duration-500 ease-glide md:px-6 md:py-6',
        day.complete && 'bg-foreground text-background'
      )}
    >
      <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="flex min-w-0 items-baseline gap-3">
          <h2 className="text-body font-medium">Tag {day.number}</h2>
          <span className="text-sm opacity-60">
            {formatDay(day.day, 'EEEE, d. MMMM')}
          </span>
        </div>
        {switcher}
      </div>
      <div className="mt-6 flex items-end justify-between gap-4 md:mt-8">
        <div className="flex min-w-0 items-end gap-4 md:gap-6">
          <p
            ref={figure}
            className="flex min-w-0 flex-wrap items-baseline gap-x-3 font-medium origin-bottom-left"
          >
            <Figure value={day.done} size="hero" />
            <span className="text-statement tabular-nums opacity-50">
              / {day.target}
            </span>
          </p>
          {day.complete && <Celebration burst={burst} className="mb-1" />}
        </div>
        {!day.complete && (
          <p className="flex shrink-0 items-baseline gap-1.5 pb-1 text-sm">
            <span className="opacity-60">Noch</span>
            <Figure value={rest} size="lead" />
          </p>
        )}
      </div>
      <div
        role="progressbar"
        aria-label={`${day.done} von ${day.target}`}
        aria-valuemin={0}
        aria-valuemax={day.target}
        aria-valuenow={Math.min(day.done, day.target)}
        className="relative mt-6 h-2 overflow-hidden"
      >
        <div className="hatch absolute inset-0 text-line" />
        <div
          className="absolute inset-y-0 left-0 w-share bg-current transition-all duration-700 ease-glide motion-reduce:transition-none"
          style={{ '--share': `${share}%` }}
        />
      </div>
    </div>
  )
}
