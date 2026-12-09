import type CornerMove from './CornerMove'

// A corner the cursor of the hero drags home, with its timing in
// milliseconds.
export default interface CursorMove extends CornerMove {
  // How long the drag takes.
  duration: number
  // How long the cursor takes to come over from the corner before, if any.
  shift: number
}
