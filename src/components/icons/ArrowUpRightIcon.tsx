interface Props {
  className?: string
}

export default function ArrowUpRightIcon({ className }: Props) {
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
      <path d="M3.5 8.5L8.5 3.5M4.5 3.5H8.5V7.5" />
    </svg>
  )
}
