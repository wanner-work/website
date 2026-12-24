import Logo from '@/components/brand/Logo'

export default function ComingSoonCard() {
  return (
    <div>
      <div className="relative aspect-card overflow-hidden border border-line">
        <div aria-hidden="true" className="hatch absolute inset-0 text-line" />
        <div className="absolute inset-0 grid place-items-center">
          <span className="w-1/4 text-line">
            <Logo />
          </span>
        </div>
        <div className="relative flex justify-between p-4 font-mono text-meta md:p-5">
          <span>Next</span>
          <span className="text-muted">Soon</span>
        </div>
      </div>
      <h3 className="mt-4 text-body font-medium tracking-tight text-muted">
        More apps
      </h3>
      <p className="mt-1 text-body text-pretty text-faint">
        New tools land here as they are built.
      </p>
    </div>
  )
}
