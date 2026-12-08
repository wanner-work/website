import Logo from '@/components/brand/Logo'

export default function InternalPlaceholder() {
  return (
    <div className="absolute inset-0 flex flex-col justify-between">
      <div aria-hidden="true" className="hatch absolute inset-0 text-line" />
      <div className="absolute inset-0 grid place-items-center">
        <span className="w-1/4 text-line">
          <Logo />
        </span>
      </div>
      <div className="relative flex justify-between p-4 font-mono text-meta md:p-5">
        <span>Internal</span>
        <span className="text-muted">Screenshots soon</span>
      </div>
    </div>
  )
}
