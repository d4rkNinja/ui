# Artifact Modernism

[System guide](../../../../docs/system/README.md) · [Component reference](../../../../docs/system/catalogue.md) · [Brand and typography](../../../../docs/system/brand/README.md)

Browse [158 components](http://localhost:4000/artifact#components), [309 live variants](http://localhost:4000/artifact#proofs), [41 compositions](http://localhost:4000/artifact#compositions) or the [sizing examples](http://localhost:4000/artifact#foundations). Select a caption to open its component page. Ctrl/⌘ K searches the current collection. The [coverage checklist](./COVERAGE.md) links each component to its interactive examples.

See the [motion guide](./MOTION.md) for shared presets, interaction decisions and profiling instructions. Try the [live examples](http://localhost:4000/artifact#foundations) with and without reduced motion.

## Creator Studio collections

Explore [18 motion studies](http://localhost:4000/artifact#category/motion-lab), [10 blocks](http://localhost:4000/artifact#blocks) and [5 full screens](http://localhost:4000/artifact#screens). Open any example in Creator Studio, switch devices or hide the editor for a larger preview. Restart clears the current example. Data, messages, bookings and orders are local to each preview. [Press Room](http://localhost:4000/artifact#studio/press-room) exports signed SVG artwork and [Edition Analytics](http://localhost:4000/artifact#studio/edition-analytics) exports CSV data.

Run node showcase-test.mjs against the local preview server for the Studio collection checks. The standalone browser tests are editions-test.mjs, insights-test.mjs and schedule-test.mjs.

## Interactions

Browse [12 interactive components](http://localhost:4000/artifact#category/interactions) or [open the Review desk](http://localhost:4000/artifact#studio/review-desk). Search the queue, swipe the stack, approve proofs and undo the last approval. The queue uses sample content and resets when you leave the scene. The empty-state component also appears when a data-table query has no results.

Run `node interactions-test.mjs` with the development server running. The clipboard is simulated in this test.

## Creator Studio

[Open Studio](http://localhost:4000/artifact#studio) to edit the shared system. Start from Carbon, Blueprint, Letterpress, Newsprint or Cobalt Screen. The moon button switches which palette you edit. Choose a scene or a component, then use the three device buttons to constrain its available width. The browser stores the active theme, named saves and duplicates locally. Saving with the same name replaces that save. Undo and redo cover the last 100 theme states in this tab.

Download [the source ZIP](http://localhost:4000/artifact/source) and follow its README to install the components and the CSS exported by Studio. Preset and design token JSON can be imported. Tailwind v4 and shadcn exports include mappings to framework colors. Use the same font files on each device for identical text metrics.

For developers, edit defaults in `theme.ts`, then run `node sync-theme.mjs` with Node 22.18+ to regenerate the standalone token declarations. After editing examples run `node usage.mjs` to extract and type-check usage snippets. The additional suites are `studio-test.mjs`, `advanced-forms-test.mjs`, `advanced-data-test.mjs` and `workspace-test.mjs`.

## Sizing and layout

Set `size="small"`, `size="medium"` (default) or `size="large"` on the control. To size a whole form together, set `data-size` on its wrapper inside `.am`. Use `.am-line` for wrapping rows of fields and buttons, and `.am-stack` for vertical groups. Native numeric size attributes remain available on inputs and native selects.

| Size   | Height | Inline padding | Text | Icons | Gap |
| ------ | -----: | -------------: | ---: | ----: | --: |
| Small  |     26 |              4 |   11 |    12 |   4 |
| Medium |     30 |              8 |   12 |    14 |   4 |
| Large  |     44 |             12 |   13 |    16 |   4 |

These are CSS pixels for the default Compact density. Select Balanced or Comfortable under Dimensions in Creator Studio for roomier controls. Coarse pointers use the large minimum control height. The square arrow tile and icon-only controls reserve their own space. Textareas and surfaces grow with content. The drawer fits the viewport up to 704px and keeps actions outside its scroll region. The calendar popup fits seven columns up to 340px. Scrollbars use a contrasting ink thumb with a lime marker on supported browsers. System-managed overlay scrollbars may be hidden until scrolling.

`tokens.css` defines surfaces, typography, spacing, controls and motion. `metrics.ts` supplies numeric primitive options and print geometry. `responsive.css` handles gallery breakpoints and narrow containers. The public entry point is `index.ts`.

## Reading the collection

The 41 figures alternate between self-contained objects and controls placed directly on the page. The first three show how the same type contrast works for a measurement, a collection label and a statistical record.

- **Signal** uses a coral position marker and a graduated scale. The screen above it changes density with output level and clears when monitoring is off. The two rounded lines at the foot are a printer’s mark.
- **Alpine Studies** places the title, location, sun and procedurally drawn relief on one sheet. The arrow opens the plates.
- **Traffic** compares the selected period with the immediately preceding period. Focus the chart and use Left or Right to read each daily count. The black stroke encodes the value. The dot size varies with vertical position.
- **Print queue** assigns one dot to each of 84 plates. Pause and resume preserve the count.

The `Scale` component selects its track from the value array and step. Two values give a range. For a single value, a fractional step gives a continuous line, a unit step gives graduated ticks, and a larger step gives separate stops. The arrow keys move by the specified step.

## Visual consistency audit

Use the opening three figures for scale and contrast, the actions for press feedback and the calendar for selection. Sheets use a 14px corner, small controls generally use 7px, and ink markings can have square ends. Circles have a specific job, such as marking a date or showing a point on a scale. The Foundations view reads its pigment samples from the active theme.

This table follows the Compositions view.

| Figures                                 | Design decision                                                                                                                      |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| 01–03 · Signal, collection, traffic     | Retain the measured scale, illustrated cover and plotted data. Keep the large pigment field on the illustrated cover.                |
| 04–06 · Actions, fields, calendar       | Keep the black primary action and marked dates. Group tools with spacing and use soft fields with visible focus.                |
| 07–09 · Ink directory, selection, range | Put pigments beside their ink names. Keep search rectangular and reserve the range strip for the selected interval.                  |
| 10–12 · Tabs, ledger, identity          | Use narrow selection rules, tabular numbers and a monochrome access mark with a separate serial.                                     |
| 13–15 · Overlays, alerts, progress      | Use neutral sheets with contrasting headers. A symbol, text label and narrow edge distinguish each alert.                            |
| 16–18 · Command, menus, contributor     | Pair shortcut notation with the command title. Use indexed options and repeat the contributor's mark in the hover card.              |
| 19–21 · Form, verification, stamps      | Group fields with spacing. Use a filled active digit cell, aligned stamps and individual engraved marks.                       |
| 22–24 · Chapters, sidebar, breadcrumbs  | Use numbered entries, a narrow active rail and stepped hierarchy respectively.                                                       |
| 25–27 · Plates, panels, print queue     | Use one paper color across slides, a perforated divider for resizing and one rectangular impression per printed plate.               |
| 28–30 · Feature, editorial, empty state | Use a reversed optical print, a small yellow volume label and an empty register with a zero count.                                   |
| 31–33 · Error, record, comparison       | Mark the missing plate with vermilion registration strokes. Align record values and use square-ended series with different patterns. |
| 34–36 · Navigation, messages, questions | Give menu groups a count, separate replies with rules and place the current question above its response row.                         |
| 37–39 · Code, trace, pricing            | Keep line numbers and timing annotations subordinate. Isolate the price with paper contrast and its currency unit.                   |
| 40–41 · Measurement, draft              | Keep distinct handles for continuous and stepped scales. Use a neutral draft sheet and reserve warning ink for discarding changes.   |

## Using components in v4

Import the client entry point and wrap the page in one `.am` theme root. Set `data-dark` on that root to theme the page and its portaled controls together. Use a single appearance per document. The stylesheet assumes Tailwind v4 Preflight.

```tsx
"use client"

import { useState } from "react"

import { Button, Lever, Notice, Scale } from "@/components/artifact"

export function ProofSettings() {
  const [ink, setInk] = useState([65])
  const [saved, setSaved] = useState<number>()

  return (
    <section className="am am-stack" data-dark={false}>
      <Scale label="Ink coverage" value={ink} onValueChange={setInk} />
      <label>
        <Lever defaultChecked /> Include crop marks
      </label>
      <Button onClick={() => setSaved(ink[0])}>Proof</Button>
      {saved !== undefined && <Notice tone="success">Proof at {saved}%</Notice>}
    </section>
  )
}
```

- `controls.tsx` contains form controls, segmented inputs, button treatments, loading and measurement.
- `surfaces.tsx` contains anchored and modal layers, navigation, panels, identity and notifications.
- `data.tsx` contains dates, charts and tables. Give Trend a label for each value. Use unique row names and percentages from 0 to 100 in Ledger.
- `records.tsx` contains structured content, local messages, file metadata, comparison charts and questionnaires.
- `cards.tsx` and `graphics.tsx` contain the print compositions, stamps and procedural artwork.

Gallery values are sample data. Changing filters remounts hidden examples. Notes and attachments stay in memory. The theme preference uses local storage. This collection is authored separately from the generated shadcn registry.

## Verification

From this directory, run `node build.mjs` to generate the production ES module and stylesheet under `apps/v4/build/artifact`. The build checks public exports and CSS tokens. Run `pnpm exec tsc -p tsconfig.artifact.json` for strict type checking.

Start the v4 development app on port 4000 and set `PUPPETEER_EXECUTABLE_PATH` if Chrome is outside Puppeteer's cache. Run `node check.mjs` for the 41 compositions and `node audit.mjs` for the catalogue. The audit supports individual runs with `actions`, `overlays`, `scan`, `layout` and `visual`. The visual baseline uses Chrome on Windows and may change with local fonts or browser versions. Review rendered output before replacing the baseline with `node audit.mjs record`.

The check exercises keyboard and pointer interaction, chart values, filtering, overlays, form validation and reduced motion. It checks eight viewport widths and opens each figure independently at 320px.
