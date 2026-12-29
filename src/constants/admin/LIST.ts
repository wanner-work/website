// Shared classes of the framed list and table kits, so row heights and
// insets stay identical across lists, tables and skeletons.
const LIST = {
  frame: 'divide-y divide-line border border-line',
  flush: 'divide-y divide-line',
  row: 'flex min-h-13 w-full min-w-0 items-center gap-3 px-4 py-2.5 text-left text-sm md:px-5',
  interactive:
    'group cursor-pointer transition-colors duration-200 ease-glide hover:bg-surface focus-visible:-outline-offset-2 disabled:pointer-events-none disabled:opacity-50',
  cue: 'inline-flex shrink-0 items-center gap-0.5 text-sm',
  chevron:
    'size-4 shrink-0 transition-transform duration-200 ease-glide group-hover:translate-x-0.5 motion-reduce:transition-none'
}

export default LIST
