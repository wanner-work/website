![wanner.work: Sharp edges, solid core.](docs/readme.png)

# wanner.work

The portfolio of Jonas Wanner at [wanner.work](https://wanner.work): platforms, apps and tools, presented with
the wanner.work logo drawn as a construction figure.

- **Construction hero:** the logo is drawn from its real geometry with hairlines, a grid and measurements. On load
  a cursor drags its deformed flag back into place, on hover the edges and corners are measured, and every corner
  can be dragged.
- **Projects:** Hub, Rotion, wanner.work/rules and FEG Gossau, each with its own page, screenshots and social
  image.
- **Static:** every route is prerendered to HTML with its own meta tags, then hydrated. Deployed on Vercel from
  `main`.

Built with React 19, TanStack Router, Tailwind CSS v4 and Vite, on top of
[wanner-work/vite-starter](https://github.com/wanner-work/vite-starter) and the
[wanner.work rules](https://rules.wanner.work).

## Development

```sh
pnpm install
pnpm dev          # development server
pnpm build        # client build + prerendered HTML for every route in dist/
pnpm preview      # serve dist/ with clean URLs
pnpm images       # social images, icons and docs/readme.png (playwright)
pnpm screens      # review screenshots in .screens/ (after a build)
pnpm typecheck && pnpm lint && pnpm format:check
```

Projects live in `src/constants/PROJECTS.ts`, their screenshots in `public/projects/<slug>/`. See
[AGENTS.md](AGENTS.md) for the structure and conventions.

## License

[MIT](LICENSE). The wanner.work logo and the project screenshots are not covered by the license.
