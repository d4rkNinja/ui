# pixelcn artifact — component handoff

Hand this file to the next agent. It lists every component, what it does,
where it lives, and how this branch changed the overlay behavior.

## Repo state

- Local path: `D:\Codeverse\pixelcn` · working branch: `droid/pixelcn-current-work`
- `origin` = `git@github.com:shadcn-ui/ui.git` (upstream, untouched `main`)
- `fork` = `git@github.com:d4rkNinja/ui.git` (all work pushed here)
- Latest commits: `b3d93c716` registry publish, `0d2f0fdfd` morph comments,
  `e15b68d47` sheet/tray morph, `3be2bf244` expandable overlay CSS.
- GitHub registry: root `registry.json` + `registry/pixelcn/*.tsx` are live at
  `raw.githubusercontent.com/d4rkNinja/ui/droid/pixelcn-current-work/`
- Install commands (ref needed until merge to `main`):
  `npx shadcn@latest add "d4rkNinja/ui/expandable-sheet#droid/pixelcn-current-work"`
  (same pattern for `expandable-drawer`, `expandable-sidebar`)
- What this branch owns: shared expandable open (`motion.css`, `MOTION.md`),
  trigger-to-sheet morph (`motion.ts` `useExpandableSheet`, `surfaces.tsx`
  `Overlay`/`Tray`), step-by-step comments, and the three registry ports.
  Everything else listed below predates this branch.

## How the library is organized

- Public entry: `apps/v4/components/artifact/index.ts` (`"use client"`,
  imports `artifact.css`, re-exports every module below).
- Single CSS entry: `artifact.css` imports `tokens.css` + one file per module.
  It must load for portaled content; the drawer/sheet morph reads
  `--edge-time` / `--ease-edge` from the panel stylesheet.
- Theme root: wrap pages in one `.am` element, `data-dark="true"` for night,
  `data-size="small|medium|large"` for control sizing. Tailwind v4 Preflight
  assumed. Studio theming: `theme.ts` + `node sync-theme.mjs`.
- Examples: every `*-spec.tsx` holds live variants; `usage.mjs` rebuilds
  `usage.ts` (169 copyable snippets) and type-checks them in virtual files.
- Verification: `node build.mjs` (65 spec components, exports, CSS tokens),
  `tsc --noEmit -p apps/v4/components/artifact/tsconfig.artifact.json`,
  browser suites need the gallery on `:4000`
  (`check.mjs`, `audit.mjs`, `motion-test.mjs`, `overlay-test.mjs`, profile at
  port 4198). Visual baselines were recorded on Windows Chrome.

## Overlay behavior this branch added (read first)

- Shared expandable open: `@keyframes am-expand` scales the independent
  `scale` property only (0.9 → 1; 1 for edge sheets/trays/veils). Covers
  popups, combobox layers, submenus, hints, nav layers, panels, trays, veils,
  toasts. Inner children blur+lift with stagger on `:nth-child(2)` / `n+3`;
  `transition:none` on closed/starting/ending and `:has(:focus-visible)`.
- Trigger morph (FLIP, WAAPI, no library): `useExpandableSheet("side"|"tray")`
  captures the trigger rect on `onClickCapture`, waits 2×rAF for the placement
  transition to commit, measures the mounted panel via `findPanel` (prefers
  `data-state != closed`, filters `getClientRects()`), then animates
  `rotate/scale/translate` + opacity to identity. Never pauses the CSS
  `transform` transition; never touches Radix/Vaul exit presence, drag,
  focus trap, Escape, scroll lock. Reduced motion (`useSyncExternalStore`,
  SSR snapshot `true`) and `:focus-visible` skip the morph silently.
- Wiring: `surfaces.tsx` `Overlay` (`sheet` → Radix Dialog `.am-panel.side`)
  and `Tray` (Vaul Drawer `.am-tray`) wrap in `<span className="am-expandable"
  data-expandable onClickCapture>`; `.am-expandable` is `display:contents`.
- `Sidebar`/`ResponsiveSidebar` are inline rails (no portal, no morph). For a
  mobile drawer variant use the sheet item instead.
- Registry ports under `registry/pixelcn/` are self-contained (own `cx`, own
  token fallbacks) — the in-repo files above are the source of truth.

## Full component inventory

Format: Name — purpose — key props/notes — file.

### Actions (controls.tsx + forms.tsx)

- ActionText — press feedback label that animates independently of selection
  and dismissal; wrap text runs with it — `controls.tsx`
- Button — solid / quiet / danger / icon / text, `busy` spinner, sizes via
  `kind`, `size`, `busy`, `disabled`
- Hint (Tooltip) — reversed micro-label on a bounded slip, `label` + trigger
  child; Radix Provider/Root/Trigger/Portal/Content/Arrow
- Spinner — rotating optical segments, `label`, `size`
- Meter — graduated progress with completion readout, value/max
- Scale — slider selecting from a value array + step; single value = line,
  ticks, or stops; `label`, `value`, `onValueChange`, `step`
