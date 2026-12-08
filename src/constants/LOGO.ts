const LOGO = {
  viewBox: '0 0 800 480',
  width: 800,
  height: 480,
  flagViewBox: '591 0 209 185',
  first: 'M0 0H148.187L322 339.675L244.007 480L0 0Z',
  second: 'M289 0H437.187L611 339.675L533.007 480L289 0Z',
  flag: 'M591 0H800L697.451 185L700.795 55.7229L591 0Z',
  // The corners of the three shapes, in the order of the paths above.
  shapes: [
    {
      name: 'first',
      points: [
        { x: 0, y: 0 },
        { x: 148.187, y: 0 },
        { x: 322, y: 339.675 },
        { x: 244.007, y: 480 }
      ]
    },
    {
      name: 'second',
      points: [
        { x: 289, y: 0 },
        { x: 437.187, y: 0 },
        { x: 611, y: 339.675 },
        { x: 533.007, y: 480 }
      ]
    },
    {
      name: 'flag',
      points: [
        { x: 591, y: 0 },
        { x: 800, y: 0 },
        { x: 697.451, y: 185 },
        { x: 700.795, y: 55.7229 }
      ]
    }
  ],
  // The area the construction lines of the hero reach, in logo units. Wide
  // enough to run off every edge of the hero on desktop and on phones.
  reach: { left: -720, top: -760, right: 1520, bottom: 1240 },
  grid: 40,
  // The corner the home hero starts with dragged out, as in the social image,
  // before a cursor drags it back: the tip of the flag.
  intro: { vertex: 10, from: { x: 845, y: 265 } },
  // Edges (index into getLogoEdges) and vertices (index into the flattened
  // points) measured one after another on screens without a pointer.
  tour: [
    { edge: 3, vertex: 3 },
    { edge: 5, vertex: 6 },
    { edge: 9, vertex: 10 },
    { edge: 0, vertex: 1 }
  ]
}

export default LOGO
