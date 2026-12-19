import LOGO from '@/constants/LOGO'

interface Props {
  fallen?: boolean
}

export default function Logo({ fallen = false }: Props) {
  return (
    <svg
      viewBox={LOGO.viewBox}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className="block h-auto w-full"
    >
      <path d={LOGO.first} />
      <path d={LOGO.second} />
      <path
        d={LOGO.flag}
        className={
          fallen
            ? 'origin-center translate-x-6 translate-y-72 rotate-12 transform-fill'
            : undefined
        }
      />
    </svg>
  )
}