- Lever — toggle switch with sliding ON/OFF lettering
- Tick — ink-square checkbox with cutout check and mixed bar (Radix Checkbox)
- Radios — concentric-ring radio group with central mark, `items`, `value`,
  `onValueChange`
- Segments — tab-like segmented control, `label`, `items`, `value`
- Entry — text input with end mark, search tint, reversed password; kinds via
  `Paper`/`Directory`/`Finder`/`Passcode` variants
- ButtonGroup — joined action strips with dividing rules, horizontal/vertical
- Label — required/optional marginal annotation for fields
- Field — printed legend with rule + help line grouping choices
- Form — folio header, grouped choices, validation states
- InputGroup — unit suffixes and identifier prefix combos
- NativeSelect — dashed selection line, compact stock label
- Toggle — tinted pressed state, grid/independent, sizes
- Skeleton — cutout line/plate silhouettes and density mask while loading

### Overlays (surfaces.tsx + layers.tsx; registry ports in registry/pixelcn/)

- Overlay (Dialog) — bounded center edit sheet with status line; `sheet={false}`
  plain dialog, `sheet` = edge-bound inspector — `Surface {title, children,
  trigger}`
- Sheet (registry: expandable-sheet) — side sheet morphing out of its trigger;
  sides top/right/bottom/left, close button — install via
  `expandable-sheet`
- Tray (Drawer; registry: expandable-drawer) — bottom drawer morphing up;
  grip, ruled title, scrollable body, fixed footer actions (Vaul)
- Confirm (AlertDialog) — discard/archive warning with separate cancel action
- Palette (Command) — grouped action index with cmdk search + keyboard legend
- Annotation (Popover) — bounded specification sheet aligned to its trigger
- ActionBar (Menubar) — compact edition command bar with tinted active state
- ActionMenu (DropdownMenu) — text actions with selection feedback
- ContextActions (ContextMenu) — right-click anchored action list
- Notice (Alert) — status name + icon + single keyed edge; tones
  success/error/warning/info
- Notifications (Toast/Sonner) — status edge, close action, live announcement;
  `Sonner({id})` toaster + `notify(toasterId, message, tone)`
- Portrait (Avatar) — engraved geometric initials or photo crop,
  `name/seed/photo/size`
- Profile (HoverCard) — contributor engraving + role details on hover
- IndexTabs (Tabs) — edition tabs with active rule
- Chapters (Accordion) — numbered chapter rules, rotating index mark
- Slides (Carousel) — sequential plate numbers, indexed arrows (Embla)
- Split (Resizable) — perforated grip separating two prints
- Scroll (ScrollArea) — ink thumb with coral leading edge
- Sidebar (registry: expandable-sidebar) — workspace rail: expanded list vs
  compact icon rail, counts, sections disclosure; no portal

### Forms advanced (advanced-forms.tsx)

- MultiSelect / TagInput — multi-value pickers with removable tokens
- NumberInput / CurrencyInput — stepped numeric entry with units
- PasswordInput — visibility toggle, reversed field
- ColorPicker — swatch grid + custom value
- DateTimeRangePicker — calendar + time range combo
- FileUpload — drop zone with file list states
- Stepper — numeric stepper control
- MultiStepForm — wizard with step state and validation gates
- CountrySelector — searchable country list
- DynamicFormBuilder — schema-driven `DynamicField[]` form renderer
- InlineEditable — click-to-edit text with commit/cancel
- Rating — star/grade input

### Data display (data.tsx + advanced-data.tsx)

- Trend — labeled sparkline per value; give every value a label
- Analytics — full chart figure with graduated screen + precise readings
- Calendar — pigment range strip, type-led month nav; Range/Unmarked/Popover
- DatePicker — compact date field opening the calendar popup
- Pagination — folio numbers with vermilion position bar
- Ledger — indexed rows, sortable usage bars, page selection; unique row
  names, 0–100 percentages
- DataTable — sortable/filterable grid over `DataColumn<T>`, row ids
- TreeTable / TreeView — hierarchical rows/nodes with expand/collapse
- VirtualizedList — windowed long-list renderer (5000-row demo in spec)
- FilterBuilder — rule-based query builder (`FilterRule`, `matchesFilter`)
- SearchToolbar — search field + filter affordances
- Timeline / ActivityFeed — elapsed-time event columns and feed rows
- MetricCard — single KPI with sparkline/microchart
- ComparisonTable — side-by-side value columns
- PropertyInspector / InspectorField — labeled editable property rows
- DescriptionList / KeyValuePanel — aligned definition/value layouts
- Heatmap / Sparkline / Microchart — density and series mini-plots

### Navigation (workspace.tsx + documents.tsx + plates.tsx)

- ApplicationShell — full app frame composing nav + content regions
- ResponsiveSidebar / MobileNavigation / DockNavigation — layout nav variants
  (inline rails, not portaled sheets)
