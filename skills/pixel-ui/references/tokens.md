# Theme tokens

## Pick the right layer

Use the project's existing theme if it has one. Creator Studio at `/artifact#studio` edits both palettes. In code, [theme.ts](https://github.com/d4rkNinja/ui/blob/main/apps/v4/components/artifact/theme.ts) defines defaults, presets, ranges, options and export formats. In a source download it lives in `artifact/theme.ts`.

```ts
import { defaults, formats, parseTheme, themeCSS } from "./artifact/theme"

const theme = parseTheme({
  ...defaults,
  light: { ...defaults.light, primary: "#1947a3", focus: "#174cc1" },
  dark: { ...defaults.dark, primary: "#afcbff", focus: "#90bcff" },
  height: 38,
  radius: 10,
  enter: 180,
  exit: 130,
})
export const css = themeCSS(theme)
export const tokens = formats(theme)["Design tokens"]
```

Write the CSS string to the host theme stylesheet or render it once in a style element. Validate a complete preset with `parseTheme`. For Design tokens JSON pass the parsed object's `preset` field. Use six-digit hex pigments, integer values within `ranges`, and font and easing names from `options`. Copy both nested palettes when patching defaults.

| Design decision | Preset field | Result |
| --- | --- | --- |
| Canvas and text | paper, ink, contrast | --paper, --ink and mixed --gray for supporting copy |
| Cards, muted regions, edges | fog, stock, border, thickness | --fog, --stock, --line and --hairline |
| Main action | primary | --primary and computed black or white --on-primary |
| Selection and brand details | secondary, accent | --lilac feeds --selected, accent feeds --coral and --orange |
| Status and focus | green, red, warning, focus | --success, --error, --warning, --focus |
| Shape and spacing | radius, gap, layout, card | --sheet-radius, --control-radius at 36%, --gap-related, --layout-gap, --card-pad |
| Control sizing | height, padding, vertical, icon | --control-medium, --pad-x, --pad-y, --icon-small |
| Typography | body, heading, mono, base, scale, numbers | --font-sans, --font-heading, --mono, --text-body, heading sizes and numeric alignment |
| Motion | enter, exit, hover, speed, feedback, reduced | --float-time, --exit-time, --ink-time, scaled durations and press depth |

### Spacing and nesting

Compact is the default density. Use the shared 4px scale. Choose gaps by what belongs together. Keep the space inside a group smaller than the space separating groups.

| Relationship | CSS token | Default |
| --- | --- | --- |
| Label and input, icon and count | `--gap-label` | 4px |
| Actions in a toolbar, related metadata | `--gap-related` | 4px |
| Adjacent fields | `--gap-fields` | 8px |
| Independent groups in a form | `--gap-group` | 12px |
| Separate sections | `--gap-section` | 20px |
| Outer card padding | `--card-pad` | 12px |
| Tree level indentation | `--tree-indent` | 8px |
| Inner panel padding | `--inset-nested` | 8px |

Use `--space-1` through `--space-8` for fixed increments. Keep a shared left edge for siblings and avoid adding another full card inset to an unframed group. Studio exports these values through `spacingTokens()` in `theme.ts`. Older presets round to the nearest allowed step.

Use `size="small"` on a supported control or `data-size="small"` on a group for compact layouts. Large controls have a 44px minimum height. Pattern density changes graphic spacing. Use height and gap to change form density.

## Export and apply

- **CSS variables** scopes the palette to Artifact. Set `data-dark="true"` on the .am root for night mode. The document uses :has() to theme all .am roots and portals together. For simultaneous light and dark previews use isolated documents.
- **Tailwind v4** adds :root, .dark and @theme inline. **shadcn** emits a registry theme JSON. Keep the host .dark class and Artifact data-dark attribute in sync. Check for existing mappings before changing global colors.
- **Theme preset** is editable JSON. **Design tokens** includes both computed palettes and the preset. Use `siteTokens(theme, true)` for the dark host mapping. Background maps to paper, card to fog, muted to stock, destructive to red and ring to focus.
- In this repo, change defaults in `theme.ts` and run `node sync-theme.mjs` from its directory. Keep the generated portion of `tokens.css` synchronized. Use host overrides for one project's customization.

## Diagnose visual issues

Inspect computed styles on the actual button and any portaled panel. A tint at rest can come from a second variant, utility or later stylesheet. Keep hover on fine pointers and preserve selected and focus indicators. Check text contrast on paper, fog, stock and primary in both palettes.

At speed 100, edge motion lasts 1.25 times enter. The reduced preset suppresses transitions and animations. Respect the OS preference too. For standalone registry overlays, override --edge-time and --ease-edge on [data-expandable-panel] in the host stylesheet.
