---
name: pixelcn-overlays
description: Install and reuse the full pixelcn component library in any project via the shadcn CLI — 154 components covering actions, overlays, forms, data display, navigation, records, print graphics, interactions, charts, shop, scheduling, and dispatch, led by the expandable Sheet, Drawer, and Sidebar with trigger-morph opens. Use when adding any pixelcn component to another codebase, when picking which components to port, or when reusing pixelcn overlay motion. Triggers on "expandable sheet", "pixelcn", "trigger morph", component names below, and shadcn registry installs from d4rkNinja/ui.
---

# pixelcn components

154 components with one visual language (print-shop modernism: ink fields,
ruled dividers, pigment accents, tabular numbers) and one motion system
(shared expandable open + trigger morph on sheets and drawers, reduced-motion
fallbacks throughout). Install per component via the shadcn CLI — each item
is self-contained with its own deps declared.

## Install

Run in any shadcn-initialized project (React 19, Tailwind v4):

```bash
npx shadcn@latest add d4rkNinja/ui/expandable-sheet
npx shadcn@latest add d4rkNinja/ui/expandable-drawer
npx shadcn@latest add d4rkNinja/ui/expandable-sidebar
```

While these live on a branch, pin the ref:

```bash
npx shadcn@latest add "d4rkNinja/ui/expandable-sheet#droid/pixelcn-current-work"
```

Preview before installing, same as any third-party registry item:

```bash
npx shadcn@latest view d4rkNinja/ui/expandable-sheet
npx shadcn@latest add d4rkNinja/ui/expandable-sheet --dry-run
```

What the CLI adds: one file under your `ui` alias, the npm deps
(`radix-ui` for the sheet, `vaul` for the drawer, `lucide-react`), and the
two CSS rules below merged into your global stylesheet. No `utils/cn`
dependency — each file ships its own `cx` joiner.

## Use

Side sheet:

```tsx
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/expandable-sheet"

<Sheet>
  <SheetTrigger asChild>
    <button type="button">Open sheet</button>
  </SheetTrigger>
  <SheetContent side="right">
    <SheetHeader>
      <SheetTitle>Plate record</SheetTitle>
      <SheetDescription>Cotton rag, 240 gsm.</SheetDescription>
    </SheetHeader>
    <p>Your content.</p>
  </SheetContent>
</Sheet>
```

Bottom drawer — same shape, `vaul` owns drag and dismissal:

```tsx
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
} from "@/components/ui/expandable-drawer"

<Drawer>
  <DrawerTrigger asChild>
    <button type="button">Open drawer</button>
  </DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Export format</DrawerTitle>
      <DrawerDescription>Pick a format.</DrawerDescription>
    </DrawerHeader>
    <p>Your content.</p>
  </DrawerContent>
</Drawer>
```

Workspace rail — no portal, no morph; expanded list ↔ collapsed icon rail
with a sections disclosure (`items`, `counts`, `defaultCollapsed`,
`onChange`). On mobile pair it with the sheet above.

```tsx
import { ExpandableSidebar } from "@/components/ui/expandable-sidebar"

<ExpandableSidebar items={["Overview", "Collections", "Plates"]} counts={{ Plates: 24 }} />
```

## How the morph works (do not reimplement)

1. Click capture records the trigger rect — the portal does not exist yet.
2. Two `requestAnimationFrame`s later the mounted panel is measured (one
   frame can still catch it off-canvas and double-count the slide).
3. WAAPI animates `rotate/scale/translate` + opacity to identity above the
   running CSS slide, then releases (no fill mode, pixel-identical rest).
4. The CSS `transform` transition is never paused, so Radix/Vaul exit
   presence, Vaul drag velocity, focus trap, Escape, and scroll lock keep
   working — the hook only reads rects and adds a one-shot animation.
5. Bail paths (all silent, plain slide wins): closed before paint, resize
   mid-morph, unmounted trigger, zero-size rects, `prefers-reduced-motion`,
   `document.activeElement` matches `:focus-visible`.

## Rules for reuse

- Keep the `.am-expandable` wrapper (`display: contents`, contributes no box).
- Keep `data-expandable-panel` on the content — the hook queries it, and the
  shipped CSS sets the `--edge-time` / `--ease-edge` tokens on it. Retheme by
  overriding those two tokens, not the keyframes.
- One `useExpandableSheet` instance per overlay; nested overlays each get
  their own.
- Titles stay required (`SheetTitle` / `DrawerTitle`) for accessibility.
- Never `preventDefault` the trigger click or call Radix/Vaul APIs from the
  capture handler — it only records a rect.
- Without `motion.ts` + the CSS, Sheet/Drawer still open with the normal
  slide. The morph is progressive enhancement, never a dependency.

## Every component and its purpose

Pick by purpose, then install only what you need. The three registry items
are installable today; the rest port as file copies from
`apps/v4/components/artifact/` with the CSS chain (`artifact.css` must load
for portaled content) until their registry items land.

