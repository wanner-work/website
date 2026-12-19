// The measurements around the logo, in pixels of the hero. Everything is
// hidden on the server and placed by useConstruction after mount, including
// the guides shown while a corner is dragged and the cursor of the intro and
// the tidy-up. On touch screens the logo shows no numbers, and the dimension
// line and angle only while that cursor plays (see .hero-measure in
// style.css).
export default function HeroAnnotations() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute inset-0 size-full overflow-visible font-mono text-note text-foreground"
    >
      <g
        data-part="rest"
        className="fill-muted opacity-0 transition-opacity duration-1000 ease-glide group-data-ready/hero:opacity-100"
      >
        <text data-part="rest-top" className="halo" />
        <text data-part="rest-bottom" className="halo" />
      </g>
      <g
        data-part="edge"
        className="opacity-0 transition-opacity duration-300 ease-glide data-on:opacity-100"
      >
        <line data-part="edge-rail" className="stroke-current opacity-40" />
        <g className="hero-measure stroke-muted">
          <line data-part="edge-dimension" />
          <line data-part="edge-extension-from" className="opacity-60" />
          <line data-part="edge-extension-to" className="opacity-60" />
          <line data-part="edge-tick-from" />
          <line data-part="edge-tick-to" />
        </g>
        <text
          data-part="edge-length"
          className="anchor-middle baseline-central halo fill-foreground tabular-nums pointer-coarse:hidden"
        />
        <g data-part="edge-angle" className="hero-measure">
          <line data-part="edge-reference" className="stroke-muted" />
          <path data-part="edge-arc" className="fill-none stroke-muted" />
          <text
            data-part="edge-angle-label"
            className="anchor-middle baseline-central halo fill-foreground tabular-nums pointer-coarse:hidden"
          />
        </g>
      </g>
      <g
        data-part="drag"
        className="opacity-0 transition-opacity duration-300 ease-glide data-on:opacity-100"
      >
        <line
          data-part="drag-path"
          strokeDasharray="2 3"
          className="stroke-muted opacity-60"
        />
        <rect
          data-part="drag-origin"
          x="-3.5"
          y="-3.5"
          width="7"
          height="7"
          className="fill-none stroke-faint"
        />
        <line
          data-part="snap-x"
          y1="-4000"
          y2="4000"
          className="crisp stroke-current opacity-0 transition-opacity duration-150 data-on:opacity-50"
        />
        <line
          data-part="snap-y"
          x1="-4000"
          x2="4000"
          className="crisp stroke-current opacity-0 transition-opacity duration-150 data-on:opacity-50"
        />
      </g>
      <g
        data-part="vertex"
        className="opacity-0 transition-opacity duration-300 ease-glide data-on:opacity-100"
      >
        <g data-part="vertex-position">
          <line
            x1="-4000"
            x2="4000"
            strokeDasharray="1 3"
            className="crisp stroke-current opacity-35"
          />
          <line
            y1="-4000"
            y2="4000"
            strokeDasharray="1 3"
            className="crisp stroke-current opacity-35"
          />
          <rect
            x="-4.5"
            y="-4.5"
            width="9"
            height="9"
            className="fill-background stroke-foreground"
          />
          <text
            data-part="vertex-label"
            className="baseline-central halo fill-foreground tabular-nums pointer-coarse:hidden"
          />
        </g>
      </g>
      <g data-part="cursor" opacity={0}>
        <path
          d="M0 0L0 22L6 16.5L10.2 25.5L14 23.8L9.8 15L17 15Z"
          strokeWidth={1.5}
          className="fill-foreground stroke-background"
        />
      </g>
    </svg>
  )
}
