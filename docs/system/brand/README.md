# Pixelcn identity

[Primary lockup](primary.svg) · [Single colour](monochrome.svg) · [App icon](icon.svg) · [Horizontal lockup](horizontal.svg)

Use the rounded square for browser tabs and small app surfaces. Its three strokes and detached dot match the original header. Keep the 48×48 viewBox including its padding, near-black plate and lime ink. The icon works down to 16 CSS pixels. The unboxed mark occupies 40×32 units with 7-unit round strokes. Leave one stroke of clear space on each side. Inline the single-colour SVG to inherit the local text colour, including on dark surfaces. Never stretch, outline, or separate the dot.

Use the primary lockup at 148 CSS pixels wide or larger. Use the horizontal version in a narrow header at 110 pixels or larger. Both follow system colour preference as external images. Where a site overrides that preference use the inline mark and live text as in [MotionPage](../../../apps/v4/app/%28app%29/%28root%29/motion-page.tsx). Give an image-only link the accessible name Pixelcn. Hide the SVG from assistive technology when adjacent text already names it.

## Typography

The bundled [Geist faces](../../../apps/v4/components/pixelcn-fonts.css) cover the UI with normal, medium and semibold weights. Geist Mono supplies regular technical labels. Files are local and swap in after the browser draws fallback text. Use the theme's sans-serif and monospace fallback stacks. The SVG lockups also accept a system UI fallback, so their precise lettering depends on the viewer. Use live type with the bundled fonts for reproducible in-app lettering.

These are the compact defaults from [tokens.css](../../../apps/v4/components/artifact/tokens.css) and [theme.ts](../../../apps/v4/components/artifact/theme.ts). Bind to the names so Studio can change them.

| Role | Size | Weight and rhythm |
| --- | --- | --- |
| Header wordmark | `--text-title` 18.57px | 600, −0.055em tracking |
| Homepage h1, h2, h3 outside the hero | `--text-large`, `--text-title`, `--text-lead` | 600, line heights 1.08, 1.15, 1.3 and tracking −0.02em, −0.015em, inherited |
| Body and descriptions | `--text-body` 13px | `--weight-normal` 400, `--leading-body` 1.4, `--tracking-body` −0.01em |
| Field labels and captions | `--text-small` 12px for labels, `--text-caption` 11px for captions | `--weight-medium` 500 for labels |
| Small, medium, large controls | `--control-font` resolves to 11, 12, 13px | Keep text centred in `--control-height`. Use `--touch-input-size` for touch text entry |
| Dense tables and numeric readouts | `--text-small` for dense copy, `--text-number` for prominent figures | Use `--number-font` with `--numeric` for tabular alignment |

Keep primary actions visible when space contracts. On the homepage, navigation collapses to a menu and secondary icons drop away. Let action groups wrap before reducing type size.

## Provenance

The source is the project's existing header mark and favicon. No new font outlines, reference tracing or third-party logos were used. This kit carries no trademark clearance. Before a new commercial use, check the name and device against relevant registries and record the territory, class, date and result.