### Overlays — installable now

- expandable-sheet — side sheet that morphs out of its trigger (FLIP
  shared-element open) above the standard slide; sides top/right/bottom/left,
  close button. `npx shadcn@latest add d4rkNinja/ui/expandable-sheet`
- expandable-drawer — bottom drawer that morphs up out of its trigger; Vaul
  owns drag, dismissal, focus, scroll lock. `npx shadcn@latest add
  d4rkNinja/ui/expandable-drawer`
- expandable-sidebar — collapsible workspace rail: expanded list vs compact
  icon rail, counts, sections disclosure; no portal, no morph, pair with the
  sheet on mobile. `npx shadcn@latest add d4rkNinja/ui/expandable-sidebar`

### Actions — buttons, inputs, toggles (`controls.tsx`, `forms.tsx`)

- ActionText — press-feedback label animating independently of selection
- Button — solid / quiet / danger / icon / text, `busy` spinner, 3 sizes
- Hint (Tooltip) — reversed micro-label on a bounded slip
- Spinner — rotating optical segments loading indicator
- Meter — graduated progress with completion readout
- Scale — slider from a value array + step (line, ticks, or stops)
- Lever — toggle switch with sliding ON/OFF lettering
- Tick — ink-square checkbox with cutout check and mixed bar
- Radios — concentric-ring radio group with central mark
- Segments — tab-like segmented control
- Entry — text input with end mark, search tint, reversed password; Paper /
  Directory / Finder / Passcode variants
- ButtonGroup — joined action strips with dividing rules
- Label — required/optional marginal field annotation
- Field — printed legend with rule + help line
- Form — folio header, grouped choices, validation states
- InputGroup — unit suffixes and identifier prefix combos
- NativeSelect — dashed selection line, compact stock label
- Toggle — tinted pressed state, grid/independent, sizes
- Skeleton — cutout line/plate loading silhouettes

### More overlays — dialogs, menus, notifications (`surfaces.tsx`, `layers.tsx`)

- Overlay (Dialog) — bounded center edit sheet; `sheet` flag = edge inspector
- Confirm (AlertDialog) — discard/archive warning with separate cancel
- Palette (Command) — grouped action index with search + keyboard legend
- Annotation (Popover) — bounded spec sheet aligned to its trigger
- ActionBar (Menubar) — compact command bar with tinted active state
- ActionMenu (DropdownMenu) — text actions with selection feedback
- ContextActions (ContextMenu) — right-click anchored action list
- Notice (Alert) — status name + icon + single keyed edge, 4 tones
- Notifications (Toast/Sonner) — status edge, close action, live announcements
- Portrait (Avatar) — engraved geometric initials or photo crop
- Profile (HoverCard) — contributor engraving + role details on hover
- IndexTabs (Tabs) — edition tabs with active rule
- Chapters (Accordion) — numbered chapter rules, rotating index mark
- Slides (Carousel) — sequential plate numbers, indexed arrows
- Split (Resizable) — perforated grip separating two prints
- Scroll (ScrollArea) — ink thumb with coral leading edge

### Advanced forms (`advanced-forms.tsx`)

- MultiSelect — multi-value picker with removable tokens
- TagInput — freeform token entry
- NumberInput — stepped numeric entry with units
- CurrencyInput — money entry with currency units
- PasswordInput — visibility toggle, reversed field
- ColorPicker — swatch grid + custom value
- DateTimeRangePicker — calendar + time range combo
- FileUpload — drop zone with file list states
- Stepper — numeric stepper control
- MultiStepForm — wizard with step state and validation gates
- CountrySelector — searchable country list
- DynamicFormBuilder — schema-driven `DynamicField[]` renderer
- InlineEditable — click-to-edit text with commit/cancel
- Rating — star/grade input

### Data display (`data.tsx`, `advanced-data.tsx`)

- Trend — labeled sparkline, one label per value
- Analytics — full chart figure with graduated screen + readings
- Calendar — pigment range strip, type-led month nav
- DatePicker — compact date field opening the calendar popup
- Pagination — folio numbers with vermilion position bar
- Ledger — indexed rows, sortable usage bars, page selection
- DataTable — sortable/filterable grid over `DataColumn<T>`
- TreeTable — hierarchical rows with expand/collapse
- TreeView — hierarchical node tree
- VirtualizedList — windowed long-list renderer
- FilterBuilder — rule-based query builder
- SearchToolbar — search field + filter affordances
- Timeline — elapsed-time event columns
- ActivityFeed — feed rows
- MetricCard — single KPI with sparkline/microchart
- ComparisonTable — side-by-side value columns
- PropertyInspector — labeled editable property rows
- DescriptionList — aligned definition/value layout
- KeyValuePanel — key/value record panel
- Heatmap — density plot
- Sparkline — inline series mini-plot
- Microchart — tiny chart figure

### Navigation and app frames (`workspace.tsx`, `documents.tsx`, `plates.tsx`)

