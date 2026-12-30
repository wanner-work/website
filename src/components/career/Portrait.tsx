// The photo in crop marks, like a figure on a drawing. The marks step out a
// little on hover.
export default function Portrait() {
  return (
    <span className="group/portrait relative block w-35 p-2 text-faint">
      <img
        src="/brand/jonas-wanner.webp"
        alt="Jonas Wanner"
        width={280}
        height={336}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full"
      />
      <span className="absolute top-0 left-0 size-3 border-t border-l transition-transform duration-500 ease-glide group-hover/portrait:-translate-x-1 group-hover/portrait:-translate-y-1" />
      <span className="absolute top-0 right-0 size-3 border-t border-r transition-transform duration-500 ease-glide group-hover/portrait:translate-x-1 group-hover/portrait:-translate-y-1" />
      <span className="absolute bottom-0 left-0 size-3 border-b border-l transition-transform duration-500 ease-glide group-hover/portrait:-translate-x-1 group-hover/portrait:translate-y-1" />
      <span className="absolute right-0 bottom-0 size-3 border-r border-b transition-transform duration-500 ease-glide group-hover/portrait:translate-x-1 group-hover/portrait:translate-y-1" />
    </span>
  )
}