- FloatingActionToolbar — contextual action cluster
- SplitView / MasterDetail — two-pane layouts with selection sync
- StatusBar — bottom status strip
- SettingsLayout — settings nav + panel layout
- NotificationCenter — notification list panel
- CommandCenter — command palette surface variant
- DashboardGrid — widget grid layout
- KanbanBoard — drag columns of `KanbanItem`
- FileExplorer — file tree over `ExplorerEntry`
- Navigation (NavigationMenu) — numbered chapter list with submenu counts
- Bubble — margin-ruled message exchange/correction/quiet threads
- Direction — mirrored typesetting + logical spacing (LTR/RTL demo)
- Item — numbered records with aligned actions
- Kbd — keycap baseline, paper/ink/small/large
- Marker — section index with registration rules
- Message / MessageScroller — author line + time + file metadata; transcript
  window with jump-to-latest
- Separator — registration rule, horizontal/vertical perforated cut
- AspectRatio — cropped halftone with physical output dimensions
- Breadcrumb — numbered register + inline slash path

### Records and content (records.tsx + cards.tsx + documents.tsx)

- Information — generic info card layout
- CodeBlock — language strip, numbered lines, copy feedback
- Trace — elapsed-time columns with proportional marks
- Questionnaire — large prompt, numbered step, divided options
- Attachment — file index, type stamp, removable record
- Collection / Signal / Identity / Feature / Editorial / Stamp / Blank —
  print compositions: contour plate + metadata, coral marker scale, identity
  sheet, reversed optical print, stamps, empty register
- Print / Wave / Screen / Colophon / Orbit / Signature — procedural artwork
  primitives (relief, waveforms, halftone screen, marks, seeded initials)

### Impressions / print graphics (impressions.tsx)

- HalftoneImage / HalftonePortrait / DitheredImage — screened image treatments
- MicrographicStatus — tiny status glyph
- GraphicIdentityCard / SpecimenCard / TechnicalInformationCard — identity,
  specimen, and spec-sheet cards
- DotMatrix / SegmentedMeasurement — dot and segmented readouts
- ArtifactTicket / ArtifactPass — ticket/pass artifacts
- GraphicProgress / PigmentLabel — graphic progress + pigment swatch label
- EditorialEmpty / AbstractLoader — empty register + abstract loading state

### Interactions (interactions.tsx)

- EmptyState — also used for empty data-table queries
- AnimatedCounter — rolling number transitions
- Gauge — dial readout
- RulerSlider — continuous vs stepped scale handles
- ImageCompare — before/after wipe
- CardStack — swipeable proof stack (Review desk)
- CopyButton — clipboard feedback (simulated in tests)
- HoldToConfirm — press-and-hold destructive confirm
- SwipeActions — swipeable row actions
- ExpandableSearch — collapsed → expanded search field
- ReactionBar — emoji/grade reactions
- OnboardingChecklist — stepped checklist with progress

### Motion lab, blocks, screens (press/insights/editions/schedule/dispatch)

- ContourField / PrintMixer — draggable sun + contour lines; settings mixer
- CoverFlow — 3D cover carousel over field studies
- ReorderableList — drag-to-reorder list (dnd-kit)
- SignaturePad — stroke capture (`Mark {strokes, initials}`)
- EditionProof — proof preview with mark overlay
- PressRoom — exports signed SVG artwork
- BrushChart / DonutChart / WaffleChart / SlopeChart / ChannelBreakdown /
  PeriodExplorer / EditionAnalytics — analytic charts; EditionAnalytics
  exports CSV
- TimeDial / DateReel / AvailabilitySlots / BookingForm / DailyAgenda /
  StudioCalendar — scheduling flow pieces
- PriorityPicker / ResolutionToggle / ReplyComposer / TriageQueue /
  ConversationPanel / DispatchInbox — support-dispatch flow pieces
- PaperSwatches / QuantityStepper / PrintLoupe / DeliveryTracker /
  EditionConfigurator / OrderSummary / EditionShop — print-shop flow pieces

### System / tooling (not components)

- motion.ts — `motion` tokens, `watchStack`, `bindActionText`,
  `useExpandableSheet`, `useReorderMotion`, `usePreviewMotion`,
  `arriveCollection`
- metrics.ts — `placement` (sideOffset, collisionPadding, delays),
  `screen` geometry, `swatches` inks
- theme.ts — `defaults`, `presets`, `ranges`, `options`, `parseTheme`,
  `variables`, `themeCSS`, `install` (npm string), `siteTokens`, `formats`
- studio.tsx — Creator Studio editor, `useThemeEditor`; `sync-theme.mjs`
  regenerates tokens; `stored-theme.ts` persists to localStorage
- gallery.tsx / catalogue.tsx / showcase.tsx / reference.tsx — gallery,
  proofs, sizing, motion-lab, blocks, screens composition views
- devices.tsx — device width constraints for previews
- publication-theme.tsx — publication theme surface
- build.mjs / usage.mjs / check.mjs / audit.mjs / *-test.mjs — build, snippet
  extraction, composition checks, visual audit, browser suites
- MOTION.md — expandable + morph motion contracts and profiling guide
- COVERAGE.md — per-component treatment, tokens, visual, states, layout,
  a11y, tests matrix (links need `:4000` running)
