import type ProjectImage from '@/interfaces/projects/ProjectImage'

interface Props {
  image: ProjectImage
  eager?: boolean
}

export default function ProjectScreenshot({ image, eager = false }: Props) {
  return (
    <div data-scroll-focus className="group/screenshot absolute inset-0">
      <div className="photo-plane absolute top-12 left-8 w-full md:top-16 md:left-12 motion-safe:transition-transform motion-safe:duration-1000 motion-safe:ease-glide motion-safe:group-hover/screenshot:photo-plane-focus motion-safe:group-data-in-view/screenshot:photo-plane-focus motion-safe:group-focus-visible:photo-plane-focus">
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : 'auto'}
          decoding="async"
          className="block h-auto w-full max-w-none blur-sm outline-1 outline-line transition duration-1000 ease-glide group-hover/screenshot:blur-none group-data-in-view/screenshot:blur-none group-focus-visible:blur-none motion-reduce:transition-none"
        />
        <img
          src={image.src}
          alt=""
          aria-hidden="true"
          width={image.width}
          height={image.height}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="photo-focus pointer-events-none absolute inset-0 size-full"
        />
      </div>
    </div>
  )
}
