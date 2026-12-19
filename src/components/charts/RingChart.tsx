import PALETTE_CLASSES from '@/constants/PALETTE_CLASSES'
import describeArc from '@/methods/charts/describeArc'
import formatDuration from '@/methods/format/formatDuration'
import cn from '@/methods/ui/cn'
import type ProjectColor from '@/types/ProjectColor'

interface Props {
  label: string
  seconds: number
  items: { id: string; name: string; color: ProjectColor; share: number }[]
}

const arc = { cx: 120, cy: 120, radius: 96 }
const gap = 3

// The half ring of the reference's "Category Breakdown": one segment per
// item, sized by its share, the total in the middle.
export default function RingChart({ label, seconds, items }: Props) {
  const visible = items.filter((item) => item.share > 0.005)
  const offsets = visible.map((_, index) =>
    visible.slice(0, index).reduce((sum, item) => sum + item.share * 180, 180)
  )

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full max-w-ring">
        <svg viewBox="0 0 240 132" className="w-full overflow-visible">
          <path
            d={describeArc(180, 360, arc)}
            className="fill-none stroke-bar"
            strokeWidth={14}
          />
          {visible.map((item, index) => {
            const cursor = offsets[index]!
            const start = cursor + (index === 0 ? 0 : gap / 2)
            const end =
              cursor +
              item.share * 180 -
              (index === visible.length - 1 ? 0 : gap / 2)

            return end - start > 0.5 ? (
              <path
                key={item.id}
                d={describeArc(start, end, arc)}
                className={cn(
                  'fill-none transition-all duration-700 ease-glide',
                  PALETTE_CLASSES[item.color].stroke
                )}
                strokeWidth={index === 0 ? 26 : 20 - Math.min(index, 4) * 2}
                strokeLinecap="butt"
              >
                <title>
                  {item.name}: {Math.round(item.share * 100)}%
                </title>
              </path>
            ) : null
          })}
        </svg>
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center">
          <span className="text-base text-muted">{label}</span>
          <span className="text-figure font-light">
            {formatDuration(seconds)}
            <span className="ml-1 text-lg text-muted">h</span>
          </span>
        </div>
      </div>
      <ul className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-2">
        {visible.slice(0, 6).map((item) => (
          <li key={item.id} className="flex items-center gap-1.5 text-xs">
            <span
              className={cn(
                'size-2.5 rounded-full',
                PALETTE_CLASSES[item.color].bg
              )}
            />
            {item.name}
            <span className="text-faint">{Math.round(item.share * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
