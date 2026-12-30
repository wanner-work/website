import Hatch from '@/components/brand/Hatch'

// The view from Beatenberg as a line drawing: the ridge of the Bernese Alps
// over Lake Thun, the lake in the hatch of the logo's slashes.
export default function MountainsDrawing() {
  return (
    <div className="relative flex size-full flex-col justify-end">
      <svg
        viewBox="0 0 100 60"
        preserveAspectRatio="xMidYMax meet"
        className="block w-full"
      >
        <polyline
          points="0,50 8,47 15,41 22,36 27,22 30,27 34,25 38,31 43,26 48,14 52,21 56,24 60,19 64,11 68,17 72,22 78,27 84,33 90,38 96,42 100,44"
          fill="none"
          stroke="currentColor"
          className="hairline"
        />
        <polyline
          points="0,55 10,53 18,50 26,47 34,49 42,46 50,49 58,47 66,50 76,48 86,51 100,50"
          fill="none"
          stroke="currentColor"
          className="hairline text-faint"
        />
        <line
          x1="0"
          x2="100"
          y1="60"
          y2="60"
          stroke="currentColor"
          className="hairline text-line"
        />
      </svg>
      <div className="h-1/5 border-t border-line">
        <Hatch />
      </div>
    </div>
  )
}
