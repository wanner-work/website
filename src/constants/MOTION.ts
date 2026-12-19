// The easing curves of the site as cubic bezier control points, the same as
// --ease-snap and --ease-glide in style.css, for motion driven by script,
// and the timing of the cursor in the home hero in milliseconds.
const MOTION = {
  snap: [0.7, 0, 0.2, 1],
  glide: [0.22, 1, 0.36, 1],
  // The steps of the cursor that drags corners home, see getCursorFrame.
  // The drag is the one of the intro.
  cursor: { approach: 500, press: 140, drag: 940, hold: 350, leave: 350 },
  // Tidying up the logo after the visitor left it deformed: the wait, the
  // drag and the shift to the next corner (base plus per logo unit of the
  // way, at most max), the time all of it should take at most and how long
  // it waits after the last arrow key on another corner before it goes on.
  tidy: {
    delay: 2500,
    drag: { base: 520, unit: 2.5, max: 1100 },
    shift: { base: 280, unit: 1.2, max: 800 },
    budget: 12000,
    wake: 400
  }
}

export default MOTION