- ApplicationShell — full app frame composing nav + content
- ResponsiveSidebar — layout nav rail, responsive variants (inline, not portal)
- MobileNavigation — mobile nav bar
- DockNavigation — dock-style nav
- FloatingActionToolbar — contextual action cluster
- SplitView — two-pane layout with selection sync
- MasterDetail — master list + detail pane
- StatusBar — bottom status strip
- SettingsLayout — settings nav + panel layout
- NotificationCenter — notification list panel
- CommandCenter — command palette surface variant
- DashboardGrid — widget grid layout
- KanbanBoard — drag columns of `KanbanItem`
- FileExplorer — file tree over `ExplorerEntry`
- Navigation (NavigationMenu) — numbered chapter list with submenu counts
- Bubble — margin-ruled message exchange/correction threads
- Direction — mirrored LTR/RTL typesetting demo
- Item — numbered records with aligned actions
- Kbd — keycap baseline, paper/ink/small/large
- Marker — section index with registration rules
- Message — author line + time + file metadata
- MessageScroller — transcript window with jump-to-latest
- Separator — registration rule, horizontal/vertical
- AspectRatio — cropped halftone with physical dimensions
- Breadcrumb — numbered register + inline slash path

### Records and content (`records.tsx`, `cards.tsx`, `documents.tsx`)

- Information — generic info card layout
- CodeBlock — language strip, numbered lines, copy feedback
- Trace — elapsed-time columns with proportional marks
- Questionnaire — large prompt, numbered step, divided options
- Attachment — file index, type stamp, removable record
- Collection — contour plate + collection metadata card
- Signal — coral marker scale + density screen
- Identity — identity sheet card
- Feature — reversed optical print feature card
- Editorial — editorial figure card
- Stamp — stamp mark
- Blank — empty register card
- Print — procedural relief artwork primitive
- Wave — waveform artwork primitive
- Screen — halftone screen primitive
- Colophon — printer's mark primitive
- Orbit — orbit artwork primitive
- Signature — seeded geometric initials primitive

### Print graphics (`impressions.tsx`)

- HalftoneImage — screened image treatment
- HalftonePortrait — screened portrait treatment
- DitheredImage — dithered image treatment
- MicrographicStatus — tiny status glyph
- GraphicIdentityCard — identity card graphic
- SpecimenCard — specimen card
- TechnicalInformationCard — spec-sheet card
- SegmentedMeasurement — segmented readout
- ArtifactTicket — ticket artifact
- ArtifactPass — pass artifact
- DotMatrix — dot-matrix readout
- GraphicProgress — graphic progress indicator
- PigmentLabel — pigment swatch label
- EditorialEmpty — empty register graphic
- AbstractLoader — abstract loading state

### Interactions (`interactions.tsx`)

- EmptyState — empty register, also used for empty table queries
- AnimatedCounter — rolling number transitions
- Gauge — dial readout
- RulerSlider — continuous vs stepped scale handles
- ImageCompare — before/after wipe
- CardStack — swipeable proof stack
- CopyButton — clipboard feedback
- HoldToConfirm — press-and-hold destructive confirm
- SwipeActions — swipeable row actions
- ExpandableSearch — collapsed-to-expanded search field
- ReactionBar — emoji/grade reactions
- OnboardingChecklist — stepped checklist with progress

### Charts and analysis (`insights.tsx`)

- BrushChart — range-brush chart with selectable interval
- DonutChart — donut series
- WaffleChart — waffle-grid series
- SlopeChart — before/after slope comparison
- PeriodExplorer — period-over-period explorer
- ChannelBreakdown — channel contribution breakdown
- EditionAnalytics — edition analytics dashboard, exports CSV

### Print shop (`press.tsx`, `editions.tsx`)

- ContourField — draggable sun + contour lines terrain
- PrintMixer — field settings mixer
- CoverFlow — 3D cover carousel
- ReorderableList — drag-to-reorder list
- SignaturePad — stroke capture pad
- EditionProof — proof preview with mark overlay
- PressRoom — press room screen, exports signed SVG artwork
- PaperSwatches — paper stock swatches
- QuantityStepper — print quantity stepper
- PrintLoupe — magnifier loupe over print
- DeliveryTracker — delivery stage tracker
- EditionConfigurator — edition configuration flow
- OrderSummary — order summary panel
- EditionShop — full edition shop screen

### Scheduling (`schedule.tsx`)

- TimeDial — dial time picker
- DateReel — date strip reel with bookings
- AvailabilitySlots — available slot picker
- BookingForm — booking form
- DailyAgenda — day agenda list
- StudioCalendar — studio calendar view

### Dispatch (`dispatch.tsx`)

- PriorityPicker — priority selector
- ResolutionToggle — resolution state toggle
- ReplyComposer — reply composer box
- TriageQueue — triage ticket queue
- ConversationPanel — conversation thread panel
- DispatchInbox — dispatch inbox screen
