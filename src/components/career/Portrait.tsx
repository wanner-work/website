// The photo in crop marks, like a figure on a drawing.
export default function Portrait() {
  return (
    <span className="relative block w-44 p-2.5 text-faint">
      <img
        src="/brand/jonas-wanner.webp"
        alt="Jonas Wanner"
        width={280}
        height={336}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full"
      />
      <span className="absolute top-0 left-0 size-3 border-t border-l" />
      <span className="absolute top-0 right-0 size-3 border-t border-r" />
      <span className="absolute bottom-0 left-0 size-3 border-b border-l" />
      <span className="absolute right-0 bottom-0 size-3 border-r border-b" />
    </span>
  )
}
