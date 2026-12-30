import MountainsDrawing from '@/components/career/MountainsDrawing'
import Portrait from '@/components/career/Portrait'
import StagesDrawing from '@/components/career/StagesDrawing'
import CAREER from '@/constants/CAREER'
import PROJECTS from '@/constants/PROJECTS'

interface Props {
  active: string | null
}

// One frame, several drawings stacked in it: the portrait, and one drawing
// per highlighted word of the text. All are rendered once and only faded in
// and out, so the frame never changes shape.
export default function AboutFigure({ active }: Props) {
  const hub = PROJECTS.items.find((project) => project.slug === 'hub')
  const cover = hub?.images.cover

  const captions: Record<string, [string, string]> = {
    clavis: [CAREER.clavis.name, CAREER.clavis.period],
    seminary: [CAREER.place, CAREER.coordinates],
    hub: [hub?.name ?? 'Hub', hub?.kind ?? '']
  }
  const [label, detail] = (active && captions[active]) || [
    'Jonas Wanner',
    'Switzerland'
  ]

  return (
    <figure aria-hidden="true" className="select-none">
      <div className="relative aspect-square overflow-hidden border border-line bg-surface">
        <div
          data-shown={active === null ? '' : undefined}
          className="absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-500 ease-glide data-shown:opacity-100"
        >
          <Portrait />
        </div>
        <div
          data-shown={active === 'clavis' ? '' : undefined}
          className="absolute inset-0 opacity-0 transition-opacity duration-500 ease-glide data-shown:opacity-100"
        >
          <StagesDrawing />
        </div>
        <div
          data-shown={active === 'seminary' ? '' : undefined}
          className="absolute inset-0 text-muted opacity-0 transition-opacity duration-500 ease-glide data-shown:opacity-100"
        >
          <MountainsDrawing />
        </div>
        {cover ? (
          <div
            data-shown={active === 'hub' ? '' : undefined}
            className="absolute inset-0 p-5 opacity-0 transition-opacity duration-500 ease-glide data-shown:opacity-100 md:p-7"
          >
            <img
              src={cover.src}
              alt=""
              width={cover.width}
              height={cover.height}
              loading="lazy"
              decoding="async"
              className="size-full border border-line object-cover object-left-top"
            />
          </div>
        ) : null}
      </div>
      <figcaption className="mt-3 flex items-baseline justify-between gap-4 font-mono text-meta">
        <span className="truncate">{label}</span>
        <span className="shrink-0 text-muted tabular-nums">{detail}</span>
      </figcaption>
    </figure>
  )
}
