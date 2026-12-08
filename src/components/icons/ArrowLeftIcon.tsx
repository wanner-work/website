interface Props {
  className?: string
}

export default function ArrowLeftIcon({ className }: Props) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="square"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M10 6H2M5.5 2.5L2 6L5.5 9.5" />
    </svg>
  )
}
