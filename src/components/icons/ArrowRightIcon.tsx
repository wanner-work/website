interface Props {
  className?: string
}

export default function ArrowRightIcon({ className }: Props) {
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
      <path d="M2 6H10M6.5 2.5L10 6L6.5 9.5" />
    </svg>
  )
}
