import type Project from '@/interfaces/projects/Project'

interface Props {
  project: Project
}

export default function ProjectGallery({ project }: Props) {
  const { mobile, page, gallery } = project.images

  if (!mobile && !page && gallery.length === 0) {
    return null
  }

  return (
    <section aria-label="Screenshots" className="border-t border-line">
      {mobile || page ? (
        <div className="grid border-b border-line sm:grid-cols-2">
          {mobile ? (
            <figure className="border-line sm:border-r">
              <div
                data-reveal="wipe"
                className="relative flex aspect-portrait items-center justify-center overflow-hidden bg-surface"
              >
                <img
                  src={mobile.src}
                  alt={mobile.alt}
                  width={mobile.width}
                  height={mobile.height}
                  loading="lazy"
                  decoding="async"
                  className="h-5/6 w-auto outline-1 outline-line"
                />
              </div>
              <figcaption className="px-4 py-3 font-mono text-meta text-muted md:px-6">
                Mobile
              </figcaption>
            </figure>
          ) : null}
          {page ? (
            <figure className="group border-t border-line sm:border-t-0">
              <div
                data-reveal="wipe"
                className="relative aspect-portrait overflow-hidden bg-surface"
              >
                <div className="absolute inset-x-6 top-6 bottom-0 outline-1 outline-line md:inset-x-10 md:top-10">
                  <img
                    src={page.src}
                    alt={page.alt}
                    width={page.width}
                    height={page.height}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover object-top transition-all duration-6000 ease-in-out group-hover:object-bottom motion-reduce:transition-none"
                  />
                </div>
              </div>
              <figcaption className="flex justify-between gap-4 px-6 py-3 font-mono text-meta text-muted md:px-10">
                <span>Full page</span>
                <span className="hidden text-faint pointer-fine:inline">
                  Hover to scroll
                </span>
              </figcaption>
            </figure>
          ) : null}
        </div>
      ) : null}
      {gallery.map((image) => (
        <figure key={image.src} className="border-b border-line">
          <div
            data-reveal="wipe"
            className="relative aspect-card overflow-hidden bg-surface"
          >
            <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              loading="lazy"
              decoding="async"
              className="absolute top-8 left-8 w-full max-w-none outline-1 outline-line md:top-16 md:left-16"
            />
          </div>
          <figcaption className="px-8 py-3 font-mono text-meta text-muted md:px-16">
            {image.alt}
          </figcaption>
        </figure>
      ))}
    </section>
  )
}
