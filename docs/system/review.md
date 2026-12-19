# Pixelcn redesign review

The production build and source checks passed. Final appearance and browser behavior remain unverified. Browser testing stopped on request during the initial review.

## Scope

The deployed Pixelcn homepage, catalogue, component details, compositions, blocks, screens and Creator Studio share components with the Next.js app. This pass covers that product. Upstream shadcn templates, classic example routes and unrelated packages remain outside the migration. No publication, deployment or data migration took place.

The direction uses warm paper, green-gray night surfaces and the familiar lime accent. Controls use spacing and soft fills. Keyboard rings, state indicators, meaningful chart strokes, the interactive contour illustration and the existing logo remain. Existing Geist and Geist Mono files supply typography. No custom font, alternate brand exploration or standalone motion film was produced.

## Findings and changes

The four accessibility and layout findings came from the initial build. The Print desk issue surfaced during the redesign. Each change is implemented. The final visual and keyboard outcomes still need confirmation.

| Priority | Surface and evidence | Expected and observed | Correction |
| --- | --- | --- | --- |
| Major | Home, dark, 320 and 1440 | Small pill text should reach 4.5 to 1. Five elements per width measured 1.08 to 1. | Use the accent foreground on lime. The updated theme test checks the foreground pair. |
| Major | Search, 320, 768 and 1440 | Escape should restore the invoking link. Focus returned to the document body. | Save and restore the connected invoker when the shortcut opens the palette. |
| Moderate | Reorderable List, both themes | The hidden status span widened the page by 18, 19, 31 and 35px at 320, 375, 430 and 768. | Position the live region within its list. |
| Moderate | Press Room index at 320 | The selected item should be visible. It occupied x356–452 beyond the index edge at x310. | Adjust the index scroll position on selection and resize. |
| Regression | Creator Studio Print desk | Reordering the library caused the print scene to display the three featured controls. | Select the three original print cards by name. Both theme renders include their identifying text. |
| Design request | Fields, menu triggers, navigation and buttons | Underlines, markers, diagonal hatching and repeated dividers competed with labels. | Use shared field fills, quieter groups, a floating menu surface and short state transitions. |

## Evidence

The local, ignored `.design-system/review-before` directory contains 4,875 baseline viewport records with JPG, accessibility tree and layout JSON. Playwright ran against a local Pages build at widths 320, 375, 430, 768, 1024, 1440 and 1920 with light and dark themes. Main and detail routes completed both modes. Some dark Studio examples were interrupted. Only selected images received manual inspection. The initial axe checks covered home, components, Studio and five screens at 320 and 1440. The local `.design-system/review.md` records the probes and limitations. No final screenshot comparison was made.

| Final check | Result |
| --- | --- |
| Local Vite production preview | Both entry points, six linked assets, local fonts, artwork and the download responded over HTTP. All 69 archive entries were read and the packaged Artifact sources matched the working files byte for byte. |
| `node --import tsx catalogue-test.mjs` | React server rendering passed for 303 variants and 169 component detail panels, plus 175 Studio scenes in both modes. Checked the Studio links on blocks and screens, busy and disabled buttons, linked errors, locked fields, dropdown semantics and the original print cards. |
| `node usage.mjs` | Regenerated and type-checked all 169 copyable examples with no change to their existing source. |
| Documentation integrity | All 169 entries include the nine required sections and a TypeScript example. Local file links resolved. All four brand variants and the favicon parsed as SVG. |
| Library build with `node build.mjs` | Passed public export and CSS token checks |
| Pages build with `node --import tsx pages-site/build.mjs` | Passed and generated the source ZIP. Vite flagged two minified JS chunks at 707 and 518 kB. |
| `tsc -p tsconfig.artifact.json --noEmit` | Passed for the library and Artifact page |
| ESLint on changed JS and TypeScript sources | Passed |
| `node theme-test.mjs` | Passed default text and surface contrast pairs in both modes, presets, schema validation and Tailwind compilation |
| `node --import tsx generate-reference.mjs` | Generated 169 catalogue entries. The class-based selector index has limits described in the reference. |
| `git diff --check` | Passed for tracked product files |

The Node rendering checks cover initial markup. They do not exercise layout, hydration, animation timing or event dispatch.

An early homepage revision was checked at all seven widths in both modes. It had no detected page overflow. Its saved control captures in .design-system/identity-*.png predate the last styling changes. An intermediate build also passed the standalone control state, advanced data, advanced form, workspace and insights browser tests. Those results predate the final palette and layout changes. Full Next.js production compilation and final browser interaction, motion, clipping and screen-reader checks were not run.

## Token mapping

[Component roles](README.md) map to the generated theme. [Homepage tokens](../../apps/v4/components/pixelcn-tokens.css) hold fixed image overlays and layout dimensions. The migration inventory scanned 114 files in the Artifact directory, Pages entries and homepage folder. It found zero imports from the configured legacy UI path. The 29 remaining raw occurrences were replay fallback colors, color picker values and generated examples, test values and print pigments. This scan does not certify every CSS declaration or route in the monorepo.

## Remaining work

Two JS chunks exceed Vite’s warning threshold. Profile cold loads before splitting the catalogue. Final browser validation was waived, so the four accessibility and layout corrections above carry no final runtime verdict.
