# AGENTS.md

## Codestyle

Read and follow CODESTYLE.md before writing or changing code.

## Commits

Follow [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/):
one line, `type(scope)?: description` in lowercase English imperative, e.g.
`feat: add a hero intro`, `fix(hero): hide the cursor sooner`,
`docs: update the readme`. Use `!` after the type for breaking changes.

## Project

Portfolio of Jonas Wanner at https://wanner.work. React 19 (TanStack Redact
runtime), TanStack Router with file-based routes in `src/routes/`, Tailwind v4.

- Projects live in `src/constants/PROJECTS.ts`. The palette is calm and
  derived from the logo (beige, paper, warm charcoal, ink): theme tokens in
  `src/styles/style.css` (`background`, `foreground`, `muted`, `faint`,
  `line`, `surface`). No accent or saturated colours, no per-project colours;
  every project frame uses `bg-surface` with hairlines. `src/constants/BRAND.ts`
  holds the two logo colours for the social images.
- The home hero is a construction drawing of the logo
  (`src/components/hero/`). Geometry comes from `src/constants/LOGO.ts`
  (paths, corner points, reach of the lines, touch tour) and
  `src/methods/brand/`. `HeroDrawing` is static SVG in logo units animated
  with CSS only; `HeroAnnotations` is empty markup in hero pixels that
  `src/hooks/brand/useConstruction.ts` fills after mount (pointer
  measurements, shape slide, touch tour). SVG presentation attributes with
  camelCase names (`vectorEffect`, `textAnchor`, `stopColor`, ...) are not
  mapped by the prerender renderer and break hydration: use the utilities in
  `style.css` (`hairline`, `anchor-middle`, `baseline-central`, `crisp`,
  `stop-current`, `stop-clear`) instead.
- Hero intro: `HeroDrawing` renders the logo with `LOGO.intro` (the flag tip
  at 845, 265, the same corner as the social image) dragged out, on the
  server and the client. After the CSS fill has finished, `useConstruction`
  plays a cursor (in `HeroAnnotations`) that drags it home with the real
  drag guides; timing in `src/methods/brand/getIntroFrame.ts`, curves in
  `src/constants/MOTION.ts` (keep in sync with `--ease-*`). The step is
  on the section as `data-intro` while it runs. It always plays to the end:
  corners can't be grabbed, nudged or focused meanwhile; reduced motion starts original;
  the touch tour starts after it.
- Screenshots: `public/projects/<slug>/*.webp`. Brand files: `public/brand/`.
- `pnpm build` builds the client, then the prerender bundle from
  `src/server.tsx`, then `scripts/prerender.ts` writes one HTML file per route
  (plus 404.html and sitemap.xml). Every new route must be listed in
  `src/methods/meta/getStaticPaths.ts` and get meta in `getPageMeta.ts`.
- Hydration must keep the prerendered DOM: no render output that differs
  between server and client (no `useId`, `Date`, `window` or inline `style`
  during render). `pnpm screens` reports kept nodes per route.
- `pnpm images` renders `public/og.png`, `public/og/<slug>.png` and the icons
  from `social/*.html` with playwright. Run it after changing projects or the
  logo, and commit the output.
- `pnpm screens` writes review screenshots to `.screens/` (needs a build),
  including the hero mid draw-in, under the cursor, in dark mode and on a
  phone, and checks hydration.
