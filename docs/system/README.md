# Pixelcn design system

Start with the [component reference](catalogue.md), [brand kit](brand/README.md), [motion guide](../../apps/v4/components/artifact/MOTION.md) or [review record](review.md). The library opens with Button, Input and Dropdown Menu. Try these controls in the same form before choosing another pattern.

## Workspace components

- [File Explorer](catalogue.md#file-explorer) uses unique nonempty IDs and an empty children array for an empty folder. Pass `onChange` to enable local imports, creation and moves. Imported files retain their File objects in memory. The demo never uploads them or changes files on disk. Use Move for touch or keyboard access.
- [Notification Center](catalogue.md#notification-center) accepts category and calendar date metadata. Undo restores the most recently dismissed notice in its original position.
- [Filter Bar](catalogue.md#filter-bar) uses the same field definitions for rendering and matching. Filters combine across fields. Any selected option can match within a multi-select field. Dates use YYYY-MM-DD and include both endpoints. Supply `render` and `matches` for a custom field.
- [Expandable Screen](catalogue.md#expandable-screen) takes a focusable button or card that forwards its ref. Keep draft values in the parent if they should survive closing. The screen measures the trigger on open and close and uses its current fill and radius.

Run `node --import tsx productivity-dom-test.mjs` from the artifact directory to check these examples in a simulated DOM.

## Building a screen

Import the client components from [the public entry point](../../apps/v4/components/artifact/index.ts). Keep a single theme per document so menus rendered into the document body inherit the active appearance. Apply the project’s Tailwind preflight before the component styles.

~~~tsx
import { Button, Input } from "@/components/artifact"

export function EditionSearch({ dark }: { dark: boolean }) {
  return (
    <div className="am" data-dark={dark}>
      <form className="am-line" role="search">
        <Input label="Edition" name="q" type="search" />
        <Button type="submit">Search</Button>
      </form>
    </div>
  )
}
~~~

The form uses browser GET submission to the current route. In an application, connect its submit action to the existing search handler. For a vertical form, switch the wrapper to `.am-stack`. Apply `data-size` on a group or pass `size` on one control. Compact controls are 26, 30 and 44 CSS pixels high. Coarse pointers use the large height.

## Theme ownership

[theme.ts](../../apps/v4/components/artifact/theme.ts) owns default values, presets, export formats and conversions. [tokens.css](../../apps/v4/components/artifact/tokens.css) is generated from the same definitions as Studio previews and exported themes. Change the theme source and run `node sync-theme.mjs` from that directory. Run `node sync-theme.mjs --check` to detect drift. Studio saves changes locally and synchronizes open tabs. If storage rejects a write, download the theme preset before closing the tab. Both the preset and Design tokens JSON can restore settings. CSS variables, Tailwind v4 and shadcn exports support integration.

| Decision | Primitive or source | Use in components |
| --- | --- | --- |
| Neutral surfaces | Warm paper, deep green-gray night | Pair `--ink` with `--paper`, `--fog` or `--stock`. Use `--gray` for supporting copy. |
| Emphasis | Graphite and lime | Always pair `--primary` with `--on-primary` and `--accent` with `--on-accent`. |
| Status | Green, red, focus pigment | Use `--success`, `--error` and `--focus` with a label or message. Keep the focus ring visible. |
| Spacing | Quarter-rem unit and Studio density | Use `--gap-label` within a field, `--gap-fields` between fields and `--gap-group` between groups. |
| Shape | 14px sheet and half-radius controls by default | Bind to `--sheet-radius` and `--control-radius`. Group by spacing and tone. Reserve rules for meaningful boundaries. |
| Entry and selection | Ink mixed into the current surface | Use `--field-fill`, `--field-hover` and `--field-focus`. A field with an error still needs its message. |
| Depth | Theme elevation and `--menu-shadow` | Keep local controls below veil, panel, popover and toast layers. Use the corresponding `--layer-*` tokens. |
| Icons | Lucide with `--stroke` | Size controls with `--control-icon`. Hide decorative icons from assistive technology and name icon-only controls. |

## Corners

Set Corners in Creator Studio to change both themes. A sheet uses the full setting and a control uses half. Setting it to zero squares both. Keep filled hover and selected states on the same silhouette as the resting control. Animated fills inherit the parent radius. Round only exposed corners on joined table rows and edge-mounted sheets. Preserve circles that convey function or data, including radio indicators, slider handles, chart points and clock faces.

## Interaction reference

| Action | Default feedback | Keep immediate |
| --- | --- | --- |
| Press a button | `--press` 120ms, label feedback inside a stable target | Focus, disabled and busy state |
| Enter a field | `--menu` 160ms for label and surface changes | Caret, typing, error description and focus ring |
| Open a menu | `--float-time` 200ms in and `--exit-time` 150ms out | Keyboard selection and return path |
| Change navigation | `--ink-motion` uses a 140ms fade | Current item semantics |
| Reveal a section | First exposure only | Content with reduced motion |

Use the shared reduced-motion path. Keep exported theme timing and portal behavior together. Check the live examples in Foundations when changing the presets.

## Updating the reference

Edit the relevant component and its example in the matching spec. From `apps/v4/components/artifact`, run `node usage.mjs` after changing example code, then `node --import tsx generate-reference.mjs`. Edit [guidance.mjs](../../apps/v4/components/artifact/guidance.mjs) to update both the live reference and generated usage guidance. The generator reads the catalogue, server-rendered examples, import signatures and CSS classes. Run `node --import tsx catalogue-test.mjs` to check all initial renders and the primary control contracts without a browser. Related selectors are an index for investigation. They can include shared rules or omit dynamically assembled names. Check inherited styles and nested controls in the linked source. From a full workspace, run `node --import tsx theme-storage-test.mjs` and `node --import tsx studio-dom-test.mjs` to exercise storage, editor controls, motion preferences and exports. Run `node theme-test.mjs`, `node build.mjs` and `pnpm exec tsc -p tsconfig.artifact.json --noEmit` before publishing.
