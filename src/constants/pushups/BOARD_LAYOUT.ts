const BOARD_LAYOUT = {
  dayControls:
    'grid grid-cols-4 gap-px border-t border-line bg-line md:grid-cols-3',
  quick: 'contents md:grid md:grid-cols-4 md:gap-px',
  actions:
    'contents md:grid md:grid-cols-[minmax(0,3fr)_minmax(0,5fr)] md:gap-px',
  startFigure: 'h-23.5 pointer-coarse:h-5.5',
  startControls:
    'grid grid-cols-5 gap-px border-t border-line bg-line md:grid-cols-[repeat(5,minmax(0,5rem))_minmax(0,1fr)_minmax(0,15rem)]',
  stats: 'grid grid-cols-3 gap-px border-t border-line bg-line',
  stat: 'min-w-0 bg-background px-4 py-4 md:px-6'
}

export default BOARD_LAYOUT
