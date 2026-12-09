import { useRef } from 'react'
import HeroAnnotations from '@/components/hero/HeroAnnotations'
import HeroDrawing from '@/components/hero/HeroDrawing'
import useConstruction from '@/hooks/brand/useConstruction'

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const markRef = useRef<HTMLDivElement>(null)

  useConstruction(sectionRef, markRef)

  return (
    <section
      ref={sectionRef}
      aria-label="The wanner.work logo as a construction drawing"
      className="group/hero relative aspect-portrait w-full overflow-hidden border-b border-line select-none pointer-fine:cursor-crosshair pointer-fine:data-dragging:cursor-grabbing sm:aspect-hero"
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <div ref={markRef} className="w-3/4 sm:w-1/2 lg:w-5/12">
          <HeroDrawing />
        </div>
      </div>
      <HeroAnnotations />
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-4 font-mono text-meta text-muted motion-safe:animate-rise md:p-6">
        <p>
          <span className="text-foreground">Fig. 1</span> Mark, construction
        </p>
        <p className="tabular-nums">800 × 480</p>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 font-mono text-meta text-muted motion-safe:animate-rise-late md:p-6">
        <p data-part="readout" className="tabular-nums">
          x 0.0 y 0.0
        </p>
        <div className="flex items-end gap-4">
          <button
            type="button"
            data-part="reset"
            className="pointer-events-auto invisible cursor-pointer text-foreground underline decoration-faint underline-offset-4 opacity-0 transition-opacity duration-300 ease-glide hover:decoration-current data-on:visible data-on:opacity-100 group-data-tidy/hero:data-on:invisible group-data-tidy/hero:data-on:opacity-0"
          >
            Reset
          </button>
          <p className="tabular-nums">Slant 63.1°</p>
        </div>
      </div>
    </section>
  )
}
