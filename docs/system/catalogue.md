# Pixelcn component reference

Generated from client examples, server-rendered initial markup, public TypeScript signatures, CSS and [usage guidance](../../apps/v4/components/artifact/guidance.mjs). Variants are live example names. Props include supporting components imported by the example. Selectors and tokens are a class-based index, including related rules and excluding dynamically assembled classes. Confirm behavior in the linked examples. Accessibility notes are usage guidance.

- [Button](#button)
- [Input](#input)
- [Dropdown Menu](#dropdown-menu)
- [Expandable Screen](#expandable-screen)
- [File Explorer](#file-explorer)
- [Filter Bar](#filter-bar)
- [Notification Center](#notification-center)
- [Grouped Table](#grouped-table)
- [Tree Table](#tree-table)
- [Data Table](#data-table)
- [Tree Picker](#tree-picker)
- [Blog Grid](#blog-grid)
- [Graphic Identity Card](#graphic-identity-card)
- [Technical Information Card](#technical-information-card)
- [Specimen Card](#specimen-card)
- [Empty State](#empty-state)
- [Card Stack](#card-stack)
- [Gauge](#gauge)
- [Image Compare](#image-compare)
- [Ruler Slider](#ruler-slider)
- [Onboarding Checklist](#onboarding-checklist)
- [Slider](#slider)
- [Card](#card)
- [Chart](#chart)
- [Calendar](#calendar)
- [Abstract Loader](#abstract-loader)
- [Accordion](#accordion)
- [Activity Feed](#activity-feed)
- [Alert](#alert)
- [Alert Dialog](#alert-dialog)
- [Animated Counter](#animated-counter)
- [Application Shell](#application-shell)
- [Artifact Pass](#artifact-pass)
- [Artifact Ticket](#artifact-ticket)
- [Aspect Ratio](#aspect-ratio)
- [Attachment](#attachment)
- [Availability Slots](#availability-slots)
- [Avatar](#avatar)
- [Badge](#badge)
- [Booking Form](#booking-form)
- [Breadcrumb](#breadcrumb)
- [Brush Chart](#brush-chart)
- [Bubble](#bubble)
- [Button Group](#button-group)
- [Carousel](#carousel)
- [Channel Breakdown](#channel-breakdown)
- [Checkbox](#checkbox)
- [Code Block](#code-block)
- [Collapsible](#collapsible)
- [Color Picker](#color-picker)
- [Combobox](#combobox)
- [Command](#command)
- [Command Center](#command-center)
- [Comparison Table](#comparison-table)
- [Context Menu](#context-menu)
- [Contour Field](#contour-field)
- [Conversation Panel](#conversation-panel)
- [Copy Button](#copy-button)
- [Country Selector](#country-selector)
- [Cover Flow](#cover-flow)
- [Currency Input](#currency-input)
- [Daily Agenda](#daily-agenda)
- [Dashboard Grid](#dashboard-grid)
- [Date Reel](#date-reel)
- [Date Time Range Picker](#date-time-range-picker)
- [Delivery Tracker](#delivery-tracker)
- [Description List](#description-list)
- [Dialog](#dialog)
- [Direction](#direction)
- [Dispatch Inbox](#dispatch-inbox)
- [Dithered Image](#dithered-image)
- [Dock Navigation](#dock-navigation)
- [Donut Chart](#donut-chart)
- [Dot Matrix](#dot-matrix)
- [Drawer](#drawer)
- [Dynamic Form Builder](#dynamic-form-builder)
- [Edition Analytics](#edition-analytics)
- [Edition Configurator](#edition-configurator)
- [Edition Proof](#edition-proof)
- [Edition Shop](#edition-shop)
- [Editorial Empty](#editorial-empty)
- [Empty](#empty)
- [Expandable Search](#expandable-search)
- [Field](#field)
- [File Upload](#file-upload)
- [Filter Builder](#filter-builder)
- [Floating Action Toolbar](#floating-action-toolbar)
- [Form](#form)
- [Graphic Progress](#graphic-progress)
- [Halftone Image](#halftone-image)
- [Halftone Portrait](#halftone-portrait)
- [Heatmap](#heatmap)
- [Hold To Confirm](#hold-to-confirm)
- [Hover Card](#hover-card)
- [Inline Editable](#inline-editable)
- [Input Group](#input-group)
- [Input OTP](#input-otp)
- [Item](#item)
- [Kanban Board](#kanban-board)
- [Kbd](#kbd)
- [Key Value Panel](#key-value-panel)
- [Label](#label)
- [Marker](#marker)
- [Master Detail](#master-detail)
- [Menubar](#menubar)
- [Message](#message)
- [Message Scroller](#message-scroller)
- [Metric Card](#metric-card)
- [Microchart](#microchart)
- [Micrographic Status](#micrographic-status)
- [Mobile Navigation](#mobile-navigation)
- [Multi Select](#multi-select)
- [Multi Step Form](#multi-step-form)
- [Native Select](#native-select)
- [Navigation Menu](#navigation-menu)
- [Number Input](#number-input)
- [Order Summary](#order-summary)
- [Pagination](#pagination)
- [Paper Swatches](#paper-swatches)
- [Password Input](#password-input)
- [Period Explorer](#period-explorer)
- [Pigment Label](#pigment-label)
- [Popover](#popover)
- [Press Room](#press-room)
- [Print Loupe](#print-loupe)
- [Print Mixer](#print-mixer)
- [Priority Picker](#priority-picker)
- [Progress](#progress)
- [Property Inspector](#property-inspector)
- [Quantity Stepper](#quantity-stepper)
- [Questionnaire](#questionnaire)
- [Radio Group](#radio-group)
- [Rating](#rating)
- [Reaction Bar](#reaction-bar)
- [Reorderable List](#reorderable-list)
- [Reply Composer](#reply-composer)
- [Resizable](#resizable)
- [Resolution Toggle](#resolution-toggle)
- [Responsive Sidebar](#responsive-sidebar)
- [Scroll Area](#scroll-area)
- [Search Toolbar](#search-toolbar)
- [Segmented Measurement](#segmented-measurement)
- [Select](#select)
- [Separator](#separator)
- [Settings Layout](#settings-layout)
- [Sheet](#sheet)
- [Sidebar](#sidebar)
- [Signature Pad](#signature-pad)
- [Skeleton](#skeleton)
- [Slope Chart](#slope-chart)
- [Sonner](#sonner)
- [Sparkline](#sparkline)
- [Spinner](#spinner)
- [Split View](#split-view)
- [Status Bar](#status-bar)
- [Stepper](#stepper)
- [Studio Calendar](#studio-calendar)
- [Swipe Actions](#swipe-actions)
- [Switch](#switch)
- [Table](#table)
- [Tabs](#tabs)
- [Tag Input](#tag-input)
- [Textarea](#textarea)
- [Time Dial](#time-dial)
- [Timeline](#timeline)
- [Toast](#toast)
- [Toggle](#toggle)
- [Toggle Group](#toggle-group)
- [Tooltip](#tooltip)
- [Trace](#trace)
- [Tree View](#tree-view)
- [Triage Queue](#triage-queue)
- [Virtualized List](#virtualized-list)
- [Waffle Chart](#waffle-chart)

# Button

## Description

Add plates, increase the run or clear it. A spinner indicates a pending action.

## Examples

[Live example](http://localhost:4000/artifact#button)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Minus } from "lucide-react"

import { Button } from "./artifact/controls"

function Actions({ sizes = false }: { sizes?: boolean }) {
  const [count, set] = useState(1)
  const add = () => set((n) => n + 1)
  return (
    <div className="am-stack">
      <div className="am-row">
        <small>Proof run</small>
        <output>
          {count} {count === 1 ? "plate" : "plates"}
        </output>
      </div>
      {sizes ? (
        (["small", "medium", "large"] as const).map((size) => (
          <div className="am-row" key={size}>
            <Button size={size} onClick={add}>
              Add plate
            </Button>
            <Button
              size={size}
              kind="icon"
              aria-label="Remove plate"
              disabled={!count}
              onClick={() => set(count - 1)}
            >
              <Minus />
            </Button>
          </div>
        ))
      ) : (
        <>
          <div className="am-line">
            <Button onClick={add}>Add plate</Button>
            <Button kind="quiet" disabled={count === 1} onClick={() => set(1)}>
              Reset
            </Button>
          </div>
          <div className="am-line">
            <Button kind="text" onClick={() => set(count + 5)}>
              Add five
            </Button>
            <Button kind="danger" disabled={!count} onClick={() => set(0)}>
              Clear
            </Button>
          </div>
        </>
      )}
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Actions />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Button” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Actions · Sizes · Busy · Disabled

## States

Initial attributes by example, including nested controls

- **Actions** · disabled
- **Busy** · disabled, busy=true
- **Disabled** · disabled

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

## Usage

### When to use

Keep the action label in place while busy so people can identify the pending operation.

### When not to use

Avoid a bare minus icon. Give it a name such as Remove plate so its effect is clear.

### Rules

Actions · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Give icon-only actions an accessible name. Test Enter, Space and the pending state.

## Tokens

--compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --ease-enter, --ease-fade, --fast, --feedback, --hairline, --hover, --icon, --ink, --ink-motion, --layer-local, --leading-body, --menu, --motion, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --space-1, --space-2, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, workspace.css

# Input

## Description

A ring indicates focus. Use the eye to reveal the access key. Locked values remain selectable.

## Examples

[Live example](http://localhost:4000/artifact#input)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { Mail } from "lucide-react"

import { Input } from "./artifact/controls"

export default function Example() {
  return (
    <div className="am">
      <div className="am-stack">
        <Input
          label="Email"
          type="email"
          placeholder="name@studio.design"
          leading={<Mail />}
        />
        <Input
          label="Access key"
          type="password"
          autoComplete="off"
          placeholder="Enter password"
        />
      </div>
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Input” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Contact · Small · Large · Locked · Error

## States

Initial attributes by example, including nested controls

- **Locked** · readOnly, disabled
- **Error** · invalid=true

Related selectors include `[data-type="password"]`, `[data-error="true"]`, `:focus-visible`.

## Props

**Input** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  label,
  size,
  leading,
  trailing,
  error,
  ...props
}: Omit<ComponentProps<"input">, "size"> & {
  size?: number | ControlSize
  label: string
  leading?: ReactNode
  trailing?: ReactNode
  error?: string
}
~~~

## Usage

### When to use

Use readOnly for an access key that people may still need to select and copy.

### When not to use

Avoid using placeholder text as the only label because it disappears during entry.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width:320px)`, `(pointer: coarse)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Associate each field with a visible label. Link validation feedback with aria-describedby and test keyboard-only entry.

## Tokens

--arrival, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --ease-enter, --ease-fade, --enter-scale, --error, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --font-sans, --gap-fields, --gap-label, --hairline, --hidden, --leading-body, --line, --menu, --pad-y, --paper, --red, --rule, --sheet-radius, --shift, --space-1, --space-2, --space-3, --space-6, --text-caption, --text-small, --touch-input-size, --tracking-body, --tracking-mono, --unit, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-fade, --float-time, --menu. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, control-motion.css, documents.css, editions.css, forms.css, press.css, print.css, responsive.css, workspace.css

# Dropdown Menu

## Description

The edition menu indexes its actions. Select one to update the counter or add a review mark.

## Examples

[Live example](http://localhost:4000/artifact#dropdown-menu)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { ChevronDown, MoreHorizontal, Star } from "lucide-react"

import { Button } from "./artifact/controls"

import { ContextMenu, DropdownMenu, Menubar } from "./artifact/layers"

function EditionMenu({
  kind,
  compact = false,
}: {
  kind: "menu" | "context" | "bar"
  compact?: boolean
}) {
  const [marked, mark] = useState(false)
  const [proof, setProof] = useState(1)
  const options = {
    "Next proof": () => setProof((p) => p + 1),
    "Reset counter": () => setProof(1),
  }
  const edit = {
    [marked ? "Remove mark" : "Mark for review"]: () => mark(!marked),
  }
  return (
    <div className="am-stack">
      {kind === "bar" && (
        <Menubar
          groups={
            compact
              ? { Proof: options, Mark: edit }
              : {
                  File: {
                    ...options,
                    "Go to proof": {
                      "First proof": () => setProof(1),
                      "Last proof": () => setProof(24),
                    },
                  },
                  Edit: edit,
                  View: { "Last proof": () => setProof(24) },
                }
          }
        />
      )}
      <div className="am-row">
        <output className="am-print-counter" aria-live="polite">
          <small>Proof</small>
          {String(proof).padStart(2, "0")}
          {marked && <Star aria-label="Marked" />}
        </output>
        {kind === "menu" && (
          <DropdownMenu
            options={{ ...options, ...edit }}
            trigger={
              compact ? (
                <Button kind="quiet" aria-label="More options">
                  <MoreHorizontal />
                </Button>
              ) : (
                <Button kind="quiet">
                  Actions <ChevronDown />
                </Button>
              )
            }
          />
        )}
      </div>
      {kind === "context" && (
        <ContextMenu
          label={compact ? "Proof details" : "Edition / 01"}
          options={compact ? edit : { ...options, ...edit }}
        />
      )}
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <EditionMenu kind="menu" />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Dropdown Menu” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Label · Icon

## States

Initial attributes by example, including nested controls

- **Label** · live=polite, haspopup=menu, expanded=false
- **Icon** · live=polite, haspopup=menu, expanded=false

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[data-highlighted]`, `[data-selected="true"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `[data-state="open"]`, `:disabled`, `[data-plate="21"]`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**ContextMenu** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{
  options,
  label = "Edition / 01",
}: {
  options: Options
  label?: string
}
~~~

**DropdownMenu** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{
  options,
  label = "Actions",
  trigger,
}: {
  options: Options
  label?: string
  trigger?: ReactNode
}
~~~

**Menubar** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{
  groups,
}: {
  groups: Record<string, Record<string, (() => void) | Options>>
}
~~~

## Usage

### When to use

Name the trigger for the record being edited so adjacent menus have distinct targets.

### When not to use

Avoid using action callbacks as a persistent selection field. A select keeps the chosen value visible.

### Rules

Overlays · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width: 700px)`, `(max-width:320px)`, `(max-width: 900px)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Name the surface from its heading. Verify Escape dismissal and focus return to the opener at every preview width.

## Tokens

--anchor-width, --arrival, --available-height, --available-width, --calendar-width, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --control-small, --ease-enter, --ease-exit, --ease-fade, --exit-time, --fast, --feedback, --float-time, --fog, --gap-fields, --gap-group, --gap-label, --gap-related, --green, --grow-delay, --hairline, --hidden, --hover, --ink, --ink-motion, --layer-alpha, --layer-ease, --layer-local, --layer-offset, --layer-popover, --layer-scale, --layer-time, --leading-body, --leave-time, --lilac, --menu, --menu-shadow, --mono, --on-primary, --pad-y, --paper, --popup-gutter, --popup-limit, --popup-width, --presence-buffer, --press, --pressed, --primary, --radix-popper-available-height, --radix-popper-available-width, --radix-popper-transform-origin, --radix-select-trigger-width, --red, --rest, --rose, --rule, --secondary, --selected, --shadow, --sheet-radius, --shift, --space-1, --space-10, --space-2, --space-3, --space-4, --space-5, --space-6, --stagger, --text-micro, --text-regular, --text-title, --tracking-body, --tracking-mono, --tracking-tight, --transform-origin, --unit, --weight-bold, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --float-time, --grow-delay, --ink-motion, --layer-ease, --layer-time, --leave-time, --menu, --presence-buffer, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, motion.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Expandable Screen

## Description

Expand a card or button into a full-screen workspace. Close with Escape or the minimize control. The notebook preserves a draft between openings.

## Examples

[Live example](http://localhost:4000/artifact#expandable-screen)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Expand, Files } from "lucide-react"

import { Button } from "./artifact/controls"

import { ExpandableScreen } from "./artifact/expandable-screen"

import {
  emptyFilters,
  FilterBar,
  filterItems,
  type FilterField,
} from "./artifact/filter-bar"

const projects = [
  {
    name: "North pier",
    stage: "Proof",
    owner: "Ava",
    date: "2026-05-08",
    copies: 120,
    rush: true,
  },
  {
    name: "Sea wall",
    stage: "Ready",
    owner: "Noa",
    date: "2026-05-12",
    copies: 400,
    rush: false,
  },
  {
    name: "Breakwater",
    stage: "Draft",
    owner: "Ali",
    date: "2026-05-17",
    copies: 75,
    rush: true,
  },
  {
    name: "Harbour lights",
    stage: "Proof",
    owner: "Noa",
    date: "2026-06-01",
    copies: 250,
    rush: false,
  },
  {
    name: "North atlas",
    stage: "Ready",
    owner: "Ava",
    date: "2026-06-03",
    copies: 40,
    rush: false,
  },
]

type Job = (typeof projects)[number]

const fields: FilterField<Job>[] = [
  { id: "date", label: "Due date", type: "date", value: (j) => j.date },
  {
    id: "stage",
    label: "Stage",
    type: "multi",
    options: ["Draft", "Proof", "Ready"],
    value: (j) => j.stage,
  },
  {
    id: "owner",
    label: "Owner",
    type: "select",
    options: ["Ava", "Noa", "Ali"],
    value: (j) => j.owner,
  },
  { id: "copies", label: "Copies", type: "number", value: (j) => j.copies },
  { id: "rush", label: "Rush order", type: "boolean", value: (j) => j.rush },
  { id: "name", label: "Title", type: "text", value: (j) => j.name },
  {
    id: "batch",
    label: "Batch size",
    type: "custom",
    render: ([size], set) => (
      <div className="am-data-line">
        {["Short run", "Large run"].map((v) => (
          <Button
            key={v}
            size="small"
            kind="quiet"
            aria-pressed={size === v}
            onClick={() => set(size === v ? [] : [v])}
          >
            {v}
          </Button>
        ))}
      </div>
    ),
    matches: (j, [size]) =>
      size === "Short run" ? j.copies < 100 : j.copies >= 100,
    describe: ([size]) => (size === "Short run" ? "Under 100" : "100 or more"),
  },
]

function Register() {
  const [value, set] = useState(emptyFilters)
  const shown = filterItems(projects, fields, value, (j) =>
    [j.name, j.stage, j.owner, j.date].join(" ")
  )
  return (
    <div className="am-stack">
      <FilterBar
        label="Search projects"
        fields={fields}
        value={value}
        onChange={set}
        count={shown.length}
      />
      <ul className="am-project-list">
        {shown.map((j) => (
          <li key={j.name}>
            <div>
              <strong>{j.name}</strong>
              <small>
                {j.owner} · {j.stage}
                {j.rush ? " · Rush" : ""}
              </small>
            </div>
            <div>
              <time dateTime={j.date}>{j.date}</time>
              <small>{j.copies} copies</small>
            </div>
          </li>
        ))}
      </ul>
      {!shown.length && <p>No projects match. Try removing a filter.</p>}
    </div>
  )
}

function ProjectScreen() {
  return (
    <ExpandableScreen
      title="Production schedule"
      trigger={
        <button type="button" className="am-expand-card">
          <Files />
          <span>
            <small>Studio · May – June</small>
            <strong>Production schedule</strong>
            <small>{projects.length} active projects</small>
          </span>
          <Expand />
        </button>
      }
    >
      <Register />
    </ExpandableScreen>
  )
}

export default function Example() {
  return (
    <div className="am">
      <ProjectScreen />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Expandable Screen” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Schedule card · Draft button

## States

Initial attributes by example, including nested controls

- **Schedule card** · haspopup=dialog, expanded=false
- **Draft button** · haspopup=dialog, expanded=false

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`, `[data-state="open"]`, `[data-state="closed"]`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**ExpandableScreen** · [expandable-screen.tsx](../../apps/v4/components/artifact/expandable-screen.tsx)

~~~tsx
{
  trigger,
  title,
  children,
  open,
  onOpenChange,
}: {
  trigger: ReactElement
  title: string
  children: ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
}
~~~

**FilterBar** · [filter-bar.tsx](../../apps/v4/components/artifact/filter-bar.tsx)

~~~tsx
{
  fields,
  value,
  onChange,
  label = "Search",
  count,
}: {
  fields: readonly FilterField<T>[]
  value: FilterState
  onChange: (next: FilterState) => void
  label?: string
  count?: number
}
~~~

## Usage

### When to use

Use a focusable trigger that forwards its ref and give the screen a descriptive title.

### When not to use

Keep draft state outside the screen when closing should preserve edits.

### Rules

Overlays · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `am-tools (max-width:36em)`, `am-tools (max-width:22em)`, `(pointer: coarse)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Check Escape, focus return, scroll locking and reduced motion with both card and button triggers.

## Tokens

--card-pad, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --control-small, --ease-edge, --ease-enter, --ease-exit, --ease-fade, --ease-move, --edge-time, --exit-time, --fast, --feedback, --font-heading, --form-width, --gap-fields, --gap-group, --gap-related, --gap-section, --hairline, --hover, --ink, --ink-motion, --ink-time, --inset-nested, --layer-local, --layer-panel, --layer-veil, --leading-body, --leading-tight, --lift, --menu, --motion, --motion-strength, --on-primary, --pad-y, --panel-time, --paper, --popup-width, --presence-buffer, --press, --pressed, --primary, --red, --rose, --rule, --screen-close, --screen-fill, --screen-origin, --screen-shift, --scrim, --secondary, --selected, --sheet-radius, --shift, --space-1, --space-2, --space-4, --stagger, --stock, --text-small, --text-title, --tracking-body, --tracking-tight, --weight-bold, --weight-medium

Motion · Related transition and animation variables include --ease-edge, --ease-enter, --ease-exit, --ease-fade, --ease-move, --edge-time, --exit-time, --fast, --feedback, --ink-motion, --ink-time, --menu, --motion, --panel-time, --presence-buffer, --press, --screen-close, --stagger. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, workspace.css

# File Explorer

## Description

Drag files and folders onto a folder or breadcrumb. Use Move on touch screens. Local additions last for this demo session.

## Examples

[Live example](http://localhost:4000/artifact#file-explorer)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import {
  FileExplorer,
  StatusBar,
  type ExplorerEntry,
} from "./artifact/workspace"

const files = [
  {
    id: "artwork",
    name: "Plates",
    children: [
      {
        id: "originals",
        name: "Originals",
        children: [
          { id: "original", name: "North pier.tif", metadata: "22 MB" },
        ],
      },
      { id: "contact", name: "Contact sheet.pdf", metadata: "3 MB" },
    ],
  },
  {
    id: "exports",
    name: "Exports",
    children: [{ id: "cover", name: "Cover.pdf", metadata: "2 MB" }],
  },
  { id: "index", name: "Catalogue.csv", metadata: "8 KB" },
]

function Library({ items = files }: { items?: ExplorerEntry[] }) {
  const [entries, updateEntries] = useState<ExplorerEntry[]>(items)
  const [file, open] = useState<ExplorerEntry>()
  return (
    <div className="am-stack">
      <FileExplorer
        items={entries}
        onChange={updateEntries}
        selected={file?.id}
        onOpen={open}
      />
      {file && (
        <StatusBar tone="info" status={file.name}>
          <small>{file.metadata}</small>
        </StatusBar>
      )}
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Library />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “File Explorer” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Library · Empty

## States

Initial attributes by example, including nested controls

- **Library** · expanded=true, expanded=false, multiple, current=location, current=false, disabled
- **Empty** · expanded=true, expanded=false, multiple, current=location, disabled

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-type="password"]`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-error="true"]`, `[data-open="false"]`, `:disabled`, `[data-tone="warning"]`, `[data-tone="info"]`, `[data-tone="error"]`, `[aria-current="location"]`, `[aria-expanded="true"]`, `[aria-current="true"]`.

## Props

**FileExplorer** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
{
  items,
  label = "Files",
  onOpen,
  selected,
  onChange,
}: {
  items: readonly ExplorerEntry[]
  label?: string
  onOpen: (file: ExplorerEntry) => void
  selected?: string
  onChange?: (items: ExplorerEntry[]) => void
}
~~~

**StatusBar** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
{
  status,
  tone = "success",
  children,
}: {
  status: string
  tone?: "success" | "warning" | "error" | "info"
  children?: ReactNode
}
~~~

## Usage

### When to use

Track the selected file by its id from onOpen so identical names in separate folders remain distinguishable.

### When not to use

Avoid describing the folder search as a global search because results are scoped to the current location.

### Rules

Navigation · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width:320px)`, `(pointer: coarse)`, `(max-width: 700px)`, `am-tools (max-width:36em)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Offer a Move menu as an alternative to dragging. Verify that descendants are excluded and folder changes are announced.

## Tokens

--accent, --arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --control-small, --ease-enter, --ease-fade, --ease-move, --error, --fast, --feedback, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --fog, --font-sans, --gap-fields, --gap-label, --gap-related, --gray, --hairline, --hover, --info, --ink, --ink-motion, --ink-time, --inset-nested, --layer-local, --leading-body, --line, --menu, --motion, --motion-strength, --nav-height, --on-accent, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --sheet-radius, --shift, --space-1, --space-2, --space-3, --space-6, --stock, --success, --text-caption, --text-small, --touch-input-size, --tracking-body, --tracking-mono, --tree-indent, --unit, --warning, --weight-medium

Motion · Related transition and animation variables include --arrival, --control-pad, --ease-enter, --ease-fade, --ease-move, --fast, --feedback, --float-time, --ink-motion, --ink-time, --menu, --motion, --press, --space-1. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, workspace.css

# Filter Bar

## Description

Search projects and combine inclusive date and number ranges, multiple stages, owner, text, yes or no and custom batch sizes. Edit or remove applied filters.

## Examples

[Live example](http://localhost:4000/artifact#filter-bar)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Button } from "./artifact/controls"

import {
  emptyFilters,
  FilterBar,
  filterItems,
  type FilterField,
} from "./artifact/filter-bar"

const projects = [
  {
    name: "North pier",
    stage: "Proof",
    owner: "Ava",
    date: "2026-05-08",
    copies: 120,
    rush: true,
  },
  {
    name: "Sea wall",
    stage: "Ready",
    owner: "Noa",
    date: "2026-05-12",
    copies: 400,
    rush: false,
  },
  {
    name: "Breakwater",
    stage: "Draft",
    owner: "Ali",
    date: "2026-05-17",
    copies: 75,
    rush: true,
  },
  {
    name: "Harbour lights",
    stage: "Proof",
    owner: "Noa",
    date: "2026-06-01",
    copies: 250,
    rush: false,
  },
  {
    name: "North atlas",
    stage: "Ready",
    owner: "Ava",
    date: "2026-06-03",
    copies: 40,
    rush: false,
  },
]

type Job = (typeof projects)[number]

const fields: FilterField<Job>[] = [
  { id: "date", label: "Due date", type: "date", value: (j) => j.date },
  {
    id: "stage",
    label: "Stage",
    type: "multi",
    options: ["Draft", "Proof", "Ready"],
    value: (j) => j.stage,
  },
  {
    id: "owner",
    label: "Owner",
    type: "select",
    options: ["Ava", "Noa", "Ali"],
    value: (j) => j.owner,
  },
  { id: "copies", label: "Copies", type: "number", value: (j) => j.copies },
  { id: "rush", label: "Rush order", type: "boolean", value: (j) => j.rush },
  { id: "name", label: "Title", type: "text", value: (j) => j.name },
  {
    id: "batch",
    label: "Batch size",
    type: "custom",
    render: ([size], set) => (
      <div className="am-data-line">
        {["Short run", "Large run"].map((v) => (
          <Button
            key={v}
            size="small"
            kind="quiet"
            aria-pressed={size === v}
            onClick={() => set(size === v ? [] : [v])}
          >
            {v}
          </Button>
        ))}
      </div>
    ),
    matches: (j, [size]) =>
      size === "Short run" ? j.copies < 100 : j.copies >= 100,
    describe: ([size]) => (size === "Short run" ? "Under 100" : "100 or more"),
  },
]

function Register() {
  const [value, set] = useState(emptyFilters)
  const shown = filterItems(projects, fields, value, (j) =>
    [j.name, j.stage, j.owner, j.date].join(" ")
  )
  return (
    <div className="am-stack">
      <FilterBar
        label="Search projects"
        fields={fields}
        value={value}
        onChange={set}
        count={shown.length}
      />
      <ul className="am-project-list">
        {shown.map((j) => (
          <li key={j.name}>
            <div>
              <strong>{j.name}</strong>
              <small>
                {j.owner} · {j.stage}
                {j.rush ? " · Rush" : ""}
              </small>
            </div>
            <div>
              <time dateTime={j.date}>{j.date}</time>
              <small>{j.copies} copies</small>
            </div>
          </li>
        ))}
      </ul>
      {!shown.length && <p>No projects match. Try removing a filter.</p>}
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Register />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Filter Bar” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Production search

## States

Initial attributes by example, including nested controls

- **Production search** · expanded=false

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-type="password"]`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-error="true"]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**FilterBar** · [filter-bar.tsx](../../apps/v4/components/artifact/filter-bar.tsx)

~~~tsx
{
  fields,
  value,
  onChange,
  label = "Search",
  count,
}: {
  fields: readonly FilterField<T>[]
  value: FilterState
  onChange: (next: FilterState) => void
  label?: string
  count?: number
}
~~~

## Usage

### When to use

Give fields stable IDs and provide ISO calendar dates. Select several options to match any within a field.

### When not to use

Avoid applying a hidden constraint. Show active values and the number of results.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width:320px)`, `(pointer: coarse)`, `am-tools (max-width:36em)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Use named range inputs, expose invalid intervals and announce the filtered result count.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --control-small, --ease-enter, --ease-fade, --error, --fast, --feedback, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --fog, --font-sans, --gap-fields, --gap-label, --gap-related, --gray, --hairline, --hover, --ink, --ink-motion, --ink-time, --inset-nested, --layer-local, --leading-body, --line, --menu, --motion, --motion-strength, --numeric, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --sheet-radius, --shift, --space-1, --space-2, --space-3, --space-6, --stock, --text-caption, --text-small, --touch-input-size, --tracking-body, --tracking-mono, --unit, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-fade, --fast, --feedback, --float-time, --ink-motion, --ink-time, --menu, --motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, workspace.css

# Notification Center

## Description

Search notices by category and date. Show unread messages, mark all read or undo a dismissal.

## Examples

[Live example](http://localhost:4000/artifact#notification-center)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { NotificationCenter, type WorkspaceNotice } from "./artifact/workspace"

const messages = [
  {
    id: "1",
    title: "Sea wall",
    description: "Proof requested",
    time: "11:42",
    date: "2026-05-12",
    category: "Review",
    read: false,
  },
  {
    id: "2",
    title: "Breakwater",
    description: "Sent to press",
    time: "10:24",
    date: "2026-05-11",
    category: "Production",
    read: true,
  },
]

function Inbox({
  initial = [
    ...messages,
    {
      id: "3",
      title: "Catalogue",
      description: "Ava shared a new version",
      date: "2026-05-09",
      category: "Sharing",
      read: false,
    },
    {
      id: "4",
      title: "North pier",
      description: "Changes approved",
      date: "2026-05-08",
      category: "Review",
      read: true,
    },
  ],
}: {
  initial?: WorkspaceNotice[]
}) {
  const [items, update] = useState(initial)
  return <NotificationCenter items={items} onChange={update} />
}

export default function Example() {
  return (
    <div className="am">
      <Inbox />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Notification Center” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Inbox · Empty

## States

Initial attributes by example, including nested controls

- **Inbox** · pressed=false, expanded=false, pressed=true
- **Empty** · pressed=false, disabled

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-type="password"]`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-error="true"]`, `[data-open="false"]`, `:disabled`, `[data-read]`, `[data-read="true"]`, `[data-read="false"]`.

## Props

**NotificationCenter** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
{
  items,
  onChange,
  label = "Inbox",
}: {
  items: readonly WorkspaceNotice[]
  onChange: (items: WorkspaceNotice[]) => void
  label?: string
}
~~~

## Usage

### When to use

Save the updated collection from onChange so read and dismissed notices stay consistent across filters.

### When not to use

Avoid replacing the source list with the unread subset because doing so would discard read history.

### Rules

Navigation · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width:320px)`, `(pointer: coarse)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Give each navigation landmark a distinct name. Mark the current destination and keep focus visible when layouts collapse.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --control-small, --coral, --disabled, --ease, --ease-enter, --ease-fade, --error, --fast, --feedback, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --fog, --font-sans, --gap-fields, --gap-label, --gap-related, --gray, --hairline, --hover, --ink, --ink-motion, --ink-time, --inset-nested, --layer-local, --leading-body, --line, --menu, --motion, --motion-strength, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --quiet, --red, --rose, --rule, --secondary, --selected, --sheet-radius, --shift, --space-1, --space-2, --space-3, --space-6, --text-caption, --text-small, --touch-input-size, --tracking-body, --tracking-mono, --unit, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease, --ease-enter, --ease-fade, --fast, --feedback, --float-time, --ink-motion, --ink-time, --menu, --motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, workspace.css

# Grouped Table

## Description

Compare filtered subtotals by paper or stage. Collapse whole groups and switch preview widths without losing your selections.

## Examples

[Live example](http://localhost:4000/artifact#grouped-table)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { editions, columns, rowId } from "./artifact/advanced-data-spec"

import { useEffect, useRef, useState } from "react"

import { GroupedTable } from "./artifact/advanced-data"

import { Button } from "./artifact/controls"

import { DevicePicker } from "./artifact/devices"

function TierNote() {
  const [tier, setTier] = useState("table")
  const note = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    const host =
      note.current?.parentElement?.querySelector<HTMLElement>(".am-records")
    if (!host) return
    const sync = () =>
      setTier(
        (host.dataset.layout ?? "table") +
          " · " +
          Math.round(host.getBoundingClientRect().width) +
          "px container"
      )
    sync()
    const observer = new ResizeObserver(sync)
    observer.observe(host)
    const watcher = new MutationObserver(sync)
    watcher.observe(host, {
      attributes: true,
      attributeFilter: ["data-layout"],
    })
    return () => {
      observer.disconnect()
      watcher.disconnect()
    }
  }, [])
  return (
    <p ref={note}>
      <small role="status">{tier}</small>
    </p>
  )
}

function GroupedEditions() {
  const [device, setDevice] = useState("Desktop")
  const [field, setField] = useState<"paper" | "status">("paper")
  return (
    <div className="am-stack">
      <div className="am-data-line">
        <Button
          kind="quiet"
          aria-pressed={field === "paper"}
          onClick={() => setField("paper")}
        >
          By paper
        </Button>
        <Button
          kind="quiet"
          aria-pressed={field === "status"}
          onClick={() => setField("status")}
        >
          By stage
        </Button>
        <DevicePicker value={device} set={setDevice} />
      </div>
      <div className="am-stack am-group-preview" data-width={device}>
        <TierNote />
        <GroupedTable
          label="Production totals"
          rows={editions}
          columns={columns}
          rowId={rowId}
          groupBy={(row) => row[field]}
          groupSummary={(items) =>
            items.reduce((sum, row) => sum + row.copies, 0) + " copies"
          }
          pageSize={3}
          pageSizes={[1, 2, 3]}
        />
      </div>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <GroupedEditions />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Grouped Table” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Production totals

## States

Initial attributes by example, including nested controls

- **Production totals** · pressed=true, pressed=false, expanded=false, selected, checked=false, expanded=true, disabled

Related selectors include `[data-ready="true"]`, `[data-layout="compact"]`, `[data-width="Mobile"]`, `[data-width="Tablet"]`, `[aria-expanded="true"]`, `[data-depth="0"]`, `[data-checked="false"]`, `[data-depth]`, `:hover`, `[data-state="unchecked"]`, `[data-state="indeterminate"]`, `[data-type="password"]`, `[data-state="on"]`, `[aria-pressed="true"]`, `[data-device="Tablet"]`, `[data-device="Mobile"]`, `[data-device="Desktop"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-error="true"]`, `[data-open="false"]`, `:disabled`, `[data-device]`.

## Props

**GroupedTable** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
props: DataTableProps<T> & Required<Pick<DataTableProps<T>, "groupBy">>
~~~

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**DevicePicker** · [devices.tsx](../../apps/v4/components/artifact/devices.tsx)

~~~tsx
{
  value,
  set,
}: {
  value: string
  set: (v: string) => void
}
~~~

## Usage

### When to use

Choose a grouping key readers recognize and summarize only the filtered rows.

### When not to use

Avoid combining groups with different units into one subtotal.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(pointer: fine)`, `(pointer: coarse)`, `(max-width:320px)`, `filters (max-width: 65rem)`, `am-lane (min-width:12rem) and (max-width:16rem)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Name each group and expose its expanded state. Check that selection survives a change of width.

## Tokens

--acid, --arrival, --card-pad, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --control-small, --coral, --disabled, --ease, --ease-enter, --ease-exit, --ease-fade, --ease-move, --enter-scale, --error, --fast, --feedback, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --fog, --font-sans, --gap-fields, --gap-label, --gap-related, --gray, --hairline, --hidden, --hover, --icon, --icon-small, --indicator, --ink, --ink-motion, --ink-time, --layer-local, --leading-body, --line, --mark-large, --mark-medium, --menu, --menu-shadow, --mono, --motion, --motion-strength, --numeric, --on-primary, --pad-y, --paper, --popup-width, --press, --pressed, --primary, --red, --rest, --rose, --rule, --secondary, --selected, --sheet-radius, --shift, --space-1, --space-2, --space-3, --space-4, --space-6, --stock, --success, --text-caption, --text-small, --touch-input-size, --tracking-body, --tracking-mono, --tree-indent, --unit, --weight-bold, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease, --ease-enter, --ease-exit, --ease-fade, --ease-move, --fast, --feedback, --float-time, --ink-motion, --ink-time, --menu, --motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Tree Table

## Description

Expand paper series to inspect individual editions. Sort siblings, expand all branches, or search across the hierarchy. Narrow containers show cards.

## Examples

[Live example](http://localhost:4000/artifact#tree-table)

~~~tsx
"use client"

import "./artifact/artifact.css"

import {
  columns,
  rowId,
  type Edition,
  editions,
} from "./artifact/advanced-data-spec"

import { useEffect, useRef, useState } from "react"

import { DataTable, KeyValuePanel, TreeTable } from "./artifact/advanced-data"

import { Button } from "./artifact/controls"

function TierNote() {
  const [tier, setTier] = useState("table")
  const note = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    const host =
      note.current?.parentElement?.querySelector<HTMLElement>(".am-records")
    if (!host) return
    const sync = () =>
      setTier(
        (host.dataset.layout ?? "table") +
          " · " +
          Math.round(host.getBoundingClientRect().width) +
          "px container"
      )
    sync()
    const observer = new ResizeObserver(sync)
    observer.observe(host)
    const watcher = new MutationObserver(sync)
    watcher.observe(host, {
      attributes: true,
      attributeFilter: ["data-layout"],
    })
    return () => {
      observer.disconnect()
      watcher.disconnect()
    }
  }, [])
  return (
    <p ref={note}>
      <small role="status">{tier}</small>
    </p>
  )
}

function RecordsDemo({
  mode = "auto",
  tree = false,
}: {
  mode?: "auto" | "cards" | "scroll"
  tree?: boolean
}) {
  const [saved, setSaved] = useState<string[]>([])
  const pinned = saved.length > 0 && (
    <KeyValuePanel
      title="Pinned editions"
      items={saved.map((name) => ({
        label: name,
        value: (
          <Button
            kind="text"
            aria-label={"Unpin " + name}
            onClick={() => setSaved(saved.filter((id) => id !== name))}
          >
            Unpin
          </Button>
        ),
      }))}
    />
  )
  const props = {
    mode,
    label: "Edition register",
    columns,
    rowId,
    pageSize: 4,
    pageSizes: [4, 8, 16],
    bulkActions: (ids: readonly string[], clear: () => void) => (
      <Button
        kind="quiet"
        onClick={() => {
          setSaved([...new Set([...saved, ...ids])])
          clear()
        }}
      >
        Pin selected
      </Button>
    ),
    actions: (r: Edition) => (
      <Button
        kind="quiet"
        aria-label={"Pin " + r.name}
        aria-pressed={saved.includes(r.name)}
        onClick={() =>
          setSaved(
            saved.includes(r.name)
              ? saved.filter((id) => id !== r.name)
              : [...saved, r.name]
          )
        }
      >
        {saved.includes(r.name) ? "Pinned" : "Pin"}
      </Button>
    ),
  }
  if (tree)
    return (
      <div className="am-stack">
        {pinned}
        <TreeTable<Edition>
          {...props}
          rows={["Linen", "Cotton", "Vellum"].map((paper) => {
            const parts = editions.filter((e) => e.paper === paper)
            return {
              name: paper + " series",
              place: new Set(parts.map((row) => row.place)).size + " studios",
              status: "In review",
              copies: parts.reduce((sum, e) => sum + e.copies, 0),
              paper,
              parts,
            }
          })}
          childrenOf={(r) => r.parts}
        />
      </div>
    )
  return (
    <div className="am-stack">
      {pinned}
      <TierNote />
      <DataTable
        {...props}
        rows={editions}
        details={(r) => (
          <p>
            {r.name} · {r.copies} copies on {r.paper.toLowerCase()} stock,
            printed in {r.place}.
          </p>
        )}
      />
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <RecordsDemo tree />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Tree Table” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Print runs

## States

Initial attributes by example, including nested controls

- **Print runs** · expanded=false, selected, checked=false, pressed=false, disabled

Related selectors include `[data-ready="true"]`, `[data-layout="compact"]`, `[aria-expanded="true"]`, `[data-depth="0"]`, `[data-checked="false"]`, `[data-depth]`, `:hover`, `[data-state="unchecked"]`, `[data-state="indeterminate"]`, `[data-type="password"]`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-error="true"]`, `[data-open="false"]`, `:disabled`, `[data-device]`.

## Props

**DataTable** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
{
  rows,
  columns,
  label,
  rowId,
  pageSize = 10,
  pageSizes,
  bulkActions,
  groupBy,
  groupSummary,
  defaultExpanded = [],
  primary,
  actions,
  details,
  childrenOf,
  selected,
  onSelectionChange,
  mode = "auto",
  compactBelow: rawCompactBelow = 64,
}: DataTableProps<T>
~~~

**KeyValuePanel** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
{
  title,
  items,
  actions,
}: {
  title: string
  items: readonly Pair[]
  actions?: ReactNode
}
~~~

**TreeTable** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
props: DataTableProps<T> & Required<Pick<DataTableProps<T>, "childrenOf">>
~~~

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

## Usage

### When to use

Sort sibling rows within each parent so editions stay attached to the correct series.

### When not to use

Avoid flattening the hierarchy before filtering because matching children can lose their parent context.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(pointer: fine)`, `(pointer: coarse)`, `(max-width:320px)`, `am-lane (min-width:12rem) and (max-width:16rem)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Name each expansion control, expose aria-expanded and retain the parent in filtered results.

## Tokens

--acid, --arrival, --card-pad, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --control-small, --coral, --disabled, --ease, --ease-enter, --ease-exit, --ease-fade, --ease-move, --enter-scale, --error, --fast, --feedback, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --fog, --font-sans, --gap-fields, --gap-group, --gap-label, --gap-related, --gray, --hairline, --hidden, --hover, --icon, --icon-small, --indicator, --ink, --ink-motion, --ink-time, --layer-local, --leading-body, --line, --mark-large, --mark-medium, --menu, --menu-shadow, --mono, --motion, --motion-strength, --numeric, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rest, --rose, --rule, --secondary, --selected, --sheet-radius, --shift, --space-1, --space-2, --space-3, --space-4, --space-6, --stock, --success, --text-caption, --text-small, --touch-input-size, --tracking-body, --tracking-mono, --tree-indent, --unit, --weight-bold, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease, --ease-enter, --ease-exit, --ease-fade, --ease-move, --fast, --feedback, --float-time, --ink-motion, --ink-time, --menu, --motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Data Table

## Description

Sort, filter and pin selected editions in bulk. Resize headers by dragging a divider or using its arrow keys. Selection and pagination survive layout changes. Below 64em the tablet tier keeps priority columns and moves the rest into expandable details; below 38em records become cards.

## Examples

[Live example](http://localhost:4000/artifact#data-table)

~~~tsx
"use client"

import "./artifact/artifact.css"

import {
  columns,
  rowId,
  type Edition,
  editions,
} from "./artifact/advanced-data-spec"

import { useEffect, useRef, useState } from "react"

import { DataTable, KeyValuePanel, TreeTable } from "./artifact/advanced-data"

import { Button } from "./artifact/controls"

function TierNote() {
  const [tier, setTier] = useState("table")
  const note = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    const host =
      note.current?.parentElement?.querySelector<HTMLElement>(".am-records")
    if (!host) return
    const sync = () =>
      setTier(
        (host.dataset.layout ?? "table") +
          " · " +
          Math.round(host.getBoundingClientRect().width) +
          "px container"
      )
    sync()
    const observer = new ResizeObserver(sync)
    observer.observe(host)
    const watcher = new MutationObserver(sync)
    watcher.observe(host, {
      attributes: true,
      attributeFilter: ["data-layout"],
    })
    return () => {
      observer.disconnect()
      watcher.disconnect()
    }
  }, [])
  return (
    <p ref={note}>
      <small role="status">{tier}</small>
    </p>
  )
}

function RecordsDemo({
  mode = "auto",
  tree = false,
}: {
  mode?: "auto" | "cards" | "scroll"
  tree?: boolean
}) {
  const [saved, setSaved] = useState<string[]>([])
  const pinned = saved.length > 0 && (
    <KeyValuePanel
      title="Pinned editions"
      items={saved.map((name) => ({
        label: name,
        value: (
          <Button
            kind="text"
            aria-label={"Unpin " + name}
            onClick={() => setSaved(saved.filter((id) => id !== name))}
          >
            Unpin
          </Button>
        ),
      }))}
    />
  )
  const props = {
    mode,
    label: "Edition register",
    columns,
    rowId,
    pageSize: 4,
    pageSizes: [4, 8, 16],
    bulkActions: (ids: readonly string[], clear: () => void) => (
      <Button
        kind="quiet"
        onClick={() => {
          setSaved([...new Set([...saved, ...ids])])
          clear()
        }}
      >
        Pin selected
      </Button>
    ),
    actions: (r: Edition) => (
      <Button
        kind="quiet"
        aria-label={"Pin " + r.name}
        aria-pressed={saved.includes(r.name)}
        onClick={() =>
          setSaved(
            saved.includes(r.name)
              ? saved.filter((id) => id !== r.name)
              : [...saved, r.name]
          )
        }
      >
        {saved.includes(r.name) ? "Pinned" : "Pin"}
      </Button>
    ),
  }
  if (tree)
    return (
      <div className="am-stack">
        {pinned}
        <TreeTable<Edition>
          {...props}
          rows={["Linen", "Cotton", "Vellum"].map((paper) => {
            const parts = editions.filter((e) => e.paper === paper)
            return {
              name: paper + " series",
              place: new Set(parts.map((row) => row.place)).size + " studios",
              status: "In review",
              copies: parts.reduce((sum, e) => sum + e.copies, 0),
              paper,
              parts,
            }
          })}
          childrenOf={(r) => r.parts}
        />
      </div>
    )
  return (
    <div className="am-stack">
      {pinned}
      <TierNote />
      <DataTable
        {...props}
        rows={editions}
        details={(r) => (
          <p>
            {r.name} · {r.copies} copies on {r.paper.toLowerCase()} stock,
            printed in {r.place}.
          </p>
        )}
      />
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <RecordsDemo />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Data Table” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Adaptive register · Record cards · Horizontal comparison

## States

Initial attributes by example, including nested controls

- **Adaptive register** · expanded=false, selected, checked=false, pressed=false, disabled
- **Record cards** · expanded=false, selected, checked=false, pressed=false, disabled
- **Horizontal comparison** · expanded=false, checked=false, pressed=false, selected, disabled

Related selectors include `[data-ready="true"]`, `[data-layout="compact"]`, `[aria-expanded="true"]`, `[data-depth="0"]`, `[data-checked="false"]`, `[data-depth]`, `:hover`, `[data-state="unchecked"]`, `[data-state="indeterminate"]`, `[data-type="password"]`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-error="true"]`, `[data-open="false"]`, `:disabled`, `[data-device]`.

## Props

**DataTable** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
{
  rows,
  columns,
  label,
  rowId,
  pageSize = 10,
  pageSizes,
  bulkActions,
  groupBy,
  groupSummary,
  defaultExpanded = [],
  primary,
  actions,
  details,
  childrenOf,
  selected,
  onSelectionChange,
  mode = "auto",
  compactBelow: rawCompactBelow = 64,
}: DataTableProps<T>
~~~

**KeyValuePanel** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
{
  title,
  items,
  actions,
}: {
  title: string
  items: readonly Pair[]
  actions?: ReactNode
}
~~~

**TreeTable** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
props: DataTableProps<T> & Required<Pick<DataTableProps<T>, "childrenOf">>
~~~

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

## Usage

### When to use

Prioritize identifying fields and keep row identities stable so selection follows records through sorting and pagination.

### When not to use

Avoid placing the only record identifier in a low-priority column because narrow layouts may move it into details.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(pointer: fine)`, `(pointer: coarse)`, `(max-width:320px)`, `am-lane (min-width:12rem) and (max-width:16rem)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Use stable row IDs and mark a primary column. Check sort announcements and resize the focused divider with arrow keys. Switch widths after selecting a row.

## Tokens

--acid, --arrival, --card-pad, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --control-small, --coral, --disabled, --ease, --ease-enter, --ease-exit, --ease-fade, --ease-move, --enter-scale, --error, --fast, --feedback, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --fog, --font-sans, --gap-fields, --gap-group, --gap-label, --gap-related, --gray, --hairline, --hidden, --hover, --icon, --icon-small, --indicator, --ink, --ink-motion, --ink-time, --layer-local, --leading-body, --line, --mark-large, --mark-medium, --menu, --menu-shadow, --mono, --motion, --motion-strength, --numeric, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rest, --rose, --rule, --secondary, --selected, --sheet-radius, --shift, --space-1, --space-2, --space-3, --space-4, --space-6, --stock, --success, --text-caption, --text-small, --touch-input-size, --tracking-body, --tracking-mono, --tree-indent, --unit, --weight-bold, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease, --ease-enter, --ease-exit, --ease-fade, --ease-move, --fast, --feedback, --float-time, --ink-motion, --ink-time, --menu, --motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Tree Picker

## Description

Choose folders or individual editions. Search narrows folder selection to matching items and keeps earlier choices.

## Examples

[Live example](http://localhost:4000/artifact#tree-picker)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { nodes } from "./artifact/advanced-data-spec"

import { useState } from "react"

import { TreePicker } from "./artifact/advanced-data"

function PickEditions() {
  const [value, select] = useState(["Baltic atlas"])
  return (
    <TreePicker
      label="editions"
      nodes={nodes}
      defaultExpanded={["Proof"]}
      value={value}
      onChange={select}
    />
  )
}

export default function Example() {
  return (
    <div className="am">
      <PickEditions />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Tree Picker” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Edition selection

## States

Initial attributes by example, including nested controls

- **Edition selection** · checked=false, expanded=false, checked=mixed, expanded=true, checked=true, checked

Related selectors include `[data-layout="compact"]`, `[aria-expanded="true"]`, `[aria-checked="true"]`, `:hover`, `[data-state="unchecked"]`, `[data-state="indeterminate"]`, `[data-type="password"]`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-error="true"]`, `[data-open="false"]`, `:disabled`.

## Props

**TreePicker** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
{
  nodes,
  label,
  value,
  onChange,
  defaultExpanded = [],
}: {
  nodes: readonly TreeNode[]
  label: string
  value: readonly string[]
  onChange: (ids: string[]) => void
  defaultExpanded?: readonly string[]
}
~~~

## Usage

### When to use

Use unique leaf IDs and show the selected count when folders are closed.

### When not to use

Avoid changing hidden selections when the user selects search results.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(pointer: coarse)`, `(max-width:320px)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Verify mixed checkboxes, branch expansion with Space and selection after clearing a query.

## Tokens

--acid, --arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --control-small, --coral, --ease-enter, --ease-exit, --ease-fade, --ease-move, --enter-scale, --error, --fast, --feedback, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --font-sans, --gap-fields, --gap-label, --gap-related, --gray, --hairline, --hidden, --hover, --icon-small, --indicator, --ink, --ink-motion, --ink-time, --layer-local, --leading-body, --line, --mark-large, --menu, --motion, --motion-strength, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rest, --rose, --rule, --secondary, --selected, --sheet-radius, --shift, --space-1, --space-2, --space-3, --space-6, --stock, --text-caption, --text-small, --touch-input-size, --tracking-body, --tracking-mono, --tree-indent, --unit, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --ease-move, --fast, --feedback, --float-time, --ink-motion, --ink-time, --menu, --motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, workspace.css

# Blog Grid

## Description

Filter a responsive journal by topic and read articles inline. Supply a link instead for full posts.

## Examples

[Live example](http://localhost:4000/artifact#blog-grid)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { BlogGrid } from "./artifact/advanced-data"

function Journal() {
  return (
    <BlogGrid
      label="Studio journal"
      posts={[
        {
          id: "type",
          title: "When to cut a new italic",
          category: "Type",
          byline: "Noa Lind · May 12",
          summary:
            "A proof in a single weight can hide how much space a slanted letter needs.",
          cover: <span aria-hidden="true">Aa</span>,
          body: (
            <p>
              Set the same sentence twice, first in roman and then in italic.
              Compare the spaces around the f and the y before adjusting the
              width of the whole line.
            </p>
          ),
        },
        {
          id: "ink",
          title: "Two inks, three colors",
          category: "Process",
          byline: "Eva Park · May 8",
          summary:
            "A second pass through the press can give a small palette an extra color.",
          cover: <span aria-hidden="true">02</span>,
          body: (
            <p>
              Print a small patch of each ink, then overlap them on the actual
              paper. Let the sheet dry before comparing it with the intended
              color in daylight.
            </p>
          ),
        },
        {
          id: "space",
          title: "The quiet side of a page",
          category: "Type",
          byline: "Ali Chen · Apr 24",
          summary:
            "Finding a comfortable margin starts with the reader’s hand.",
          cover: <span aria-hidden="true">¶</span>,
          body: (
            <p>
              Fold a test sheet to its final size. Hold it as you would on the
              train and mark where your thumb rests. Use that mark to set the
              outside margin.
            </p>
          ),
        },
      ]}
    />
  )
}

export default function Example() {
  return (
    <div className="am">
      <Journal />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Blog Grid” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Studio journal

## States

Initial attributes by example, including nested controls

- **Studio journal** · pressed=true, pressed=false, expanded=false

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`.

## Props

**BlogGrid** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
{
  posts,
  label,
}: {
  posts: readonly BlogPost[]
  label: string
}
~~~

## Usage

### When to use

Use short summaries and descriptive article titles. Supply a body or a destination for each story.

### When not to use

Avoid placing essential text only inside a cover.

### Rules

Blocks · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Keep the active topic pressed and give each reading action a unique accessible name.

## Tokens

--accent, --card-pad, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --control-small, --ease-enter, --ease-fade, --ease-move, --fast, --feedback, --fog, --font-heading, --gap-fields, --gap-related, --gray, --hairline, --handle-press, --hover, --ink, --ink-motion, --ink-time, --layer-local, --leading-body, --menu, --motion, --motion-strength, --on-accent, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --sheet-radius, --shift, --space-1, --space-2, --stock, --text-masthead, --text-title, --tracking-body, --tracking-display, --weight-bold, --weight-medium

Motion · Related transition and animation variables include --ease-enter, --ease-fade, --ease-move, --fast, --feedback, --ink-motion, --ink-time, --menu, --motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, workspace.css

# Graphic Identity Card

## Description

Name a project and list its provenance and current status.

## Examples

[Live example](http://localhost:4000/artifact#graphic-identity-card)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { GraphicIdentityCard } from "./artifact/impressions"

const facts = {
  Named: "13 11 2026",
  Purpose: "Reads tide tables",
  Bearing: "200°",
  "Kept at": "example.org",
}

export default function Example() {
  return (
    <div className="am">
      <GraphicIdentityCard
        title="Tidewatch"
        subtitle="loszas-sasson"
        issuer="Pila / Papers"
        status="Live"
        facts={facts}
      />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Graphic Identity Card” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Project

## States


Related selectors include `[data-component]`, `[data-active="true"]`, `[data-device]`.

## Props

**GraphicIdentityCard** · [impressions.tsx](../../apps/v4/components/artifact/impressions.tsx)

~~~tsx
{
  title,
  subtitle,
  facts,
  issuer,
  status,
}: {
  title: string
  subtitle: string
  facts: Record<string, ReactNode>
  issuer: string
  status: string
}
~~~

## Usage

### When to use

Put the project name in the title and the issuing organization in issuer so readers can identify both.

### When not to use

Avoid encoding publication status solely in the artwork. Write it in the status field.

### Rules

Print · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Check wrapping at 320px and the containing panel width. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Keep record identifiers in text. Describe meaningful graphics and hide duplicate marks from assistive technology.

## Tokens

--arrival, --card-pad, --coral, --ease-enter, --fog, --form-width, --gap-fields, --gap-label, --gap-related, --gray, --hairline, --ink, --leading-body, --leading-tight, --line, --mono, --motion, --pad-y, --paper, --shadow, --sheet-radius, --space-2, --space-3, --text-caption, --text-large, --text-micro, --text-small, --text-title, --unit

Motion · Related transition and animation variables include --arrival, --ease-enter, --motion. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · catalogue.css, collection-motion.css, print.css, studio.css, surface-motion.css

# Technical Information Card

## Description

Map normalized readings around a dial in clockwise order and display the mean.

## Examples

[Live example](http://localhost:4000/artifact#technical-information-card)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { TechnicalInformationCard } from "./artifact/impressions"

export default function Example() {
  return (
    <div className="am">
      <TechnicalInformationCard
        title="PILA"
        caption="Papers / 01"
        facts={{
          Name: "Tidewatch",
          Fingerprint: "6ff3 b38d 11c4",
          Bearing: "200°",
        }}
        readings={{ Signal: 48, Phase: 26, Range: 92, Depth: 81 }}
      />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Technical Information Card” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Telemetry

## States


Related selectors include `[data-component]`, `[data-lit="true"]`, `[data-lit="false"]`, `[data-device]`.

## Props

**TechnicalInformationCard** · [impressions.tsx](../../apps/v4/components/artifact/impressions.tsx)

~~~tsx
{
  title,
  facts,
  readings,
  caption,
}: {
  title: string
  facts: Record<string, ReactNode>
  readings: Record<string, number>
  caption: string
}
~~~

## Usage

### When to use

Normalize readings to percentages and keep their order stable so matching axes remain comparable.

### When not to use

Avoid averaging raw temperatures and counts on one dial because their units differ.

### Rules

Print · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Check wrapping at 320px and the containing panel width. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Keep record identifiers in text. Describe meaningful graphics and hide duplicate marks from assistive technology.

## Tokens

--arrival, --card-pad, --control-height, --ease-enter, --ease-fade, --fog, --form-width, --gap-fields, --gap-label, --gap-related, --gray, --hairline, --leading-body, --leading-tight, --line, --menu, --mono, --motion, --motion-strength, --pad-y, --paper, --pattern, --position, --press, --primary, --shadow, --sheet-radius, --slow, --space-1, --space-2, --stagger, --text-caption, --text-heading, --text-large, --text-micro, --text-small, --text-title, --unit, --weight-bold

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-fade, --menu, --motion, --position, --press, --slow, --stagger. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · catalogue.css, collection-motion.css, print.css, studio.css, surface-motion.css

# Specimen Card

## Description

Pair a visual signature with edition and identification details.

## Examples

[Live example](http://localhost:4000/artifact#specimen-card)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { DotMatrix, SpecimenCard } from "./artifact/impressions"

function FieldMark() {
  return (
    <DotMatrix
      columns={22}
      label="Phase map"
      values={Array.from({ length: 484 }, (_, i) => {
        const x = i % 22,
          y = Math.floor(i / 22)
        return Math.max(
          0,
          ...[
            [6, 2, 9],
            [3, 13, 2.5],
            [8, 14, 2.8],
            [17, 9, 1.8],
            [18, 2, 1.5],
            [1, 17, 1.6],
          ].map(([a, b, r]) => Math.min(1, r + 0.7 - Math.hypot(x - a, y - b)))
        )
      })}
    />
  )
}

export default function Example() {
  return (
    <div className="am">
      <SpecimenCard
        name="Named"
        code="P / 01"
        description="A name / A likeness · Papers / One key"
        art={<FieldMark />}
        edition="Sys. / 001"
      />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Specimen Card” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Edition

## States


Related selectors include `[data-component]`, `[data-device]`.

## Props

**DotMatrix** · [impressions.tsx](../../apps/v4/components/artifact/impressions.tsx)

~~~tsx
{
  values,
  label,
  columns = 12,
}: {
  values: number[]
  label: string
  columns?: number
}
~~~

**SpecimenCard** · [impressions.tsx](../../apps/v4/components/artifact/impressions.tsx)

~~~tsx
{
  name,
  code,
  description,
  art,
  edition,
}: {
  name: string
  code: string
  description: string
  art: ReactNode
  edition: string
}
~~~

## Usage

### When to use

Pair a recognizable specimen name with a stable code so similar editions can be distinguished.

### When not to use

Avoid assigning the current list position as the code because sorting would change the identity.

### Rules

Print · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(max-width: 700px)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Keep record identifiers in text. Describe meaningful graphics and hide duplicate marks from assistive technology.

## Tokens

--arrival, --card-pad, --coral, --cycle, --ease, --ease-enter, --fog, --form-width, --gap-fields, --gap-label, --gap-related, --hairline, --leading-tight, --line, --mark-medium, --mono, --motion, --paper, --pattern, --rule, --shadow, --sheet-radius, --space-1, --space-2, --space-3, --text-large, --text-lead, --text-small, --text-title, --unit, --weight-bold

Motion · Related transition and animation variables include --arrival, --cycle, --ease, --ease-enter, --motion. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · catalogue.css, collection-motion.css, insights.css, print.css, studio.css, surface-motion.css

# Empty State

## Description

Give an empty collection a next step. The icon and text change in place as records arrive or filters clear.

## Examples

[Live example](http://localhost:4000/artifact#empty-state)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Button } from "./artifact/controls"

import { Print } from "./artifact/graphics"

import { EmptyState } from "./artifact/interactions"

const plates = ["Ridge line", "Interference", "Orbit"].map((title, i) => ({
  title,
  id: String(i),
  subtitle: "P / 0" + (i + 1),
  art: <Print scene={i} />,
}))

function FirstRun({ search = false }: { search?: boolean }) {
  const [ready, set] = useState(false)
  return (
    <EmptyState
      kind={ready ? "complete" : search ? "search" : "folder"}
      title={
        ready
          ? search
            ? "3 plates found"
            : "Collection created"
          : search
            ? "No plates found"
            : "Start a collection"
      }
      description={
        ready
          ? search
            ? plates.map((p) => p.title).join(" · ")
            : "Your first collection is ready for artwork."
          : search
            ? "No plates match the active color filter."
            : "Keep related prints, proofs and editions in one place."
      }
      action={
        <Button kind={ready ? "quiet" : "solid"} onClick={() => set(!ready)}>
          {ready
            ? search
              ? "Reapply filter"
              : "Remove collection"
            : search
              ? "Clear filter"
              : "Create collection"}
        </Button>
      }
    />
  )
}

export default function Example() {
  return (
    <div className="am">
      <FirstRun />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Empty State” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

First use · No results · Inbox

## States

Initial attributes by example, including nested controls

- **First use** · live=polite
- **No results** · live=polite
- **Inbox** · live=polite

Related selectors include `[data-layout="compact"]`, `[data-dark="true"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-scene="0"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `[aria-hidden]`, `[data-device]`, `[data-component="empty-state"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**Print** · [graphics.tsx](../../apps/v4/components/artifact/graphics.tsx)

~~~tsx
{ scene = 0 }: { scene?: number }
~~~

**EmptyState** · [interactions.tsx](../../apps/v4/components/artifact/interactions.tsx)

~~~tsx
{
  kind = "folder",
  title,
  description,
  action,
  illustration,
  label,
}: {
  kind?: EmptyKind
  title: string
  description: string
  action?: ReactNode
  illustration?: ReactNode
  label?: string
}
~~~

## Usage

### When to use

Offer Clear filters when a search hides existing records so the collection can be recovered.

### When not to use

Avoid showing the create-first-record prompt during loading because the collection may already contain data.

### Rules

Interactions · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Keep focus on the current control when the message changes. Use a specific action that resolves the empty view. Reserve loading indicators for requests still in progress.

## Tokens

--compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --gap-fields, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --lilac, --menu, --motion, --motion-strength, --on-primary, --pad-y, --paper, --pattern, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --slow, --space-1, --space-2, --space-4, --stagger, --text-heading, --text-small, --tracking-body, --tracking-tight, --weight-medium

Motion · Related transition and animation variables include --ease, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --ink-motion, --menu, --motion, --press, --slow, --stagger. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Card Stack

## Description

Review one proof at a time. Swipe horizontally or use the arrow buttons.

## Examples

[Live example](http://localhost:4000/artifact#card-stack)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Print } from "./artifact/graphics"

import { CardStack } from "./artifact/interactions"

const plates = ["Ridge line", "Interference", "Orbit"].map((title, i) => ({
  title,
  id: String(i),
  subtitle: "P / 0" + (i + 1),
  art: <Print scene={i} />,
}))

function Deck() {
  const [index, set] = useState(0)
  return <CardStack items={plates} current={index} onChange={set} />
}

export default function Example() {
  return (
    <div className="am">
      <Deck />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Card Stack” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Contact · Approval queue

## States

Initial attributes by example, including nested controls

- **Contact** · live=polite
- **Approval queue** · expanded=false, live=polite

Related selectors include `[data-layout="compact"]`, `[data-dark="true"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-scene="0"]`, `[data-layout="vertical"]`, `[data-depth="1"]`, `[data-depth="2"]`, `[data-open="true"]`, `[data-open="false"]`, `:disabled`.

## Props

**Print** · [graphics.tsx](../../apps/v4/components/artifact/graphics.tsx)

~~~tsx
{ scene = 0 }: { scene?: number }
~~~

**CardStack** · [interactions.tsx](../../apps/v4/components/artifact/interactions.tsx)

~~~tsx
{
  items,
  current,
  onChange,
  label = "Plates",
}: {
  items: readonly Sheet[]
  current: number
  onChange: (index: number) => void
  label?: string
}
~~~

## Usage

### When to use

Keep current within the item list after removing a proof so the next card stays visible.

### When not to use

Avoid covering the arrow controls with a full-card link because keyboard users need another way to advance.

### Rules

Interactions · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Keep a visible keyboard alternative to gestures. Test rapid reversals and reduced motion before shipping.

## Tokens

--compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease, --ease-enter, --ease-fade, --fast, --feedback, --fog, --form-width, --gap-group, --gap-related, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --lilac, --line, --menu, --motion, --motion-strength, --on-primary, --pad-y, --paper, --pattern, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --shadow, --sheet-radius, --slow, --space-1, --space-2, --space-3, --space-5, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --ease, --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --motion, --press, --slow. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Gauge

## Description

Track a bounded quantity with a moving pointer and a numeric readout.

## Examples

[Live example](http://localhost:4000/artifact#gauge)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Button } from "./artifact/controls"

import { Gauge } from "./artifact/interactions"

function Capacity() {
  const [n, set] = useState(68)
  return (
    <div className="am-stack">
      <Gauge label="Storage" value={n} />
      <div className="am-ix-pair">
        <Button
          kind="quiet"
          disabled={n === 0}
          onClick={() => set(Math.max(n - 12, 0))}
        >
          Free space
        </Button>
        <Button disabled={n === 100} onClick={() => set(Math.min(n + 12, 100))}>
          Add files
        </Button>
      </div>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Capacity />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Gauge” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Capacity

## States


Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[aria-hidden]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**Gauge** · [interactions.tsx](../../apps/v4/components/artifact/interactions.tsx)

~~~tsx
{
  value,
  max = 100,
  label,
  unit = "%",
}: {
  value: number
  max?: number
  label: string
  unit?: string
}
~~~

## Usage

### When to use

Use a named quantity with a meaningful upper bound so pointer position has a clear interpretation.

### When not to use

Avoid substituting zero for a missing reading because zero indicates a measured value.

### Rules

Interactions · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width: 700px)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Keep a visible keyboard alternative to gestures. Test rapid reversals and reduced motion before shipping.

## Tokens

--compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease, --ease-enter, --ease-fade, --fast, --feedback, --gap-related, --gray, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --menu, --motion, --number-font, --numeric, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --slow, --space-1, --space-2, --text-display, --text-title, --tracking-body, --tracking-tight, --weight-medium

Motion · Related transition and animation variables include --ease, --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --motion, --press, --slow. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, workspace.css

# Image Compare

## Description

Drag the divider or use the arrow keys to compare two layers.

## Examples

[Live example](http://localhost:4000/artifact#image-compare)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Print } from "./artifact/graphics"

import { ImageCompare } from "./artifact/interactions"

function Compare() {
  const [value, set] = useState(46)
  return (
    <ImageCompare
      label="Compare dot patterns"
      beforeLabel="Spiral"
      afterLabel="Sphere"
      before={<Print scene={1} />}
      after={<Print scene={2} />}
      value={value}
      onChange={set}
    />
  )
}

export default function Example() {
  return (
    <div className="am">
      <Compare />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Image Compare” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Patterns

## States


Related selectors include `[data-dark="true"]`, `[data-scene="0"]`, `:hover`.

## Props

**Print** · [graphics.tsx](../../apps/v4/components/artifact/graphics.tsx)

~~~tsx
{ scene = 0 }: { scene?: number }
~~~

**ImageCompare** · [interactions.tsx](../../apps/v4/components/artifact/interactions.tsx)

~~~tsx
{
  before,
  after,
  label,
  beforeLabel = "Before",
  afterLabel = "After",
  value,
  onChange,
}: RangeProps & {
  before: ReactNode
  after: ReactNode
  beforeLabel?: string
  afterLabel?: string
}
~~~

## Usage

### When to use

Align the crops and label both layers so the divider reveals the actual change.

### When not to use

Avoid comparing unrelated viewpoints because moving the divider would also shift the subject.

### Rules

Interactions · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Give both layers accessible names and label the slider with the property being compared.

## Tokens

--control-radius, --coral, --ease, --ease-enter, --focus, --lilac, --motion, --motion-strength, --on-primary, --paper, --pattern, --press, --primary, --rule, --slow, --space-4, --space-8, --split

Motion · Related transition and animation variables include --ease, --ease-enter, --motion, --press, --slow. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · base.css, catalogue.css, editions.css, interactions.css, surface-motion.css

# Ruler Slider

## Description

Adjust a measurement against a centered registration line.

## Examples

[Live example](http://localhost:4000/artifact#ruler-slider)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { RulerSlider } from "./artifact/interactions"

function Ruler() {
  const [value, set] = useState(64)
  return (
    <RulerSlider
      label="Image width"
      value={value}
      min={10}
      max={150}
      unit=" mm"
      onChange={set}
    />
  )
}

export default function Example() {
  return (
    <div className="am">
      <Ruler />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Ruler Slider” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Millimeters

## States


Related selectors include `[aria-hidden]`.

## Props

**RulerSlider** · [interactions.tsx](../../apps/v4/components/artifact/interactions.tsx)

~~~tsx
{
  value,
  onChange,
  label,
  min = 0,
  max = 100,
  step = 1,
  unit = "",
}: RangeProps & { min?: number; max?: number; step?: number; unit?: string }
~~~

## Usage

### When to use

Set measurement bounds and include the unit beside the reading to make each adjustment unambiguous.

### When not to use

Avoid switching between millimetres and inches by changing the suffix alone. Convert the bounds and value together.

### Rules

Interactions · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Check wrapping at 320px and the containing panel width. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Keep a visible keyboard alternative to gestures. Test rapid reversals and reduced motion before shipping.

## Tokens

--control-height, --control-radius, --coral, --ease, --ease-enter, --focus, --gray, --hairline, --ink, --menu, --motion, --number-font, --numeric, --paper, --rule, --space-1, --text-title, --tracking-tight

Motion · Related transition and animation variables include --ease, --ease-enter, --menu, --motion. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · interactions.css

# Onboarding Checklist

## Description

Check and undo tasks while a segmented bar tracks completion.

## Examples

[Live example](http://localhost:4000/artifact#onboarding-checklist)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { OnboardingChecklist } from "./artifact/interactions"

function Checklist() {
  const [done, set] = useState(["Connect printer"])
  return (
    <OnboardingChecklist
      title="Prepare the press"
      items={[
        "Connect printer",
        "Load paper",
        "Calibrate colors",
        "Print test strip",
      ].map((title) => ({ id: title, title, done: done.includes(title) }))}
      onToggle={(id) =>
        set(done.includes(id) ? done.filter((x) => x !== id) : [...done, id])
      }
    />
  )
}

export default function Example() {
  return (
    <div className="am">
      <Checklist />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Onboarding Checklist” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Setup

## States

Initial attributes by example, including nested controls

- **Setup** · checked=true, checked=false

Related selectors include `[data-done="true"]`, `[aria-checked="true"]`, `[aria-checked="false"]`.

## Props

**OnboardingChecklist** · [interactions.tsx](../../apps/v4/components/artifact/interactions.tsx)

~~~tsx
{
  title,
  items,
  onToggle,
}: {
  title: string
  items: readonly { id: string; title: string; done: boolean }[]
  onToggle: (id: string) => void
}
~~~

## Usage

### When to use

Give each task a concrete completion condition so the progress bar reflects work done.

### When not to use

Avoid treating an opened instruction as a completed step because the user may still need to perform it.

### Rules

Interactions · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Check wrapping at 320px and the containing panel width. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Keep a visible keyboard alternative to gestures. Test rapid reversals and reduced motion before shipping.

## Tokens

--control-height, --control-radius, --ease, --ease-enter, --fast, --gap-label, --gap-related, --gray, --hairline, --line, --menu, --motion, --on-primary, --press, --pressed, --primary, --slow, --space-1, --space-5, --text-small

Motion · Related transition and animation variables include --ease, --ease-enter, --fast, --menu, --motion, --press, --slow. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · interactions.css

# Slider

## Description

Move the calibrated handle or use the arrow keys. Range controls use two handles. Aperture advances by tenths and print runs by five.

## Examples

[Live example](http://localhost:4000/artifact#slider)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { Signal } from "./artifact/cards"

export default function Example() {
  return (
    <div className="am">
      <Signal />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Slider” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Signal · Range · Continuous · Stepped · Disabled

## States

Initial attributes by example, including nested controls

- **Signal** · disabled=false, checked=true, checked
- **Range** · disabled=false
- **Continuous** · disabled=false
- **Stepped** · disabled=false
- **Disabled** · disabled=true

Related selectors include `[data-dark="true"]`, `[data-ink="true"]`, `[data-track="range"]`, `[data-track="continuous"]`, `[data-track="stepped"]`, `[data-state="checked"]`, `[data-choice]`, `:focus-visible`, `[data-disabled]`, `:active`, `:focus`, `[data-orientation="vertical"]`, `[data-active="false"]`, `[data-active="true"]`, `[data-state="indeterminate"]`, `[data-inverted="true"]`.

## Props

**Signal** · [cards.tsx](../../apps/v4/components/artifact/cards.tsx)

~~~tsx
{ initial = 64 }: { initial?: number }
~~~

## Usage

### When to use

Match step to the smallest useful adjustment and pass two values when choosing a range.

### When not to use

Avoid rounding a fractional value on every change because this can swallow keyboard increments.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(pointer: coarse)`, `(max-width:320px)`, `am-dashboard (max-width:27rem)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Set descriptive thumb labels and units. Test small increments with the arrow keys.

## Tokens

--arrival, --card-pad, --control-font, --control-height, --control-large, --control-radius, --control-small, --coral, --disabled, --ease, --ease-enter, --ease-fade, --ease-move, --fast, --focus, --fog, --gap-fields, --gray, --hairline, --handle-press, --ink, --ink-time, --leading-tight, --lever-height, --lever-inset, --line, --mark-medium, --menu, --mono, --motion, --numeric, --orange, --panel-time, --paper, --pattern, --press, --pressed, --primary, --print-ink, --quiet, --release, --rule, --shadow, --sheet-radius, --slow, --space-1, --space-10, --space-2, --space-3, --space-4, --space-6, --stagger, --stock, --text-caption, --text-display, --text-heading, --text-hero, --text-large, --text-lead, --text-masthead, --text-micro, --text-title, --tracking-display, --tracking-mono, --tracking-tight, --unit, --weight-medium, --weight-normal

Motion · Related transition and animation variables include --arrival, --ease, --ease-enter, --ease-fade, --ease-move, --fast, --handle-press, --ink-time, --menu, --motion, --panel-time, --press, --release, --slow, --stagger. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · base.css, catalogue.css, control-motion.css, forms.css, print.css, responsive.css, surface-motion.css, workspace.css

# Card

## Description

Open the collection to browse its plates. Identity, feature, editorial and information records each use a distinct hierarchy.

## Examples

[Live example](http://localhost:4000/artifact#card)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { Card } from "./artifact/plates"

import { Slides } from "./artifact/surfaces"

export default function Example() {
  return (
    <div className="am">
      <Card name="Alpine Studies" caption="24 specimens · Vol. 01">
        <Slides titles={["North face", "Interference", "Orbit"]} />
      </Card>
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Card” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Collection · Identity · Feature · Editorial · Information

## States

Initial attributes by example, including nested controls

- **Collection** · haspopup=dialog, expanded=false

Related selectors include `[data-layout="compact"]`, `[data-dark="true"]`, `:hover`, `[data-state="on"]`, `[data-ink="1"]`, `[data-ink="2"]`, `[data-ink="3"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-removable="true"]`, `[data-scene="0"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `[data-size="small"]`, `[data-size="medium"]`, `[data-size="large"]`, `[data-size]`, `[data-expandable]`, `[aria-hidden="true"]`, `:disabled`, `[data-plate="21"]`, `[aria-expanded="true"]`.

## Props

**Card** · [plates.tsx](../../apps/v4/components/artifact/plates.tsx)

~~~tsx
{
  name,
  caption,
  children,
}: {
  name: string
  caption: string
  children: ReactNode
}
~~~

**Slides** · [surfaces.tsx](../../apps/v4/components/artifact/surfaces.tsx)

~~~tsx
{
  titles,
  loop = true,
  label = "Plate viewer",
}: {
  titles: string[]
  loop?: boolean
  label?: string
}
~~~

## Usage

### When to use

Name the collection and summarize its contents in the caption so readers know what opening it reveals.

### When not to use

Avoid nesting independent buttons inside a card link because the resulting activation target is ambiguous.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)`, `(max-width: 700px)`, `(max-width:320px)`, `(max-width: 900px)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.

## Tokens

--accent, --acid, --arrival, --card-pad, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --control-small, --disabled, --ease, --ease-enter, --ease-exit, --ease-fade, --enter-scale, --fast, --feedback, --field-fill, --float-time, --fog, --gap-fields, --gap-group, --gap-label, --gap-related, --green, --grow-delay, --hairline, --hidden, --hover, --indicator-motion, --ink, --ink-motion, --layer-local, --leading-body, --leading-display, --lift, --lilac, --mark-large, --mark-medium, --menu, --mono, --motion, --motion-strength, --olive, --on-primary, --orange, --pad-y, --paper, --pattern, --presence-buffer, --press, --pressed, --primary, --print-ink, --red, --rose, --rule, --secondary, --selected, --shadow, --sheet-radius, --shift, --slow, --space-1, --space-2, --space-3, --space-4, --space-5, --space-6, --stagger, --stock, --text-caption, --text-display, --text-hero, --text-large, --text-lead, --text-masthead, --text-micro, --text-number, --text-title, --tracking-body, --tracking-display, --tracking-tight, --unit, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --float-time, --grow-delay, --indicator-motion, --ink-motion, --menu, --motion, --presence-buffer, --press, --slow, --stagger. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, motion.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Chart

## Description

Compare visits with the previous period. Hover or use left and right arrows on the plot for exact daily counts. Switch series in the coverage chart.

## Examples

[Live example](http://localhost:4000/artifact#chart)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { Analytics } from "./artifact/data"

export default function Example() {
  return (
    <div className="am">
      <Analytics />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Chart” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Area · Comparison · Single · Empty

## States

Initial attributes by example, including nested controls

- **Area** · expanded=false, haspopup=listbox
- **Comparison** · pressed=true, pressed=false

Related selectors include `[data-dark="true"]`, `[data-plate="9"]`, `[data-plate="19"]`, `[data-current="false"]`, `[aria-pressed="true"]`, `[data-plate]`, `[data-reduced-motion]`, `[data-waiting]`, `:focus-within`, `:focus-visible`, `[data-component]`, `:hover`, `[aria-expanded="true"]`, `[data-plate="21"]`, `[data-kind="Screens"]`, `[data-device]`.

## Props

**Analytics** · [data.tsx](../../apps/v4/components/artifact/data.tsx)

~~~tsx
No props
~~~

## Usage

### When to use

Label the period and keep daily counts available by keyboard so readers can inspect individual points.

### When not to use

Avoid comparing raw totals across unequal date windows without explaining the difference in duration.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width: 1200px)`, `(max-width: 1030px)`, `(max-width: 700px)`, `(max-width: 420px)`, `(max-width:320px)`, `(max-width: 900px)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Include the period and units in text and provide an alternative way to read individual data points.

## Tokens

--arrival, --card-pad, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --disabled, --ease-enter, --ease-fade, --error, --fast, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --fog, --font-sans, --form-width, --gap-fields, --gap-group, --gap-label, --gap-related, --gray, --green, --grow-delay, --hairline, --hidden, --indicator-motion, --ink, --inset-nested, --leading-body, --leading-tight, --line, --mark-medium, --menu, --mint, --mono, --olive, --orange, --pad-y, --panel-time, --paper, --presence-buffer, --press, --pressed, --print-ink, --release, --rest, --rule, --shadow, --sheet-radius, --shift, --space-1, --space-2, --space-3, --space-35, --space-4, --space-5, --space-6, --stock, --text-caption, --text-heading, --text-hero, --text-large, --text-masthead, --text-micro, --text-regular, --text-small, --text-title, --tracking-body, --tracking-display, --unit, --weight-medium, --weight-normal

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-fade, --fast, --float-time, --grow-delay, --indicator-motion, --menu, --panel-time, --presence-buffer, --press, --release. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · base.css, catalogue.css, control-motion.css, data-motion.css, documents.css, forms.css, layers.css, motion.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, surface-motion.css

# Calendar

## Description

Choose the beginning and end of a run. Use the arrow keys to move by day or week, then Enter to mark a date.

## Examples

[Live example](http://localhost:4000/artifact#calendar)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import type { DateRange } from "react-day-picker"

import { Calendar } from "./artifact/data"

function Range({ blank = false }: { blank?: boolean }) {
  const [range, set] = useState<DateRange | undefined>(
    blank
      ? undefined
      : { from: new Date(2026, 5, 9), to: new Date(2026, 5, 14) }
  )
  return <Calendar range={range} setRange={set} />
}

export default function Example() {
  return (
    <div className="am">
      <Range />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Calendar” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Range · Unmarked · Popover

## States

Initial attributes by example, including nested controls

- **Range** · live=polite, selected=true
- **Unmarked** · live=polite
- **Popover** · haspopup=dialog, expanded=false

Related selectors include `:hover`, `:disabled`, `:focus-visible`, `[aria-expanded="true"]`, `:focus`, `:active`, `:focus-within`.

## Props

**Calendar** · [data.tsx](../../apps/v4/components/artifact/data.tsx)

~~~tsx
{
  range,
  setRange,
}: {
  range?: DateRange
  setRange: (r: DateRange | undefined) => void
}
~~~

## Usage

### When to use

Retain the partial range while the user chooses an end date so the starting day stays marked.

### When not to use

Avoid committing the first selected date as both endpoints before the range is complete.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width:320px)`, `(pointer: coarse)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Check month navigation, selected dates and unavailable days with a keyboard.

## Tokens

--acid, --calendar-width, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-medium, --control-pad, --control-radius, --control-small, --ease, --ease-enter, --ease-fade, --error, --feedback, --field-fill, --field-focus, --field-hover, --float-time, --focus, --fog, --font-heading, --gray, --hairline, --hover, --ink, --leading-body, --leading-tight, --menu, --number-font, --numeric, --pad-y, --paper, --popup-limit, --press, --pressed, --print-ink, --release, --rule, --space-1, --space-2, --space-4, --space-5, --space-8, --text-caption, --text-display, --text-heading, --text-regular, --tracking-body, --tracking-display, --unit, --weight-bold

Motion · Related transition and animation variables include --ease, --ease-enter, --ease-fade, --feedback, --float-time, --menu, --press, --release. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · base.css, control-motion.css, data-motion.css, forms.css, print.css, responsive.css

# Abstract Loader

## Description

Announce an indeterminate operation with a moving registration mark.

## Examples

[Live example](http://localhost:4000/artifact#abstract-loader)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { AbstractLoader } from "./artifact/impressions"

export default function Example() {
  return (
    <div className="am">
      <AbstractLoader label="Synchronizing plates" />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Abstract Loader” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Sync

## States


See the live variants above for behavior.

## Props

**AbstractLoader** · [impressions.tsx](../../apps/v4/components/artifact/impressions.tsx)

~~~tsx
{ label }: { label: string }
~~~

## Usage

### When to use

Name the pending operation and remove the loader on success or failure so its announcement stays accurate.

### When not to use

Avoid inventing a completion percentage when the amount of remaining work is unknown.

### Rules

Print · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Check wrapping at 320px and the containing panel width. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Keep record identifiers in text. Describe meaningful graphics and hide duplicate marks from assistive technology.

## Tokens

--cycle, --ease, --gap-related, --mark-medium, --pattern, --rule, --space-2

Motion · Related transition and animation variables include --cycle, --ease. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · insights.css, print.css

# Accordion

## Description

Open one numbered chapter at a time. Arrow keys move between headings and Enter unfolds the text.

## Examples

[Live example](http://localhost:4000/artifact#accordion)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { Accordion } from "./artifact/layers"

const paper = {
  Materials: "Cotton rag, 240 gsm. Grain runs parallel to the binding.",
  Process: "Two impressions, first carbon black and then vermilion.",
  Edition: "Twenty-four numbered copies.",
}

export default function Example() {
  return (
    <div className="am">
      <Accordion items={paper} />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Accordion” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

First open · Collapsed

## States

Initial attributes by example, including nested controls

- **First open** · expanded=true, expanded=false
- **Collapsed** · expanded=false

Related selectors include `[data-state="open"]`.

## Props

**Accordion** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{
  items,
  defaultOpen = true,
}: {
  items: Record<string, ReactNode>
  defaultOpen?: boolean
}
~~~

## Usage

### When to use

Use a short descriptive heading for each chapter so the closed list works as an index.

### When not to use

Avoid separating instructions that must be read together into mutually exclusive panels.

### Rules

Navigation · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Check wrapping at 320px and the containing panel width. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Give each navigation landmark a distinct name. Mark the current destination and keep focus visible when layouts collapse.

## Tokens

--acid, --arrival, --control-font, --control-gap, --control-height, --control-radius, --ease-enter, --ease-exit, --ease-fade, --float-time, --gap-group, --gray, --hidden, --ink-motion, --leading-body, --menu, --motion, --panel-time, --print-ink, --rest, --shift, --space-1, --space-3, --space-4, --space-6, --space-8, --text-body, --text-heading, --tracking-body, --tracking-tight, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --float-time, --ink-motion, --menu, --motion, --panel-time. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · base.css, control-motion.css, documents.css, layers.css, navigation-motion.css, print.css

# Activity Feed

## Description

Read recent changes, then reveal earlier events on demand.

## Examples

[Live example](http://localhost:4000/artifact#activity-feed)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { events } from "./artifact/advanced-data-spec"

import { ActivityFeed } from "./artifact/advanced-data"

export default function Example() {
  return (
    <div className="am">
      <ActivityFeed events={events} limit={2} />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Activity Feed” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Publishing activity

## States

Initial attributes by example, including nested controls

- **Publishing activity** · live=polite

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`.

## Props

**ActivityFeed** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
{
  events,
  label = "Activity",
  limit = 5,
}: {
  events: readonly HistoryEvent[]
  label?: string
  limit?: number
}
~~~

## Usage

### When to use

Order events by recency before applying the initial limit so the newest changes appear first.

### When not to use

Avoid replacing earlier events as new records arrive because readers may be reviewing the history.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --coral, --ease-enter, --ease-fade, --fast, --feedback, --gap-fields, --gray, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --line, --menu, --numeric, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --space-1, --space-2, --space-3, --text-small, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Alert

## Description

An indexed status line pairs each severity with a symbol and a named edge. Errors announce immediately.

## Examples

[Live example](http://localhost:4000/artifact#alert)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { Alert } from "./artifact/layers"

export default function Example() {
  return (
    <div className="am">
      <div className="am-stack">
        <Alert tone="success">Edition saved</Alert>
        <Alert tone="info">New proof ready</Alert>
      </div>
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Alert” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Status · Attention

## States


See the live variants above for behavior.

## Props

**Alert** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{
  tone,
  children,
}: {
  tone: keyof typeof symbols
  children: ReactNode
}
~~~

## Usage

### When to use

Use an error tone for a failed operation and describe how to recover so the announcement is actionable.

### When not to use

Avoid announcing ordinary progress as an error because urgent updates interrupt screen reader users.

### Rules

Feedback · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Check wrapping at 320px and the containing panel width. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Announce updates with a polite live region. Avoid stealing focus for background work or relying on pigment alone.

## Tokens

--arrival, --control-font, --control-gap, --control-icon, --control-radius, --control-small, --ease-fade, --error, --gap-fields, --info, --ink, --menu, --paper, --rule, --space-1, --space-4, --space-5, --success, --tone, --warning, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-fade, --menu. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · base.css, control-motion.css, layers.css, surface-motion.css

# Alert Dialog

## Description

A confirmation sheet gives Cancel initial focus. Confirm edits the draft and Restore reverses the action.

## Examples

[Live example](http://localhost:4000/artifact#alert-dialog)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Button } from "./artifact/controls"

import { AlertDialog } from "./artifact/layers"

function Decision({ archive = false }: { archive?: boolean }) {
  const [acted, act] = useState(false)
  return (
    <div className="am-draft">
      <div className="am-row">
        <small>Plate / 03</small>
        <small>{acted ? (archive ? "Archived" : "Original") : "Draft"}</small>
      </div>
      <h3>Optical studies</h3>
      <div className="am-row">
        <span aria-hidden className="am-perforation" />
        {acted ? (
          <Button kind="text" onClick={() => act(false)}>
            Restore
          </Button>
        ) : (
          <AlertDialog
            title={archive ? "Archive this plate?" : "Discard edits?"}
            onConfirm={() => act(true)}
            trigger={
              <Button kind={archive ? "quiet" : "danger"}>
                {archive ? "Archive" : "Discard edits"}
              </Button>
            }
          >
            {archive
              ? "Move this draft out of the active set. You can restore it later."
              : "Restore the original plate and remove your unsaved changes."}
          </AlertDialog>
        )}
      </div>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Decision />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Alert Dialog” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Discard · Archive

## States

Initial attributes by example, including nested controls

- **Discard** · haspopup=dialog, expanded=false
- **Archive** · haspopup=dialog, expanded=false

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `[data-palette]`, `[data-vaul-overlay]`, `[data-state="closed"]`, `:disabled`, `[data-plate="21"]`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**AlertDialog** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{
  title,
  children,
  trigger,
  onConfirm,
}: Surface & { onConfirm: () => void }
~~~

## Usage

### When to use

Name the consequence in the title and perform the change in onConfirm so Cancel leaves the draft untouched.

### When not to use

Avoid opening a confirmation for routine navigation because it interrupts work without preventing loss.

### Rules

Overlays · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width: 700px)`, `(max-width:320px)`, `(max-width: 900px)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Name the surface from its heading. Verify Escape dismissal and focus return to the opener at every preview width.

## Tokens

--accent, --acid, --arrival, --border, --calendar-width, --card-pad, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-medium, --control-pad, --control-radius, --control-small, --coral, --cycle, --density, --disabled, --dot, --drawer-width, --ease, --ease-edge, --ease-enter, --ease-exit, --ease-fade, --ease-move, --edge-time, --enter-scale, --error, --exit-time, --fast, --feedback, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --fog, --font-heading, --font-sans, --form-width, --gap-fields, --gap-group, --gap-label, --gap-related, --gap-section, --gray, --green, --grow-delay, --hairline, --handle-press, --hidden, --hover, --icon, --icon-small, --indicator, --indicator-motion, --info, --ink, --ink-motion, --ink-time, --inset-nested, --label-drop, --label-opacity, --label-time, --layer-alpha, --layer-ease, --layer-local, --layer-offset, --layer-panel, --layer-popover, --layer-scale, --layer-time, --layer-toast, --layer-veil, --layout-gap, --leading-body, --leading-display, --leading-tight, --leave-time, --lift, --lilac, --line, --mark-large, --mark-medium, --mark-small, --menu, --menu-shadow, --mint, --mono, --motion, --motion-strength, --nav-height, --number-font, --numeric, --olive, --on-accent, --on-primary, --orange, --origin, --pad-x, --pad-y, --panel-time, --paper, --pattern, --pitch, --popup-gutter, --popup-width, --presence-buffer, --press, --pressed, --primary, --print-ink, --quiet, --red, --reduced-motion, --release, --rest, --rose, --rule, --scrim, --scroll-mark, --scroll-size, --scroll-thumb, --scroll-track, --secondary, --selected, --shade, --shadow, --sheet-radius, --shift, --slow, --space-1, --space-10, --space-12, --space-14, --space-16, --space-2, --space-20, --space-24, --space-3, --space-35, --space-4, --space-5, --space-6, --space-7, --space-8, --space-9, --stagger, --stock, --stroke, --success, --text-body, --text-caption, --text-display, --text-heading, --text-hero, --text-large, --text-lead, --text-masthead, --text-micro, --text-number, --text-regular, --text-small, --text-title, --touch-input-size, --tracking-body, --tracking-display, --tracking-mono, --tracking-tight, --tree-indent, --unit, --warning, --weight-bold, --weight-medium, --weight-normal

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --float-time, --grow-delay, --ink-motion, --layer-ease, --layer-time, --leave-time, --menu, --presence-buffer, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, motion.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, surface-motion.css, tokens.css, workspace.css

# Animated Counter

## Description

Roll only the digits that change while keeping the formatted value available to screen readers.

## Examples

[Live example](http://localhost:4000/artifact#animated-counter)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Minus, Plus } from "lucide-react"

import { Button } from "./artifact/controls"

import { AnimatedCounter } from "./artifact/interactions"

function Counter() {
  const [count, set] = useState(980)
  return (
    <div className="am-stack">
      <small>Edition size</small>
      <div className="am-row">
        <Button
          kind="icon"
          disabled={count <= 0}
          aria-label="Remove 20 copies"
          onClick={() => set(count - 20)}
        >
          <Minus />
        </Button>
        <output className="am-ix-total">
          <AnimatedCounter value={count} />
        </output>
        <Button
          kind="icon"
          disabled={count >= 10000}
          aria-label="Add 20 copies"
          onClick={() => set(count + 20)}
        >
          <Plus />
        </Button>
      </div>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Counter />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Animated Counter” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Copies

## States


Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[aria-hidden]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**AnimatedCounter** · [interactions.tsx](../../apps/v4/components/artifact/interactions.tsx)

~~~tsx
{
  value,
  locale = "en-US",
  digits = 0,
}: {
  value: number
  locale?: string
  digits?: number
}
~~~

## Usage

### When to use

Supply the final formatted value as one accessible reading so changing digits remain intelligible.

### When not to use

Avoid live announcements for every rolling digit because intermediate numbers are animation frames.

### Rules

Interactions · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Keep a visible keyboard alternative to gestures. Test rapid reversals and reduced motion before shipping.

## Tokens

--compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease, --ease-enter, --ease-fade, --fast, --feedback, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --menu, --motion, --number-font, --numeric, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --space-1, --space-2, --text-display, --tracking-body, --tracking-tight, --weight-medium

Motion · Related transition and animation variables include --ease, --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, workspace.css

# Application Shell

## Description

Keep the selected section as a sidebar becomes mobile navigation. Move a plate to update the totals.

## Examples

[Live example](http://localhost:4000/artifact#application-shell)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Bell, Columns3, Folder, LayoutGrid } from "lucide-react"

import { Screen } from "./artifact/graphics"

import {
  ApplicationShell,
  CommandCenter,
  DashboardGrid,
  FileExplorer,
  KanbanBoard,
  NotificationCenter,
  StatusBar,
  type ExplorerEntry,
  type WorkspaceNotice,
} from "./artifact/workspace"

const sections = [
  { id: "overview", label: "Overview", icon: <LayoutGrid /> },
  { id: "board", label: "Queue", icon: <Columns3 /> },
  { id: "files", label: "Files", icon: <Folder /> },
  { id: "inbox", label: "Inbox", icon: <Bell /> },
]

const stages = [
  { id: "draft", label: "Draft" },
  { id: "proof", label: "Proof" },
  { id: "print", label: "Print" },
]

const jobs = [
  {
    id: "001",
    title: "North pier",
    column: "draft",
    detail: <small>Plate 01 / Cyan</small>,
  },
  {
    id: "002",
    title: "Sea wall",
    column: "proof",
    detail: <small>Plate 02 / Black</small>,
  },
  {
    id: "003",
    title: "Breakwater",
    column: "print",
    detail: <small>Plate 03 / Duotone</small>,
  },
]

const messages = [
  {
    id: "1",
    title: "Sea wall",
    description: "Proof requested",
    time: "11:42",
    date: "2026-05-12",
    category: "Review",
    read: false,
  },
  {
    id: "2",
    title: "Breakwater",
    description: "Sent to press",
    time: "10:24",
    date: "2026-05-11",
    category: "Production",
    read: true,
  },
]

const files = [
  {
    id: "artwork",
    name: "Plates",
    children: [
      {
        id: "originals",
        name: "Originals",
        children: [
          { id: "original", name: "North pier.tif", metadata: "22 MB" },
        ],
      },
      { id: "contact", name: "Contact sheet.pdf", metadata: "3 MB" },
    ],
  },
  {
    id: "exports",
    name: "Exports",
    children: [{ id: "cover", name: "Cover.pdf", metadata: "2 MB" }],
  },
  { id: "index", name: "Catalogue.csv", metadata: "8 KB" },
]

function Reading({
  title,
  value,
  note,
  level,
}: {
  title: string
  value: string
  note: string
  level: number
}) {
  return (
    <div className="am-ws-card">
      <small>{title}</small>
      <Screen level={level} />
      <strong>{value}</strong>
      <small>{note}</small>
    </div>
  )
}

function Dashboard({ items = jobs }: { items?: typeof jobs }) {
  return (
    <DashboardGrid minWidth="5em">
      {stages.map((stage) => {
        const count = items.filter((item) => item.column === stage.id).length
        return (
          <Reading
            key={stage.id}
            title={stage.label}
            value={count.toString().padStart(2, "0")}
            note={
              stage.id === "print"
                ? "In production"
                : stage.id === "proof"
                  ? "Awaiting review"
                  : "In progress"
            }
            level={items.length ? (count / items.length) * 100 : 0}
          />
        )
      })}
    </DashboardGrid>
  )
}

function WorkspaceDemo() {
  const [entries, updateEntries] = useState<ExplorerEntry[]>(files)
  const [current, go] = useState("overview")
  const [items, update] = useState(jobs)
  const [notices, setNotices] = useState<WorkspaceNotice[]>(messages)
  const [file, open] = useState<ExplorerEntry>()
  const unread = notices.filter((n) => !n.read).length
  const navigation = {
    items: sections.map((item) =>
      item.id === "inbox" ? { ...item, count: unread } : item
    ),
    current,
    onNavigate: go,
  }
  const queue = (
    <KanbanBoard
      columns={stages}
      items={items}
      onMove={(id, column) =>
        update((old) =>
          old.map((item) => (item.id === id ? { ...item, column } : item))
        )
      }
    />
  )
  return (
    <ApplicationShell
      navigation={navigation}
      header={
        <>
          <strong className="am-ws-mast">Tidewatch</strong>
          <CommandCenter
            label="Jump to"
            actions={sections.map((item) => ({
              group: "Sections",
              name: item.label,
              run: () => go(item.id),
            }))}
          />
        </>
      }
      footer={
        <StatusBar status={file?.name ?? "Local workspace"}>
          <small>{unread} unread</small>
        </StatusBar>
      }
    >
      {current === "overview" && (
        <div className="am-stack">
          <div className="am-row">
            <strong>Edition 06</strong>
            <small>Production</small>
          </div>
          <Dashboard items={items} />
          {queue}
        </div>
      )}
      {current === "board" && queue}
      {current === "files" && (
        <FileExplorer
          items={entries}
          onChange={updateEntries}
          selected={file?.id}
          onOpen={open}
        />
      )}
      {current === "inbox" && (
        <NotificationCenter items={notices} onChange={setNotices} />
      )}
    </ApplicationShell>
  )
}

export default function Example() {
  return (
    <div className="am">
      <WorkspaceDemo />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Application Shell” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Production

## States

Initial attributes by example, including nested controls

- **Production** · haspopup=dialog, expanded=false, pressed=false, current=page, selected

Related selectors include `[data-layout="compact"]`, `[data-dark="true"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `[data-over="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-active="false"]`, `[data-active="true"]`, `[aria-expanded="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`, `[data-collapsed="true"]`, `[data-collapsed="false"]`, `[aria-pressed]`, `[data-tone="warning"]`, `[data-tone="info"]`, `[data-tone="error"]`, `[data-read]`, `[data-read="true"]`, `[aria-current="location"]`, `[data-read="false"]`, `[aria-current="true"]`.

## Props

**Screen** · [graphics.tsx](../../apps/v4/components/artifact/graphics.tsx)

~~~tsx
{
  level = 64,
  active = true,
}: {
  level?: number
  active?: boolean
}
~~~

**ApplicationShell** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
{
  navigation,
  header,
  children,
  footer,
}: {
  navigation?: NavigationProps
  header?: ReactNode
  children: ReactNode
  footer?: ReactNode
}
~~~

**CommandCenter** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
{
  actions,
  label = "Find action",
  recentLimit = 3,
}: {
  actions: readonly WorkspaceCommand[]
  label?: string
  recentLimit?: number
}
~~~

**DashboardGrid** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
{
  children,
  minWidth = "calc(5 * var(--control-medium))",
}: {
  children: ReactNode
  minWidth?: string
}
~~~

**FileExplorer** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
{
  items,
  label = "Files",
  onOpen,
  selected,
  onChange,
}: {
  items: readonly ExplorerEntry[]
  label?: string
  onOpen: (file: ExplorerEntry) => void
  selected?: string
  onChange?: (items: ExplorerEntry[]) => void
}
~~~

**KanbanBoard** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
{
  columns,
  items,
  onMove,
  label = "Board",
}: {
  columns: readonly { id: string; label: string }[]
  items: readonly KanbanItem[]
  onMove: (itemId: string, columnId: string) => void
  label?: string
}
~~~

**NotificationCenter** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
{
  items,
  onChange,
  label = "Inbox",
}: {
  items: readonly WorkspaceNotice[]
  onChange: (items: WorkspaceNotice[]) => void
  label?: string
}
~~~

**StatusBar** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
{
  status,
  tone = "success",
  children,
}: {
  status: string
  tone?: "success" | "warning" | "error" | "info"
  children?: ReactNode
}
~~~

## Usage

### When to use

Share one active section between sidebar and mobile navigation so resizing preserves the current view.

### When not to use

Avoid storing separate copies of section totals in each layout because moving an item can leave one count stale.

### Rules

Navigation · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(pointer: fine)`, `am-rail (max-width: 7rem)`, `am-workspace (max-width:34rem)`, `am-dashboard (max-width:27rem)`, `am-lane (max-width:12rem)`, `(max-width: 700px)`, `(pointer: coarse)`, `am-lane (min-width:12rem) and (max-width:16rem)`, `am-tools (max-width:36em)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Give each navigation landmark a distinct name. Mark the current destination and keep focus visible when layouts collapse.

## Tokens

--accent, --arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --control-small, --coral, --disabled, --ease, --ease-enter, --ease-exit, --ease-fade, --ease-move, --error, --fast, --feedback, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --fog, --font-sans, --gap-fields, --gap-label, --gap-related, --gray, --hairline, --hidden, --hover, --info, --ink, --ink-motion, --ink-time, --inset-nested, --layer-local, --leading-body, --leading-tight, --menu, --menu-shadow, --motion, --motion-strength, --nav-height, --number-font, --numeric, --on-accent, --on-primary, --pad-y, --paper, --pattern, --press, --pressed, --primary, --quiet, --red, --rest, --rose, --rule, --secondary, --selected, --sheet-radius, --shift, --space-1, --space-10, --space-12, --space-2, --space-3, --stagger, --stock, --success, --text-caption, --text-heading, --text-lead, --text-small, --tracking-body, --tracking-tight, --tree-indent, --unit, --warning, --weight-medium

Motion · Related transition and animation variables include --arrival, --control-pad, --ease, --ease-enter, --ease-exit, --ease-fade, --ease-move, --fast, --feedback, --float-time, --ink-motion, --ink-time, --menu, --motion, --press, --space-1, --stagger. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Artifact Pass

## Description

Combine a holder portrait with access scope and expiry.

## Examples

[Live example](http://localhost:4000/artifact#artifact-pass)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { ArtifactPass, HalftonePortrait } from "./artifact/impressions"

const portrait = { src: "/avatars/shadcn.jpg", alt: "Contributor portrait" }

export default function Example() {
  return (
    <div className="am">
      <ArtifactPass
        holder="S. Ito"
        access="Print room"
        validUntil="Jun 2027"
        portrait={<HalftonePortrait {...portrait} />}
      />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Artifact Pass” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Staff

## States


Related selectors include `[data-component]`, `[data-device]`.

## Props

**ArtifactPass** · [impressions.tsx](../../apps/v4/components/artifact/impressions.tsx)

~~~tsx
{
  holder,
  access,
  validUntil,
  portrait,
}: {
  holder: string
  access: string
  validUntil: string
  portrait?: ReactNode
}
~~~

**HalftonePortrait** · [impressions.tsx](../../apps/v4/components/artifact/impressions.tsx)

~~~tsx
props: ImageProps
~~~

## Usage

### When to use

Show the holder, allowed area and expiry together so someone inspecting the pass can check its scope.

### When not to use

Avoid granting access based on the displayed pass alone because the artwork cannot verify authorization.

### Rules

Print · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Check wrapping at 320px and the containing panel width. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Keep record identifiers in text. Describe meaningful graphics and hide duplicate marks from assistive technology.

## Tokens

--arrival, --card-pad, --control-height, --fog, --form-width, --gap-fields, --gap-label, --gray, --hairline, --ink, --leading-body, --leading-tight, --line, --mono, --pad-y, --paper, --pattern, --shadow, --sheet-radius, --space-2, --text-caption, --text-large, --text-micro, --text-small, --text-title, --unit

Motion · Related transition and animation variables include --arrival. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · catalogue.css, print.css, studio.css, surface-motion.css

# Artifact Ticket

## Description

Display admission time, seat and booking reference.

## Examples

[Live example](http://localhost:4000/artifact#artifact-ticket)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { ArtifactTicket } from "./artifact/impressions"

export default function Example() {
  return (
    <div className="am">
      <ArtifactTicket
        event="Night studies"
        date="18 Jun · 19:30"
        seat="A / 03"
        code="PX-01028"
      />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Artifact Ticket” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Admission

## States


Related selectors include `[data-component]`, `[data-device]`.

## Props

**ArtifactTicket** · [impressions.tsx](../../apps/v4/components/artifact/impressions.tsx)

~~~tsx
{
  event,
  seat,
  date,
  code,
  children,
}: {
  event: string
  seat: string
  date: string
  code: string
  children?: ReactNode
}
~~~

## Usage

### When to use

Keep event time, seat and booking reference together so a visitor can find the correct admission record.

### When not to use

Avoid converting a reference to a number because that can strip leading zeros from the booking code.

### Rules

Print · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Check wrapping at 320px and the containing panel width. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Keep record identifiers in text. Describe meaningful graphics and hide duplicate marks from assistive technology.

## Tokens

--arrival, --card-pad, --cycle, --ease, --fog, --form-width, --gap-fields, --gap-label, --hairline, --leading-tight, --line, --mark-medium, --paper, --pattern, --rule, --shadow, --sheet-radius, --space-2, --text-large, --text-small, --text-title, --unit

Motion · Related transition and animation variables include --arrival, --cycle, --ease. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · catalogue.css, insights.css, print.css, studio.css, surface-motion.css

# Aspect Ratio

## Description

Change the print format to crop the plate inside the registration marks. The caption reports its output dimensions.

## Examples

[Live example](http://localhost:4000/artifact#aspect-ratio)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Segments } from "./artifact/controls"

import { Print } from "./artifact/graphics"

import { AspectRatio } from "./artifact/plates"

function Frame({ portrait = false }: { portrait?: boolean }) {
  const [format, set] = useState(portrait ? "4:5" : "16:9")
  const [a, b] = format.split(":").map(Number)
  return (
    <div className="am-stack">
      <AspectRatio
        ratio={a / b}
        caption={
          <>
            <small>Crop / {format}</small>
            <small>
              {a * 120} × {b * 120}
            </small>
          </>
        }
      >
        <Print scene={portrait ? 2 : 0} />
      </AspectRatio>
      <Segments
        label="Print format"
        items={["16:9", "3:2", "1:1", "4:5"]}
        value={format}
        onValueChange={set}
      />
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Frame />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Aspect Ratio” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Landscape · Portrait

## States

Initial attributes by example, including nested controls

- **Landscape** · checked=true, checked=false
- **Portrait** · checked=false, checked=true

Related selectors include `[data-dark="true"]`, `[data-state="on"]`, `[data-radix-aspect-ratio-wrapper]`, `:focus-visible`, `[data-state="off"]`, `[data-scene="0"]`, `:hover`.

## Props

**Segments** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  size,
  label,
  items,
  value,
  defaultValue,
  onValueChange,
  disabled,
  disabledItems,
}: Choice
~~~

**Print** · [graphics.tsx](../../apps/v4/components/artifact/graphics.tsx)

~~~tsx
{ scene = 0 }: { scene?: number }
~~~

**AspectRatio** · [plates.tsx](../../apps/v4/components/artifact/plates.tsx)

~~~tsx
{
  ratio = 16 / 9,
  caption,
  children,
}: {
  ratio?: number
  caption?: ReactNode
  children: ReactNode
}
~~~

## Usage

### When to use

Calculate ratio as width divided by height and update the caption from the same dimensions.

### When not to use

Avoid stretching the image to fit a different format because this distorts the print preview.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)`, `in-app (max-width:23rem)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.

## Tokens

--control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease, --ease-enter, --ease-exit, --ease-fade, --fast, --float-time, --fog, --gap-label, --hairline, --hover, --ink, --layer-local, --leading-body, --lilac, --menu, --motion, --motion-strength, --pad-y, --panel-time, --paper, --pattern, --press, --pressed, --sheet-radius, --slow, --space-1, --space-2, --stock, --tracking-body

Motion · Related transition and animation variables include --ease, --ease-enter, --ease-exit, --ease-fade, --fast, --float-time, --menu, --motion, --panel-time, --press, --slow. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · base.css, catalogue.css, control-motion.css, editions.css, forms.css, insights.css, print.css, surface-motion.css

# Attachment

## Description

Archive labels pair file extensions with binary sizes. Remove a file or restore the set.

## Examples

[Live example](http://localhost:4000/artifact#attachment)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Button } from "./artifact/controls"

import { Attachment } from "./artifact/records"

function Files({ single = false }: { single?: boolean }) {
  const initial = single
    ? ["contact-sheet.tif"]
    : ["alpine-proof.pdf", "ink-profile.icc"]
  const [names, set] = useState(initial)
  return (
    <div className="am-stack">
      <header className="am-row">
        <h3>Proof files</h3>
        <small>
          {names.length} / {initial.length}
        </small>
      </header>
      {names.map((name) => (
        <Attachment
          key={name}
          name={name}
          size={name.endsWith("icc") ? 45056 : 245760}
          remove={() => set((current) => current.filter((x) => x !== name))}
        />
      ))}
      {names.length < initial.length && (
        <Button kind="text" onClick={() => set(initial)}>
          Restore files
        </Button>
      )}
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Files />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Attachment” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

File set · Single

## States


Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**Attachment** · [records.tsx](../../apps/v4/components/artifact/records.tsx)

~~~tsx
{
  name,
  size,
  remove,
}: {
  name: string
  size: number
  remove?: () => void
}
~~~

## Usage

### When to use

Pass the original filename and byte count so the displayed extension and binary size are accurate.

### When not to use

Avoid passing a preconverted kilobyte count because the formatter will scale it again.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --ease-enter, --ease-exit, --ease-fade, --enter-scale, --fast, --feedback, --field-fill, --gap-label, --gap-related, --gray, --hairline, --hidden, --hover, --ink, --ink-motion, --layer-local, --leading-body, --menu, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --shift, --space-1, --space-2, --space-3, --text-small, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --ink-motion, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, workspace.css

# Availability Slots

## Description

Pick a start time. Occupied intervals and sessions that extend beyond closing are disabled.

## Examples

[Live example](http://localhost:4000/artifact#availability-slots)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { AvailabilitySlots, type StudioBooking } from "./artifact/schedule"

const referenceDay = "2026-12-15"

const reservations: StudioBooking[] = [
  {
    id: "01",
    title: "Carbon press check",
    date: referenceDay,
    start: 540,
    duration: 90,
  },
  {
    id: "02",
    title: "Proofs / Ridge line",
    date: referenceDay,
    start: 690,
    duration: 60,
  },
  {
    id: "03",
    title: "Atlas binding",
    date: referenceDay,
    start: 870,
    duration: 120,
  },
  {
    id: "04",
    title: "Foil calibration",
    date: "2026-12-14",
    start: 570,
    duration: 30,
  },
  {
    id: "05",
    title: "Iris cover test",
    date: "2026-12-17",
    start: 540,
    duration: 60,
  },
  {
    id: "06",
    title: "Second edition",
    date: "2026-12-21",
    start: 960,
    duration: 60,
  },
  {
    id: "07",
    title: "Poster proofs",
    date: "2026-12-23",
    start: 870,
    duration: 60,
  },
  {
    id: "08",
    title: "Bindery trial",
    date: "2026-12-03",
    start: 570,
    duration: 120,
  },
  {
    id: "09",
    title: "Preflight",
    date: "2026-12-07",
    start: 630,
    duration: 90,
  },
  {
    id: "10",
    title: "Stock check",
    date: "2026-12-28",
    start: 690,
    duration: 60,
  },
]

function SlotsExample() {
  const [value, choose] = useState(780)
  return (
    <div className="am-stack">
      <small>One hour / 15 Dec</small>
      <AvailabilitySlots
        date={referenceDay}
        bookings={reservations}
        value={value}
        duration={60}
        onChange={choose}
      />
      <output>
        Selected · {String(Math.floor(value / 60)).padStart(2, "0")}:
        {value % 60 ? "30" : "00"}
      </output>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <SlotsExample />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Availability Slots” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

One-hour sessions

## States

Initial attributes by example, including nested controls

- **One-hour sessions** · pressed=false, disabled, pressed=true

Related selectors include `:disabled`.

## Props

**AvailabilitySlots** · [schedule.tsx](../../apps/v4/components/artifact/schedule.tsx)

~~~tsx
{
  date,
  bookings,
  value,
  duration,
  onChange,
  label = "Start time",
}: {
  date: string
  bookings: readonly StudioBooking[]
  value: number | null
  duration: number
  onChange: (minutes: number) => void
  label?: string
}
~~~

## Usage

### When to use

Recompute availability whenever date or duration changes so the full session fits the schedule.

### When not to use

Avoid checking only the start time because a booking can overlap an occupied interval later in the session.

### Rules

Motion lab · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Check keyboard operation, the reduced-motion setting and clear text equivalents for graphics. Keep every drag action available without a pointer.

## Tokens

--control-height, --control-radius, --ease, --gap-label, --hairline, --ink, --ink-motion, --leading-tight, --line, --mono, --on-primary, --paper, --press, --pressed, --primary, --secondary, --text-caption, --text-small

Motion · Related transition and animation variables include --ease, --ink-motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · schedule.css

# Avatar

## Description

A photograph or a seeded engraving identifies each contributor. Small, medium and large formats share the same crop.

## Examples

[Live example](http://localhost:4000/artifact#avatar)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { Avatar } from "./artifact/layers"

const people = ["Mira Chen", "Ali Soto", "Teo Reed", "Noa Ellis"]

export default function Example() {
  return (
    <div className="am">
      <div className="am-stack">
        <small>Contributors / 04</small>
        <div className="am-avatars">
          {people.map((name, i) => (
            <Avatar name={name} key={name} seed={i} />
          ))}
        </div>
      </div>
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Avatar” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Contributors · Sizes · Photo

## States


Related selectors include `[data-ink="1"]`, `[data-ink="2"]`, `[data-ink="3"]`, `[data-size="small"]`, `[data-size="medium"]`, `[data-size="large"]`, `[data-size]`, `[data-plate="21"]`.

## Props

**Avatar** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{
  name,
  seed,
  photo,
  size,
}: {
  name: string
  seed: number
  photo?: string
  size?: "small" | "medium" | "large"
}
~~~

## Usage

### When to use

Use the contributor's name and a stable seed so their fallback portrait survives filtering.

### When not to use

Avoid choosing a random seed on each render because the same person would appear to change identity.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(max-width: 700px)`, `(max-width:320px)`, `(max-width: 900px)`, `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.

## Tokens

--arrival, --control-gap, --control-height, --control-large, --control-radius, --control-small, --ease-enter, --ease-fade, --float-time, --fog, --gap-fields, --gap-group, --gap-label, --gap-related, --grow-delay, --hidden, --indicator-motion, --ink, --lilac, --menu, --olive, --paper, --presence-buffer, --rule, --shift, --space-1, --space-3, --space-4, --space-5, --space-6, --stagger, --stock, --unit

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-fade, --float-time, --grow-delay, --indicator-motion, --menu, --presence-buffer, --stagger. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · base.css, documents.css, layers.css, motion.css, press.css, print.css, responsive.css, showcase.css, surface-motion.css

# Badge

## Description

Distinguish category, version, identifier, status and count. Publish the plate or remove and restore the approval count.

## Examples

[Live example](http://localhost:4000/artifact#badge)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Button } from "./artifact/controls"

import { Badge } from "./artifact/plates"

function Badges() {
  const [published, set] = useState(false)
  return (
    <div className="am-stack">
      <div className="am-row">
        <Badge type="id">PX–09</Badge>
        <Badge type="version">v1.2</Badge>
      </div>
      <h3>Plate register</h3>
      <div className="am-row">
        <Badge type="category">Lithograph</Badge>
        <span aria-live="polite">
          {published ? (
            <Badge type="status">Published</Badge>
          ) : (
            <Badge type="version">Draft</Badge>
          )}
        </span>
      </div>
      <Button kind="quiet" onClick={() => set(!published)}>
        {published ? "Unpublish" : "Publish"}
      </Button>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Badges />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Badge” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Register · Count

## States

Initial attributes by example, including nested controls

- **Register** · live=polite
- **Count** · live=polite

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-removable="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**Badge** · [plates.tsx](../../apps/v4/components/artifact/plates.tsx)

~~~tsx
{
  type,
  remove,
  removeLabel,
  children,
}: {
  type: "category" | "version" | "status" | "count" | "id"
  remove?: () => void
  removeLabel?: string
  children: ReactNode
}
~~~

## Usage

### When to use

Choose the type that describes the value so a version number reads differently from an approval count.

### When not to use

Avoid using a static badge as a remove action because it has no button affordance.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width:320px)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.

## Tokens

--acid, --arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease-enter, --ease-exit, --ease-fade, --enter-scale, --fast, --feedback, --field-fill, --gap-label, --gap-related, --green, --hairline, --hidden, --hover, --ink, --ink-motion, --layer-local, --leading-body, --mark-large, --menu, --mono, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --print-ink, --red, --rose, --rule, --secondary, --selected, --shift, --space-1, --space-2, --text-micro, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --ink-motion, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, responsive.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Booking Form

## Description

Reserve a studio session with a title, date, duration and start time. The dial and slot grid stay synchronized and prevent overlapping reservations.

## Examples

[Live example](http://localhost:4000/artifact#booking-form)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Button } from "./artifact/controls"

import {
  BookingForm,
  DailyAgenda,
  type StudioBooking,
} from "./artifact/schedule"

const referenceDay = "2026-12-15"

const reservations: StudioBooking[] = [
  {
    id: "01",
    title: "Carbon press check",
    date: referenceDay,
    start: 540,
    duration: 90,
  },
  {
    id: "02",
    title: "Proofs / Ridge line",
    date: referenceDay,
    start: 690,
    duration: 60,
  },
  {
    id: "03",
    title: "Atlas binding",
    date: referenceDay,
    start: 870,
    duration: 120,
  },
  {
    id: "04",
    title: "Foil calibration",
    date: "2026-12-14",
    start: 570,
    duration: 30,
  },
  {
    id: "05",
    title: "Iris cover test",
    date: "2026-12-17",
    start: 540,
    duration: 60,
  },
  {
    id: "06",
    title: "Second edition",
    date: "2026-12-21",
    start: 960,
    duration: 60,
  },
  {
    id: "07",
    title: "Poster proofs",
    date: "2026-12-23",
    start: 870,
    duration: 60,
  },
  {
    id: "08",
    title: "Bindery trial",
    date: "2026-12-03",
    start: 570,
    duration: 120,
  },
  {
    id: "09",
    title: "Preflight",
    date: "2026-12-07",
    start: 630,
    duration: 90,
  },
  {
    id: "10",
    title: "Stock check",
    date: "2026-12-28",
    start: 690,
    duration: 60,
  },
]

function BookExample() {
  const [item, set] = useState<StudioBooking>()
  return item ? (
    <div className="am-stack">
      <small role="status">Booking added / {item.date}</small>
      <DailyAgenda date={item.date} bookings={[item]} />
      <Button kind="quiet" onClick={() => set(undefined)}>
        Undo booking
      </Button>
    </div>
  ) : (
    <BookingForm
      date={referenceDay}
      bookings={reservations}
      onSave={(data) => set({ ...data, id: "new" })}
    />
  )
}

export default function Example() {
  return (
    <div className="am">
      <BookExample />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Booking Form” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Reserve the press

## States

Initial attributes by example, including nested controls

- **Reserve the press** · required, selected, pressed=true, disabled, pressed=false

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-type="password"]`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[aria-expanded="true"]`, `[data-layout="vertical"]`, `[data-error="true"]`, `[data-open="false"]`, `:disabled`, `[data-busy="true"]`, `[data-busy="false"]`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**BookingForm** · [schedule.tsx](../../apps/v4/components/artifact/schedule.tsx)

~~~tsx
{
  date,
  bookings,
  booking,
  onSave,
  onCancel,
  onDelete,
}: {
  date: string
  bookings: readonly StudioBooking[]
  booking?: StudioBooking
  onSave: (data: Draft) => void
  onCancel?: () => void
  onDelete?: (id: string) => void
}
~~~

**DailyAgenda** · [schedule.tsx](../../apps/v4/components/artifact/schedule.tsx)

~~~tsx
{
  date,
  bookings,
  onEdit,
  onAdd,
}: {
  date: string
  bookings: readonly StudioBooking[]
  onEdit?: (booking: StudioBooking) => void
  onAdd?: () => void
}
~~~

## Usage

### When to use

Keep the selected date, duration and start time synchronized before offering a reservation.

### When not to use

Avoid accepting a previously valid start after extending the session without checking conflicts again.

### Rules

Blocks · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(pointer: fine)`, `(max-width:320px)`, `(pointer: coarse)`, `sc-book (min-width: 500px)`, `sc-screen (max-width: 380px)`, `am-lane (min-width:12rem) and (max-width:16rem)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Use distinct labels when repeating this block. Keep validation and completion feedback next to the control that triggered it.

## Tokens

--arrival, --card-pad, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --disabled, --ease, --ease-enter, --ease-exit, --ease-fade, --error, --fast, --feedback, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --fog, --font-sans, --gap-fields, --gap-label, --gap-related, --gray, --hairline, --hidden, --hover, --ink, --ink-motion, --layer-local, --leading-body, --leading-tight, --line, --menu, --menu-shadow, --mono, --motion, --motion-strength, --number-font, --numeric, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rest, --rose, --rule, --secondary, --selected, --sheet-radius, --shift, --space-1, --space-2, --space-3, --space-4, --space-6, --text-caption, --text-display, --text-regular, --text-small, --touch-input-size, --tracking-body, --tracking-mono, --tracking-tight, --unit, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --float-time, --ink-motion, --menu, --motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, press.css, print.css, responsive.css, schedule.css, showcase.css, studio.css, workspace.css

# Breadcrumb

## Description

Follow a numbered path to the component index or the data display section. The last entry marks the current page.

## Examples

[Live example](http://localhost:4000/artifact#breadcrumb)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { Breadcrumb } from "./artifact/plates"

const path = [
  { label: "Library", href: "#components" },
  { label: "Data display", href: "#category/data-display" },
  { label: "Card", href: "#card" },
]

export default function Example() {
  return (
    <div className="am">
      <Breadcrumb items={path} />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Breadcrumb” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Stepped · Inline

## States

Initial attributes by example, including nested controls

- **Stepped** · current=page
- **Inline** · current=page

Related selectors include `[aria-current]`, `:hover`.

## Props

**Breadcrumb** · [plates.tsx](../../apps/v4/components/artifact/plates.tsx)

~~~tsx
{
  items,
  variant = "index",
  label = "Breadcrumb",
}: {
  items: { label: string; href: string }[]
  variant?: "index" | "inline"
  label?: string
}
~~~

## Usage

### When to use

List parent destinations in order and put the current page last so the path reflects hierarchy.

### When not to use

Avoid building the trail from browser history because unrelated prior visits are rarely parent pages.

### Rules

Navigation · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Give each navigation landmark a distinct name. Mark the current destination and keep focus visible when layouts collapse.

## Tokens

--control-height, --ease-enter, --ease-fade, --fast, --focus, --gap-related, --gray, --hairline, --ink, --line, --menu, --mono, --orange, --rule, --space-1, --space-2, --text-micro, --text-small, --weight-bold

Motion · Related transition and animation variables include --ease-enter, --ease-fade, --fast, --menu. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · catalogue.css, documents.css

# Brush Chart

## Description

Drag over the daily bars to select a date window. Tab to either handle and use the arrow keys or Home and End for precise adjustments.

## Examples

[Live example](http://localhost:4000/artifact#brush-chart)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import {
  BrushChart,
  type ChartInterval,
  type EditionDay,
} from "./artifact/insights"

const ledger = [
  [96, 31, 44, 4, 12, 7],
  [112, 39, 0, 0, 21, 16],
  [87, 27, 61, 4, 40, 30],
  [113, 33, 40, 6, 15, 11],
  [94, 22, 92, 7, 36, 21],
  [58, 17, 0, 0, 81, 37],
  [75, 23, 14, 1, 82, 54],
  [72, 27, 64, 5, 10, 7],
  [105, 51, 41, 2, 19, 11],
  [131, 64, 0, 0, 25, 10],
  [135, 47, 100, 11, 42, 30],
  [179, 64, 64, 4, 60, 27],
  [109, 35, 0, 0, 68, 39],
  [80, 28, 34, 2, 60, 38],
  [85, 33, 155, 9, 30, 26],
  [64, 20, 140, 8, 17, 12],
  [106, 29, 134, 9, 39, 31],
  [130, 42, 98, 3, 31, 22],
  [100, 30, 196, 12, 51, 31],
  [79, 26, 75, 3, 101, 67],
  [61, 18, 30, 2, 77, 50],
  [112, 46, 96, 5, 9, 4],
  [157, 69, 46, 4, 58, 31],
  [142, 46, 40, 2, 19, 14],
  [164, 56, 98, 8, 41, 23],
  [229, 89, 72, 5, 48, 36],
  [202, 67, 12, 2, 167, 80],
  [137, 60, 24, 1, 119, 60],
]

const days: EditionDay[] = ledger.map(([a, b, c, d, e, f], index) => ({
  date: String(index + 1).padStart(2, "0") + " Nov",
  channels: {
    Online: { copies: a, orders: b },
    Retail: { copies: c, orders: d },
    Studio: { copies: e, orders: f },
  },
}))

const points = days.map((day) => ({
  label: day.date,
  value: Object.values(day.channels).reduce((n, c) => n + c.copies, 0),
}))

function BrushDemo() {
  const [interval, set] = useState<ChartInterval>([7, 20])
  return (
    <BrushChart
      label="Daily copies"
      points={points}
      interval={interval}
      onChange={set}
    />
  )
}

export default function Example() {
  return (
    <div className="am">
      <BrushDemo />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Brush Chart” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Print volume

## States


Related selectors include `[data-on="true"]`, `[data-endpoint]`, `:hover`.

## Props

**BrushChart** · [insights.tsx](../../apps/v4/components/artifact/insights.tsx)

~~~tsx
{ points, label, interval, onChange }: BrushProps
~~~

## Usage

### When to use

Keep the selected interval and the detail view on the same ordered series so both handles refer to the displayed dates.

### When not to use

Avoid reusing old point positions after filtering the series because they may select a different period.

### Rules

Motion lab · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `in-app (max-width:23rem)`, `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Check keyboard operation, the reduced-motion setting and clear text equivalents for graphics. Keep every drag action available without a pointer.

## Tokens

--arrival, --control-height, --control-radius, --coral, --disabled, --ease, --ease-enter, --fast, --gap-related, --gray, --hairline, --ink, --line, --menu, --motion, --numeric, --paper, --primary, --rule, --shift, --space-2, --space-3, --space-4, --space-6, --text-small, --weight-bold

Motion · Related transition and animation variables include --arrival, --ease, --ease-enter, --fast, --menu, --motion. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · insights.css

# Bubble

## Description

Aligned paper fragments separate prompts from replies. Approving the proof changes the reply and its ink.

## Examples

[Live example](http://localhost:4000/artifact#bubble)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Button } from "./artifact/controls"

import { Bubble } from "./artifact/documents"

function Exchange({ proof = false }: { proof?: boolean }) {
  const [accepted, set] = useState(false)
  return (
    <div className="am-stack">
      <Bubble variant={proof ? "outline" : "default"}>
        Can we send this plate to press?
      </Bubble>
      <Bubble
        align="end"
        variant={accepted ? "tinted" : proof ? "destructive" : "secondary"}
      >
        {accepted
          ? "Approved for print."
          : proof
            ? "Hold for corrections."
            : "Awaiting a final proof."}
      </Bubble>
      <Button kind="text" onClick={() => set(!accepted)}>
        {accepted ? "Reopen" : "Approve proof"}
      </Button>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Exchange />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Bubble” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Exchange · Correction · Quiet

## States


Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-align="end"]`, `[data-variant="secondary"]`, `[data-variant="muted"]`, `[data-variant="tinted"]`, `[data-variant="outline"]`, `[data-variant="destructive"]`, `[data-variant="ghost"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**Bubble** · [documents.tsx](../../apps/v4/components/artifact/documents.tsx)

~~~tsx
{
  align = "start",
  variant = "default",
  className = "",
  ...props
}: ComponentProps<"div"> & {
  align?: "start" | "end"
  variant?:
    | "default"
    | "secondary"
    | "muted"
    | "outline"
    | "tinted"
    | "ghost"
    | "destructive"
}
~~~

## Usage

### When to use

Keep alignment consistent for each speaker and put approval or rejection in the reply text.

### When not to use

Avoid changing the speaker's side when a status changes because alignment communicates authorship.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.

## Tokens

--bubble-rule, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease-enter, --ease-fade, --fast, --feedback, --float-time, --gray, --green, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --line, --menu, --mint, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --sheet-radius, --space-1, --space-2, --space-3, --space-4, --space-5, --stock, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --ease-enter, --ease-fade, --fast, --feedback, --float-time, --ink-motion, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, workspace.css

# Button Group

## Description

A divided tool bank with independent actions. Increment the counter, reduce it, or undo the last change.

## Examples

[Live example](http://localhost:4000/artifact#button-group)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Minus } from "lucide-react"

import { Button } from "./artifact/controls"

import { ButtonGroup } from "./artifact/forms"

function RunGroup({ vertical = false }: { vertical?: boolean }) {
  const [history, update] = useState([1])
  const n = history[history.length - 1]
  return (
    <div className="am-stack">
      <div className="am-row">
        <small>Copies</small>
        <output>{String(n).padStart(2, "0")}</output>
      </div>
      <ButtonGroup
        label="Copy count"
        orientation={vertical ? "vertical" : "horizontal"}
      >
        <Button
          kind="icon"
          aria-label="One fewer"
          disabled={n === 0}
          onClick={() => update([...history, n - 1])}
        >
          <Minus />
        </Button>
        <Button kind="quiet" onClick={() => update([...history, n + 1])}>
          Add
        </Button>
        <Button
          kind="text"
          disabled={history.length === 1}
          onClick={() => update(history.slice(0, -1))}
        >
          Undo
        </Button>
      </ButtonGroup>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <RunGroup />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Button Group” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Horizontal · Vertical

## States

Initial attributes by example, including nested controls

- **Horizontal** · disabled
- **Vertical** · disabled

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**ButtonGroup** · [forms.tsx](../../apps/v4/components/artifact/forms.tsx)

~~~tsx
{
  size,
  label,
  orientation = "horizontal",
  className = "",
  ...props
}: ComponentProps<"div"> & {
  label: string
  size?: ControlSize
  orientation?: "horizontal" | "vertical"
}
~~~

## Usage

### When to use

Label the operation shared by the group and give each icon its own action name.

### When not to use

Avoid treating independent increment and undo commands as exclusive options because neither represents a selected mode.

### Rules

Actions · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `filters (max-width: 65rem)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Use a verb for the accessible name. Check Enter and Space activation, visible focus and the disabled state.

## Tokens

--compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease-enter, --ease-fade, --fast, --feedback, --field-fill, --gap-fields, --gap-label, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --menu, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --space-1, --space-2, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, responsive.css, showcase.css, studio.css, workspace.css

# Carousel

## Description

Drag a plate or focus the controls and use the arrow keys. In a finite sequence the end controls disable.

## Examples

[Live example](http://localhost:4000/artifact#carousel)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { Carousel } from "./artifact/layers"

const catalogue = ["North face", "Interference", "Orbit"]

export default function Example() {
  return (
    <div className="am">
      <Carousel titles={catalogue} />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Carousel” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Loop · Finite

## States

Initial attributes by example, including nested controls

- **Loop** · live=polite
- **Finite** · live=polite, disabled

Related selectors include `[data-layout="compact"]`, `[data-dark="true"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-scene="0"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `[aria-hidden="true"]`, `:disabled`, `[data-plate="21"]`.

## Props

**Carousel** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{
  titles,
  loop = true,
  label = "Plate viewer",
}: {
  titles: string[]
  loop?: boolean
  label?: string
}
~~~

## Usage

### When to use

Give each plate a distinct title and preserve the end controls for keyboard navigation.

### When not to use

Avoid wrapping a finite sequence back to the beginning when readers expect a clear last item.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)`, `(max-width: 700px)`, `(max-width:320px)`, `(max-width: 900px)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --disabled, --ease, --ease-enter, --ease-fade, --fast, --feedback, --float-time, --fog, --gap-fields, --gap-group, --gap-label, --gap-related, --grow-delay, --hairline, --hidden, --hover, --ink, --ink-motion, --layer-local, --leading-body, --lilac, --menu, --motion, --motion-strength, --on-primary, --pad-y, --paper, --pattern, --presence-buffer, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --sheet-radius, --shift, --slow, --space-1, --space-2, --space-3, --space-4, --space-5, --space-6, --stock, --text-lead, --text-title, --tracking-body, --tracking-tight, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease, --ease-enter, --ease-fade, --fast, --feedback, --float-time, --grow-delay, --ink-motion, --menu, --motion, --presence-buffer, --press, --slow. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, motion.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Channel Breakdown

## Description

Compare exact counts in a ring or a grid. Your channel selection follows the chart as you switch layouts.

## Examples

[Live example](http://localhost:4000/artifact#channel-breakdown)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { ChannelBreakdown, type EditionDay } from "./artifact/insights"

const ledger = [
  [96, 31, 44, 4, 12, 7],
  [112, 39, 0, 0, 21, 16],
  [87, 27, 61, 4, 40, 30],
  [113, 33, 40, 6, 15, 11],
  [94, 22, 92, 7, 36, 21],
  [58, 17, 0, 0, 81, 37],
  [75, 23, 14, 1, 82, 54],
  [72, 27, 64, 5, 10, 7],
  [105, 51, 41, 2, 19, 11],
  [131, 64, 0, 0, 25, 10],
  [135, 47, 100, 11, 42, 30],
  [179, 64, 64, 4, 60, 27],
  [109, 35, 0, 0, 68, 39],
  [80, 28, 34, 2, 60, 38],
  [85, 33, 155, 9, 30, 26],
  [64, 20, 140, 8, 17, 12],
  [106, 29, 134, 9, 39, 31],
  [130, 42, 98, 3, 31, 22],
  [100, 30, 196, 12, 51, 31],
  [79, 26, 75, 3, 101, 67],
  [61, 18, 30, 2, 77, 50],
  [112, 46, 96, 5, 9, 4],
  [157, 69, 46, 4, 58, 31],
  [142, 46, 40, 2, 19, 14],
  [164, 56, 98, 8, 41, 23],
  [229, 89, 72, 5, 48, 36],
  [202, 67, 12, 2, 167, 80],
  [137, 60, 24, 1, 119, 60],
]

const days: EditionDay[] = ledger.map(([a, b, c, d, e, f], index) => ({
  date: String(index + 1).padStart(2, "0") + " Nov",
  channels: {
    Online: { copies: a, orders: b },
    Retail: { copies: c, orders: d },
    Studio: { copies: e, orders: f },
  },
}))

const rankings = Object.keys(days[0].channels).map((label) => ({
  label,
  before: days.slice(14, 21).reduce((n, d) => n + d.channels[label].copies, 0),
  after: days.slice(21).reduce((n, d) => n + d.channels[label].copies, 0),
}))

const mix = rankings.map(({ label, after }) => ({ label, value: after }))

export default function Example() {
  return (
    <div className="am">
      <ChannelBreakdown label="Copies" items={mix} />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Channel Breakdown” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Channel mix

## States

Initial attributes by example, including nested controls

- **Channel mix** · checked=true, checked=false, pressed=false

Related selectors include `[data-state="on"]`, `:focus-visible`, `[data-state="off"]`, `[data-active]`, `[data-active="true"]`, `[data-muted="true"]`, `[aria-pressed="true"]`, `[aria-hidden]`, `[data-radix-aspect-ratio-wrapper]`.

## Props

**ChannelBreakdown** · [insights.tsx](../../apps/v4/components/artifact/insights.tsx)

~~~tsx
props: SeriesProps
~~~

## Usage

### When to use

Keep the same channel identities and counts when switching chart layouts so the selection follows the data.

### When not to use

Avoid storing a selection by visible rank because a reordered channel could inherit the highlight.

### Rules

Blocks · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `in-share (min-width:24rem)`, `in-app (min-width:43rem)`, `in-app (max-width:23rem)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Use distinct labels when repeating this block. Keep validation and completion feedback next to the control that triggered it.

## Tokens

--arrival, --card-pad, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --disabled, --ease, --ease-enter, --ease-exit, --ease-fade, --fast, --float-time, --fog, --gap-fields, --gap-label, --gap-related, --gray, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --line, --menu, --motion, --number-font, --numeric, --pad-y, --paper, --press, --pressed, --secondary, --sheet-radius, --shift, --space-1, --space-2, --space-4, --text-small, --text-title, --tracking-body, --tracking-tight, --weight-bold, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease, --ease-enter, --ease-exit, --ease-fade, --fast, --float-time, --ink-motion, --menu, --motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · base.css, control-motion.css, forms.css, insights.css, interactions.css, print.css, surface-motion.css

# Checkbox

## Description

Toggle both print marks or set them independently. Partial selection changes the master check into a bar.

## Examples

[Live example](http://localhost:4000/artifact#checkbox)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Checkbox } from "./artifact/controls"

import { Field } from "./artifact/forms"

function Checks() {
  const [checks, set] = useState([true, false])
  const count = checks.filter(Boolean).length
  return (
    <Field legend="Print marks">
      <label>
        <Checkbox
          checked={count === 1 ? "indeterminate" : count === 2}
          onCheckedChange={(next) => set(checks.map(() => next === true))}
        />
        All marks
      </label>
      {["Registration", "Crop lines"].map((name, i) => (
        <label key={name}>
          <Checkbox
            checked={checks[i]}
            onCheckedChange={(v) =>
              set(checks.map((x, j) => (j === i ? v === true : x)))
            }
          />
          {name}
        </label>
      ))}
    </Field>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Checks />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Checkbox” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Mixed · Disabled

## States

Initial attributes by example, including nested controls

- **Mixed** · checked=mixed, checked=true, checked, checked=false
- **Disabled** · disabled, checked=true, checked

Related selectors include `[data-layout="compact"]`, `[data-state="unchecked"]`, `[data-state="indeterminate"]`, `:focus-visible`.

## Props

**Checkbox** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
props: ComponentProps<typeof Checkbox.Root>
~~~

**Field** · [forms.tsx](../../apps/v4/components/artifact/forms.tsx)

~~~tsx
{
  legend,
  help,
  children,
  className = "",
  ...props
}: ComponentProps<"fieldset"> & { legend: ReactNode; help?: ReactNode }
~~~

## Usage

### When to use

Derive the master state from selected children and use indeterminate for a partial selection.

### When not to use

Avoid saving indeterminate as a third answer on each child because it summarizes the group.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(pointer: coarse)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Associate each field with a visible label. Link validation feedback with aria-describedby and test keyboard-only entry.

## Tokens

--acid, --arrival, --control-height, --control-icon, --control-radius, --coral, --ease-enter, --ease-exit, --ease-fade, --enter-scale, --float-time, --focus, --font-sans, --gap-fields, --gap-group, --gray, --hairline, --hidden, --indicator, --ink, --leading-body, --mark-large, --menu, --press, --pressed, --rest, --rule, --space-1, --space-2, --space-3, --text-small, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --float-time, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, base.css, control-motion.css, forms.css, surface-motion.css

# Code Block

## Description

Line numbers stay outside copied source. Use Copy to transfer the full snippet.

## Examples

[Live example](http://localhost:4000/artifact#code-block)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { CodeBlock } from "./artifact/records"

export default function Example() {
  return (
    <div className="am">
      <CodeBlock
        language="CSS"
        code={".plate {\n  color: var(--ink);\n  padding: var(--space-2);\n}"}
      />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Code Block” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

CSS · TypeScript

## States


Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`.

## Props

**CodeBlock** · [records.tsx](../../apps/v4/components/artifact/records.tsx)

~~~tsx
{
  code,
  language,
}: {
  code: string
  language: string
}
~~~

## Usage

### When to use

Pass unmodified source and its language so Copy returns runnable text.

### When not to use

Avoid embedding display line numbers in the code string because they would enter the clipboard.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --coral, --ease-enter, --ease-fade, --enter-scale, --fast, --feedback, --focus, --gray, --hairline, --hidden, --hover, --ink, --ink-motion, --layer-local, --leading-body, --menu, --mono, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --shift, --space-1, --space-2, --space-4, --space-5, --text-micro, --text-small, --tracking-body, --unit, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, workspace.css

# Collapsible

## Description

Open the record to reveal its production notes. The sign changes orientation when expanded.

## Examples

[Live example](http://localhost:4000/artifact#collapsible)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { Collapsible } from "./artifact/layers"

const paper = {
  Materials: "Cotton rag, 240 gsm. Grain runs parallel to the binding.",
  Process: "Two impressions, first carbon black and then vermilion.",
  Edition: "Twenty-four numbered copies.",
}

export default function Example() {
  return (
    <div className="am">
      <Collapsible title="Production notes">{paper.Materials}</Collapsible>
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Collapsible” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Closed · Open · Disabled

## States

Initial attributes by example, including nested controls

- **Closed** · expanded=false
- **Open** · expanded=true
- **Disabled** · disabled, expanded=false

Related selectors include `[data-state="open"]`.

## Props

**Collapsible** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{
  title,
  children,
  defaultOpen,
  disabled,
}: {
  title: string
  children: ReactNode
  defaultOpen?: boolean
  disabled?: boolean
}
~~~

## Usage

### When to use

Name the hidden notes in the trigger so the user can decide whether to expand them.

### When not to use

Avoid hiding a required correction inside a closed section without a visible error cue.

### Rules

Navigation · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Check wrapping at 320px and the containing panel width. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Give each navigation landmark a distinct name. Mark the current destination and keep focus visible when layouts collapse.

## Tokens

--arrival, --control-font, --control-gap, --control-height, --control-radius, --ease-enter, --ease-exit, --ease-fade, --float-time, --gray, --hidden, --leading-body, --menu, --motion, --panel-time, --rest, --shift, --space-1, --space-3, --space-4, --text-body, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --float-time, --menu, --motion, --panel-time. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · control-motion.css, documents.css, layers.css, navigation-motion.css, print.css

# Color Picker

## Description

Choose a pigment using the native picker, a swatch or a six-digit hexadecimal value.

## Examples

[Live example](http://localhost:4000/artifact#color-picker)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { ColorPicker } from "./artifact/advanced-forms"

const inks = ["#16191c", "#ff7486", "#a8b7de", "#b5c5ba", "#e6ca83"]

export default function Example() {
  return (
    <div className="am">
      <ColorPicker label="Spot ink" swatches={inks} defaultValue={inks[1]} />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Color Picker” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Palette · Custom

## States

Initial attributes by example, including nested controls

- **Palette** · required, pressed=false, pressed=true
- **Custom** · required

Related selectors include `[data-type="password"]`, `:hover`, `:active`, `[data-error="true"]`, `:focus-visible`.

## Props

**ColorPicker** · [advanced-forms.tsx](../../apps/v4/components/artifact/advanced-forms.tsx)

~~~tsx
{
  label,
  size,
  name,
  disabled,
  swatches,
  ...binding
}: Control & Binding<string> & { swatches?: string[] }
~~~

## Usage

### When to use

Use six-digit hexadecimal swatches so the native picker and editable value describe the same pigment.

### When not to use

Avoid relying on an alpha channel in a six-digit field because opacity cannot round-trip through it.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)`, `(hover: hover) and (pointer: fine)`, `(max-width:320px)`, `(pointer: coarse)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Include the hexadecimal value in text and check foreground contrast on the chosen surface.

## Tokens

--arrival, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --disabled, --ease-enter, --ease-fade, --error, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --font-sans, --gap-fields, --gap-label, --gray, --hairline, --leading-body, --line, --menu, --motion, --motion-strength, --pad-y, --paper, --pressed, --red, --rule, --sheet-radius, --shift, --space-1, --space-2, --space-3, --space-6, --text-caption, --text-small, --touch-input-size, --tracking-body, --tracking-mono, --unit, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-fade, --float-time, --menu, --motion. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, press.css, print.css, responsive.css, workspace.css

# Combobox

## Description

Type an ink name, then use the arrow keys and Enter. Ochre is unavailable. Escape closes the list.

## Examples

[Live example](http://localhost:4000/artifact#combobox)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Combobox, Select } from "./artifact/controls"

const inks = [
  "Ultramarine",
  "Vermilion",
  "Graphite",
  "Ochre",
  "Viridian",
  "Violet",
]

function Choice({
  search = false,
  size = "medium",
}: {
  search?: boolean
  size?: "small" | "medium" | "large"
}) {
  const [ink, set] = useState(search ? "" : "Ultramarine")
  const Control = search ? Combobox : Select
  return (
    <div className="am-stack">
      <div className="am-row">
        <small>Ink register</small>
        <small>06 inks</small>
      </div>
      <Control
        label={search ? "Search pigments" : "Primary ink"}
        items={inks}
        defaultValue={search ? undefined : "Ultramarine"}
        onValueChange={set}
        size={size}
        disabledItems={["Ochre"]}
      />
      <output className="am-form-status">
        {ink ? "Selected / " + ink : "No ink selected"}
      </output>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Choice search />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Combobox” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Search · Small · Large · Read only · Disabled

## States

Initial attributes by example, including nested controls

- **Search** · expanded=false, haspopup=listbox, haspopup=dialog
- **Small** · expanded=false, haspopup=listbox, haspopup=dialog
- **Large** · expanded=false, haspopup=listbox, haspopup=dialog
- **Read only** · readOnly, expanded=false, haspopup=listbox, haspopup=dialog
- **Disabled** · disabled, expanded=false, haspopup=listbox, haspopup=dialog

Related selectors include `[data-highlighted]`, `[data-selected="true"]`, `[aria-expanded="true"]`, `[data-success="true"]`.

## Props

**Combobox** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  size,
  items,
  label,
  swatches,
  value,
  defaultValue,
  onValueChange,
  disabledItems,
  ...props
}: DirectoryProps & { readOnly?: boolean }
~~~

**Select** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  size,
  items,
  label,
  swatches,
  disabledItems,
  ...props
}: DirectoryProps
~~~

## Usage

### When to use

Identify unavailable options and let the user navigate the remaining matching choices by keyboard.

### When not to use

Avoid treating typed search text as a committed choice because the matching option may be disabled.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(pointer: coarse)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Associate each field with a visible label. Link validation feedback with aria-describedby and test keyboard-only entry.

## Tokens

--anchor-width, --arrival, --available-height, --available-width, --calendar-width, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --control-small, --ease-enter, --ease-exit, --ease-fade, --error, --exit-time, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --fog, --font-sans, --gap-fields, --gap-label, --gray, --grow-delay, --hairline, --hidden, --indicator-motion, --ink, --ink-motion, --layer-alpha, --layer-ease, --layer-offset, --layer-popover, --layer-scale, --layer-time, --leading-body, --leave-time, --lilac, --menu, --menu-shadow, --mono, --pad-y, --paper, --popup-gutter, --popup-limit, --popup-width, --presence-buffer, --press, --pressed, --radix-popper-available-height, --radix-popper-available-width, --radix-popper-transform-origin, --radix-select-trigger-width, --rest, --rule, --shadow, --sheet-radius, --shift, --space-1, --space-10, --space-2, --space-3, --space-4, --space-5, --space-6, --stagger, --success, --text-micro, --text-small, --text-title, --touch-input-size, --tracking-body, --tracking-mono, --transform-origin, --unit, --weight-bold, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --float-time, --grow-delay, --indicator-motion, --ink-motion, --layer-ease, --layer-time, --leave-time, --menu, --presence-buffer, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · base.css, control-motion.css, documents.css, forms.css, layers.css, motion.css, print.css, responsive.css, surface-motion.css

# Command

## Description

Filter commands, move with arrow keys and press Enter to choose a plate. Escape returns to the index.

## Examples

[Live example](http://localhost:4000/artifact#command)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Button } from "./artifact/controls"

import { Command } from "./artifact/layers"

const catalogue = ["North face", "Interference", "Orbit"]

function CommandDemo({ empty = false }: { empty?: boolean }) {
  const [open, setOpen] = useState(false)
  const [chosen, choose] = useState("North face")
  const actions = (empty ? [] : catalogue).map((name) => ({
    name,
    group: "Plates",
    run: () => choose(name),
    key: "↵",
  }))
  return (
    <div className="am-stack am-command-index">
      <div className="am-row">
        <small>Plate commands</small>
        <kbd>↵</kbd>
      </div>
      <h3>{empty ? "Empty index" : chosen}</h3>
      <Button kind="quiet" onClick={() => setOpen(true)}>
        Find a plate
      </Button>
      <Command open={open} setOpen={setOpen} actions={actions} />
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <CommandDemo />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Command” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Search · Empty

## States


Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[data-highlighted]`, `:focus-visible`, `[data-selected="true"]`, `[aria-pressed="true"]`, `:active`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `[data-palette]`, `[data-vaul-overlay]`, `[data-state="closed"]`, `:disabled`, `[data-plate="21"]`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**Command** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{
  trigger,
  shortcut,
  actions,
  open,
  setOpen,
}: {
  trigger?: ReactNode
  shortcut?: boolean
  actions: { group: string; name: string; run: () => void; key?: string }[]
  open: boolean
  setOpen: (v: boolean) => void
}
~~~

## Usage

### When to use

Control open state from the launching view so Escape can return users to the same index.

### When not to use

Avoid firing an action as the highlight moves because arrow keys are for exploring results.

### Rules

Overlays · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width: 700px)`, `(max-width:320px)`, `(max-width: 900px)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Name the surface from its heading. Verify Escape dismissal and focus return to the opener at every preview width.

## Tokens

--accent, --acid, --arrival, --border, --calendar-width, --card-pad, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-medium, --control-pad, --control-radius, --control-small, --coral, --cycle, --density, --disabled, --dot, --drawer-width, --ease, --ease-edge, --ease-enter, --ease-exit, --ease-fade, --ease-move, --edge-time, --enter-scale, --error, --exit-time, --fast, --feedback, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --fog, --font-heading, --font-sans, --form-width, --gap-fields, --gap-group, --gap-label, --gap-related, --gap-section, --gray, --green, --grow-delay, --hairline, --handle-press, --hidden, --hover, --icon, --icon-small, --indicator, --indicator-motion, --info, --ink, --ink-motion, --ink-time, --inset-nested, --label-drop, --label-opacity, --label-time, --layer-alpha, --layer-ease, --layer-local, --layer-offset, --layer-panel, --layer-popover, --layer-scale, --layer-time, --layer-toast, --layer-veil, --layout-gap, --leading-body, --leading-display, --leading-tight, --leave-time, --lift, --lilac, --line, --mark-large, --mark-medium, --mark-small, --menu, --menu-shadow, --mint, --mono, --motion, --motion-strength, --nav-height, --number-font, --numeric, --olive, --on-accent, --on-primary, --orange, --origin, --pad-x, --pad-y, --panel-time, --paper, --pattern, --pitch, --popup-gutter, --popup-width, --presence-buffer, --press, --pressed, --primary, --print-ink, --quiet, --red, --reduced-motion, --release, --rest, --rose, --rule, --scrim, --scroll-mark, --scroll-size, --scroll-thumb, --scroll-track, --secondary, --selected, --shade, --shadow, --sheet-radius, --shift, --slow, --space-1, --space-10, --space-12, --space-14, --space-16, --space-2, --space-20, --space-24, --space-3, --space-35, --space-4, --space-5, --space-6, --space-7, --space-8, --space-9, --stagger, --stock, --stroke, --success, --text-body, --text-caption, --text-display, --text-heading, --text-hero, --text-large, --text-lead, --text-masthead, --text-micro, --text-number, --text-regular, --text-small, --text-title, --touch-input-size, --tracking-body, --tracking-display, --tracking-mono, --tracking-tight, --tree-indent, --unit, --warning, --weight-bold, --weight-medium, --weight-normal

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --float-time, --grow-delay, --ink-motion, --layer-ease, --layer-time, --leave-time, --menu, --presence-buffer, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, motion.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, surface-motion.css, tokens.css, workspace.css

# Command Center

## Description

Search grouped commands by keyboard. Reopen the palette to see recent actions.

## Examples

[Live example](http://localhost:4000/artifact#command-center)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Archive, Bell, Columns3, Folder, LayoutGrid } from "lucide-react"

import { CommandCenter } from "./artifact/workspace"

const sections = [
  { id: "overview", label: "Overview", icon: <LayoutGrid /> },
  { id: "board", label: "Queue", icon: <Columns3 /> },
  { id: "files", label: "Files", icon: <Folder /> },
  { id: "inbox", label: "Inbox", icon: <Bell /> },
]

function Commands({ recentLimit }: { recentLimit?: number }) {
  const [view, go] = useState("overview")
  return (
    <div className="am-stack">
      <CommandCenter
        recentLimit={recentLimit}
        actions={sections.map((item) => ({
          name: item.label,
          group: "Open",
          run: () => go(item.id),
        }))}
      />
      <output className="am-flex">
        <Archive />
        {sections.find((s) => s.id === view)?.label}
      </output>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Commands />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Command Center” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

History · Private

## States

Initial attributes by example, including nested controls

- **History** · haspopup=dialog, expanded=false
- **Private** · haspopup=dialog, expanded=false

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`, `[data-plate="21"]`.

## Props

**CommandCenter** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
{
  actions,
  label = "Find action",
  recentLimit = 3,
}: {
  actions: readonly WorkspaceCommand[]
  label?: string
  recentLimit?: number
}
~~~

## Usage

### When to use

Group commands by task and give them distinct names that still make sense in recent actions.

### When not to use

Avoid adding a command to recents on hover because it would displace commands actually used.

### Rules

Navigation · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width: 700px)`, `(max-width:320px)`, `(max-width: 900px)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Give each navigation landmark a distinct name. Mark the current destination and keep focus visible when layouts collapse.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease-enter, --ease-fade, --fast, --feedback, --float-time, --fog, --gap-fields, --gap-group, --gap-label, --gap-related, --grow-delay, --hairline, --hidden, --hover, --ink, --ink-motion, --layer-local, --leading-body, --menu, --on-primary, --pad-y, --paper, --presence-buffer, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --shift, --space-1, --space-2, --space-3, --space-4, --space-5, --space-6, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-fade, --fast, --feedback, --float-time, --grow-delay, --ink-motion, --menu, --presence-buffer, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, motion.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Comparison Table

## Description

Compare editions and isolate differences, including in narrow containers.

## Examples

[Live example](http://localhost:4000/artifact#comparison-table)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { editions, columns, rowId } from "./artifact/advanced-data-spec"

import { ComparisonTable } from "./artifact/advanced-data"

export default function Example() {
  return (
    <div className="am">
      <ComparisonTable
        items={editions.slice(0, 2)}
        fields={columns.slice(1)}
        name={rowId}
        label="Edition"
      />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Comparison Table” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Edition planning

## States

Initial attributes by example, including nested controls

- **Edition planning** · checked=false

Related selectors include `[data-ready="true"]`, `[data-layout="compact"]`, `[data-state="unchecked"]`, `[data-state="indeterminate"]`, `:focus-visible`.

## Props

**ComparisonTable** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
{
  items,
  fields,
  name,
  label,
}: {
  items: readonly T[]
  fields: readonly DataColumn<T>[]
  name: (item: T) => string
  label: string
}
~~~

## Usage

### When to use

Give each edition a distinct name and align equivalent fields so differences can be inspected across columns.

### When not to use

Avoid mixing formatting conventions across editions because identical quantities can appear different.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(pointer: coarse)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.

## Tokens

--acid, --arrival, --card-pad, --control-gap, --control-height, --control-icon, --control-radius, --control-small, --coral, --ease-enter, --ease-exit, --ease-fade, --enter-scale, --float-time, --focus, --fog, --gap-fields, --gap-label, --gap-related, --gray, --hairline, --hidden, --indicator, --ink, --layer-local, --line, --mark-large, --mark-medium, --menu, --mono, --numeric, --press, --pressed, --rest, --rule, --sheet-radius, --space-1, --space-2, --space-3, --success, --text-caption, --text-small, --tracking-mono

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --float-time, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, control-motion.css, forms.css, surface-motion.css, workspace.css

# Context Menu

## Description

Right-click, hold or activate the proof area by keyboard. The menu operates on the current proof.

## Examples

[Live example](http://localhost:4000/artifact#context-menu)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { ChevronDown, MoreHorizontal, Star } from "lucide-react"

import { Button } from "./artifact/controls"

import { ContextMenu, DropdownMenu, Menubar } from "./artifact/layers"

function EditionMenu({
  kind,
  compact = false,
}: {
  kind: "menu" | "context" | "bar"
  compact?: boolean
}) {
  const [marked, mark] = useState(false)
  const [proof, setProof] = useState(1)
  const options = {
    "Next proof": () => setProof((p) => p + 1),
    "Reset counter": () => setProof(1),
  }
  const edit = {
    [marked ? "Remove mark" : "Mark for review"]: () => mark(!marked),
  }
  return (
    <div className="am-stack">
      {kind === "bar" && (
        <Menubar
          groups={
            compact
              ? { Proof: options, Mark: edit }
              : {
                  File: {
                    ...options,
                    "Go to proof": {
                      "First proof": () => setProof(1),
                      "Last proof": () => setProof(24),
                    },
                  },
                  Edit: edit,
                  View: { "Last proof": () => setProof(24) },
                }
          }
        />
      )}
      <div className="am-row">
        <output className="am-print-counter" aria-live="polite">
          <small>Proof</small>
          {String(proof).padStart(2, "0")}
          {marked && <Star aria-label="Marked" />}
        </output>
        {kind === "menu" && (
          <DropdownMenu
            options={{ ...options, ...edit }}
            trigger={
              compact ? (
                <Button kind="quiet" aria-label="More options">
                  <MoreHorizontal />
                </Button>
              ) : (
                <Button kind="quiet">
                  Actions <ChevronDown />
                </Button>
              )
            }
          />
        )}
      </div>
      {kind === "context" && (
        <ContextMenu
          label={compact ? "Proof details" : "Edition / 01"}
          options={compact ? edit : { ...options, ...edit }}
        />
      )}
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <EditionMenu kind="context" />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Context Menu” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Proof · Mark

## States

Initial attributes by example, including nested controls

- **Proof** · live=polite, haspopup=menu
- **Mark** · live=polite, haspopup=menu

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[data-highlighted]`, `[data-selected="true"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `[data-state="open"]`, `:disabled`, `[data-plate="21"]`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**ContextMenu** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{
  options,
  label = "Edition / 01",
}: {
  options: Options
  label?: string
}
~~~

**DropdownMenu** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{
  options,
  label = "Actions",
  trigger,
}: {
  options: Options
  label?: string
  trigger?: ReactNode
}
~~~

**Menubar** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{
  groups,
}: {
  groups: Record<string, Record<string, (() => void) | Options>>
}
~~~

## Usage

### When to use

Bind actions to the proof that opened the menu and keep a keyboard path to the same commands.

### When not to use

Avoid using a stale global selection because a context action might modify another proof.

### Rules

Overlays · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width: 700px)`, `(max-width:320px)`, `(max-width: 900px)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Name the surface from its heading. Verify Escape dismissal and focus return to the opener at every preview width.

## Tokens

--anchor-width, --arrival, --available-height, --available-width, --calendar-width, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --control-small, --ease-enter, --ease-exit, --ease-fade, --exit-time, --fast, --feedback, --float-time, --fog, --gap-fields, --gap-group, --gap-label, --gap-related, --green, --grow-delay, --hairline, --hidden, --hover, --ink, --ink-motion, --layer-alpha, --layer-ease, --layer-local, --layer-offset, --layer-popover, --layer-scale, --layer-time, --leading-body, --leave-time, --lilac, --menu, --menu-shadow, --mono, --on-primary, --pad-y, --paper, --popup-gutter, --popup-limit, --popup-width, --presence-buffer, --press, --pressed, --primary, --radix-popper-available-height, --radix-popper-available-width, --radix-popper-transform-origin, --radix-select-trigger-width, --red, --rest, --rose, --rule, --secondary, --selected, --shadow, --sheet-radius, --shift, --space-1, --space-10, --space-2, --space-3, --space-4, --space-5, --space-6, --stagger, --text-micro, --text-regular, --text-title, --tracking-body, --tracking-mono, --tracking-tight, --transform-origin, --unit, --weight-bold, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --float-time, --grow-delay, --ink-motion, --layer-ease, --layer-time, --leave-time, --menu, --presence-buffer, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, motion.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Contour Field

## Description

Shape a procedural landscape with pointer movement or cycle through three terrains.

## Examples

[Live example](http://localhost:4000/artifact#contour-field)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Button } from "./artifact/controls"

import { ContourField, PrintMixer, type FieldSettings } from "./artifact/press"

const studies: FieldSettings[] = [
  { waves: 28, rise: 72, phase: 40, mode: "Peaks" },
  { waves: 20, rise: 84, phase: 55, mode: "Fold" },
  { waves: 32, rise: 72, phase: 7, mode: "Orbit" },
  { waves: 18, rise: 56, phase: 99, mode: "Peaks" },
  { waves: 36, rise: 89, phase: 81, mode: "Orbit" },
]

function FieldDemo({ compact = false }: { compact?: boolean }) {
  const [value, set] = useState(studies[0])
  return (
    <div className="am-stack">
      <ContourField settings={value} onChange={set} />
      <small>Drag to move the sun and contour lines</small>
      {compact ? (
        <Button
          kind="quiet"
          onClick={() =>
            set(
              studies[(studies.findIndex((s) => s.mode === value.mode) + 1) % 3]
            )
          }
        >
          Change terrain
        </Button>
      ) : (
        <PrintMixer settings={value} onChange={set} />
      )}
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <FieldDemo compact />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Contour Field” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Terrain

## States


Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**ContourField** · [press.tsx](../../apps/v4/components/artifact/press.tsx)

~~~tsx
{
  settings,
  label = "Contour study",
  onChange,
}: {
  settings: FieldSettings
  label?: string
  onChange?: (settings: FieldSettings) => void
}
~~~

**PrintMixer** · [press.tsx](../../apps/v4/components/artifact/press.tsx)

~~~tsx
{
  settings,
  onChange,
}: {
  settings: FieldSettings
  onChange: (settings: FieldSettings) => void
}
~~~

## Usage

### When to use

Keep settings in the parent when pairing terrain controls with direct manipulation so they update one preview.

### When not to use

Avoid recreating initial settings on every render because this discards the user's adjustments.

### Rules

Motion lab · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Check keyboard operation, the reduced-motion setting and clear text equivalents for graphics. Keep every drag action available without a pointer.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --control-small, --disabled, --ease, --ease-enter, --ease-fade, --fast, --feedback, --fog, --gap-label, --gap-related, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --menu, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --space-1, --space-2, --text-small, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease, --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, press.css, print.css, showcase.css, studio.css, workspace.css

# Conversation Panel

## Description

Manage priority, add replies and internal notes or close a conversation.

## Examples

[Live example](http://localhost:4000/artifact#conversation-panel)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { DispatchInbox } from "./artifact/dispatch"

export default function Example() {
  return (
    <div className="am">
      <DispatchInbox view="Panel" />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Conversation Panel” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Thread

## States

Initial attributes by example, including nested controls

- **Thread** · pressed=false, pressed=true, checked=true, checked=false, disabled

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[data-state="off"]`, `[aria-busy="true"]`, `[data-kind="Reply"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`, `[data-radix-aspect-ratio-wrapper]`.

## Props

**DispatchInbox** · [dispatch.tsx](../../apps/v4/components/artifact/dispatch.tsx)

~~~tsx
{
  view = "Both",
  tickets = initial,
}: {
  view?: "Both" | "Queue" | "Panel"
  tickets?: DispatchTicket[]
}
~~~

## Usage

### When to use

Make the distinction between internal notes and outgoing replies visible before submission.

### When not to use

Avoid carrying an unsent reply into another conversation because it may address the wrong recipient.

### Rules

Blocks · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `dispatch (min-width:600px)`, `dispatch (max-width:599px)`, `in-app (max-width:23rem)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Use distinct labels when repeating this block. Keep validation and completion feedback next to the control that triggered it.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --coral, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --float-time, --fog, --gap-fields, --gap-label, --gap-related, --gap-section, --gray, --hairline, --hover, --indicator-motion, --ink, --ink-motion, --layer-local, --leading-body, --line, --menu, --mono, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --sheet-radius, --space-1, --space-2, --space-3, --space-4, --text-caption, --text-title, --tracking-body, --tracking-tight, --unit, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --float-time, --hairline, --indicator-motion, --ink, --ink-motion, --menu, --paper, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, dispatch.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Copy Button

## Description

Copy an identifier and display the clipboard result.

## Examples

[Live example](http://localhost:4000/artifact#copy-button)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { CopyButton } from "./artifact/interactions"

export default function Example() {
  return (
    <div className="am">
      <div className="am-ix-pair">
        <code>PX-016-B</code>
        <CopyButton text="PX-016-B" />
      </div>
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Copy Button” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Identifier

## States


Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`.

## Props

**CopyButton** · [interactions.tsx](../../apps/v4/components/artifact/interactions.tsx)

~~~tsx
{
  text,
  label = "Copy",
}: {
  text: string
  label?: string
}
~~~

## Usage

### When to use

Pass the complete identifier even when its visible preview is abbreviated so the copied value remains usable.

### When not to use

Avoid reporting success on pointer down because clipboard access may fail.

### Rules

Interactions · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Keep a visible keyboard alternative to gestures. Test rapid reversals and reduced motion before shipping.

## Tokens

--compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease, --ease-enter, --ease-fade, --fast, --feedback, --gap-related, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --menu, --motion, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --space-1, --space-2, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --ease, --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, workspace.css

# Country Selector

## Description

Search localized country names or two-letter region codes and submit the selected code.

## Examples

[Live example](http://localhost:4000/artifact#country-selector)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { CountrySelector } from "./artifact/advanced-forms"

export default function Example() {
  return (
    <div className="am">
      <CountrySelector label="Ship to" />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Country Selector” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Worldwide · Regional

## States

Initial attributes by example, including nested controls

- **Worldwide** · expanded=false, haspopup=listbox, haspopup=dialog
- **Regional** · expanded=false, haspopup=listbox, haspopup=dialog

Related selectors include `[aria-expanded="true"]`.

## Props

**CountrySelector** · [advanced-forms.tsx](../../apps/v4/components/artifact/advanced-forms.tsx)

~~~tsx
{
  locale = "en",
  countries = regions,
  label,
  name,
  required,
  disabled,
  size,
  ...binding
}: Control &
  Binding<string> & {
    locale?: string
    countries?: string[]
    required?: boolean
  }
~~~

## Usage

### When to use

Keep the selected region code for submission and display the localized country name for recognition.

### When not to use

Avoid using translated names as record keys because changing locale changes those strings.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(pointer: coarse)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Associate each field with a visible label. Link validation feedback with aria-describedby and test keyboard-only entry.

## Tokens

--control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --disabled, --ease-enter, --ease-fade, --error, --field-fill, --field-focus, --field-hover, --focus, --gray, --hairline, --indicator-motion, --leading-body, --menu, --motion, --motion-strength, --pad-y, --press, --pressed, --rule, --shift, --space-1, --space-6, --touch-input-size, --tracking-body, --unit

Motion · Related transition and animation variables include --ease-enter, --ease-fade, --indicator-motion, --menu, --motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-forms.css, base.css, collection-motion.css, control-motion.css, forms.css, print.css, responsive.css

# Cover Flow

## Description

Browse a series of covers using a horizontal swipe or the arrow buttons.

## Examples

[Live example](http://localhost:4000/artifact#cover-flow)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { ContourField, CoverFlow, type FieldSettings } from "./artifact/press"

const studies: FieldSettings[] = [
  { waves: 28, rise: 72, phase: 40, mode: "Peaks" },
  { waves: 20, rise: 84, phase: 55, mode: "Fold" },
  { waves: 32, rise: 72, phase: 7, mode: "Orbit" },
  { waves: 18, rise: 56, phase: 99, mode: "Peaks" },
  { waves: 36, rise: 89, phase: 81, mode: "Orbit" },
]

function Covers() {
  const [at, set] = useState(1)
  return (
    <CoverFlow
      items={studies.map((s, i) => ({
        name: s.mode + " 0" + (i + 1),
        cover: <ContourField settings={s} />,
      }))}
      value={at}
      onChange={set}
    />
  )
}

export default function Example() {
  return (
    <div className="am">
      <Covers />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Cover Flow” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Editions

## States

Initial attributes by example, including nested controls

- **Editions** · live=polite

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`.

## Props

**ContourField** · [press.tsx](../../apps/v4/components/artifact/press.tsx)

~~~tsx
{
  settings,
  label = "Contour study",
  onChange,
}: {
  settings: FieldSettings
  label?: string
  onChange?: (settings: FieldSettings) => void
}
~~~

**CoverFlow** · [press.tsx](../../apps/v4/components/artifact/press.tsx)

~~~tsx
{
  items,
  value,
  onChange,
  label = "Editions",
}: {
  items: readonly { name: string; cover: ReactNode }[]
  value: number
  onChange: (index: number) => void
  label?: string
}
~~~

## Usage

### When to use

Use distinct cover titles and keep the arrow controls reachable when swiping is unavailable.

### When not to use

Avoid putting a second horizontal drag interaction on the cover because it competes with browsing.

### Rules

Motion lab · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Check keyboard operation, the reduced-motion setting and clear text equivalents for graphics. Keep every drag action available without a pointer.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --disabled, --ease-enter, --ease-fade, --fast, --feedback, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --line, --menu, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --shadow, --sheet-radius, --slow, --space-1, --space-2, --tracking-body, --unit, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --press, --slow. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, press.css, print.css, showcase.css, studio.css, workspace.css

# Currency Input

## Description

Edit a decimal amount alongside a localized price. Currency precision determines the default step.

## Examples

[Live example](http://localhost:4000/artifact#currency-input)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { CurrencyInput } from "./artifact/advanced-forms"

export default function Example() {
  return (
    <div className="am">
      <CurrencyInput
        label="Unit price"
        currency="EUR"
        locale="de-DE"
        min={0}
        defaultValue={34.5}
      />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Currency Input” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Invoice · Yen

## States


Related selectors include `[data-layout="compact"]`, `:hover`, `[data-type="password"]`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-error="true"]`, `[data-open="false"]`, `:disabled`.

## Props

**CurrencyInput** · [advanced-forms.tsx](../../apps/v4/components/artifact/advanced-forms.tsx)

~~~tsx
{
  currency,
  locale = "en-US",
  ...props
}: Omit<Numeric, "unit"> & { currency: string; locale?: string }
~~~

## Usage

### When to use

Set currency and locale explicitly so decimal entry and the formatted price agree.

### When not to use

Avoid assuming every currency uses hundredths because the correct smallest increment varies.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width:320px)`, `(pointer: coarse)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Associate each field with a visible label. Link validation feedback with aria-describedby and test keyboard-only entry.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --disabled, --ease-enter, --ease-fade, --error, --fast, --feedback, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --font-sans, --gap-fields, --gap-label, --gray, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --line, --menu, --motion, --motion-strength, --number-font, --numeric, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --sheet-radius, --shift, --space-1, --space-2, --space-3, --space-6, --text-caption, --text-small, --touch-input-size, --tracking-body, --tracking-mono, --unit, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-fade, --fast, --feedback, --float-time, --ink-motion, --menu, --motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, workspace.css

# Daily Agenda

## Description

Read a day of bookings against a half-hour occupancy strip. Navigate the week to inspect different days.

## Examples

[Live example](http://localhost:4000/artifact#daily-agenda)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { DailyAgenda, DateReel, type StudioBooking } from "./artifact/schedule"

const referenceDay = "2026-12-15"

const reservations: StudioBooking[] = [
  {
    id: "01",
    title: "Carbon press check",
    date: referenceDay,
    start: 540,
    duration: 90,
  },
  {
    id: "02",
    title: "Proofs / Ridge line",
    date: referenceDay,
    start: 690,
    duration: 60,
  },
  {
    id: "03",
    title: "Atlas binding",
    date: referenceDay,
    start: 870,
    duration: 120,
  },
  {
    id: "04",
    title: "Foil calibration",
    date: "2026-12-14",
    start: 570,
    duration: 30,
  },
  {
    id: "05",
    title: "Iris cover test",
    date: "2026-12-17",
    start: 540,
    duration: 60,
  },
  {
    id: "06",
    title: "Second edition",
    date: "2026-12-21",
    start: 960,
    duration: 60,
  },
  {
    id: "07",
    title: "Poster proofs",
    date: "2026-12-23",
    start: 870,
    duration: 60,
  },
  {
    id: "08",
    title: "Bindery trial",
    date: "2026-12-03",
    start: 570,
    duration: 120,
  },
  {
    id: "09",
    title: "Preflight",
    date: "2026-12-07",
    start: 630,
    duration: 90,
  },
  {
    id: "10",
    title: "Stock check",
    date: "2026-12-28",
    start: 690,
    duration: 60,
  },
]

function AgendaExample() {
  const [date, set] = useState(referenceDay)
  return (
    <div className="am-stack">
      <DateReel date={date} bookings={reservations} onChange={set} />
      <DailyAgenda date={date} bookings={reservations} />
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <AgendaExample />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Daily Agenda” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Schedule and occupancy

## States

Initial attributes by example, including nested controls

- **Schedule and occupancy** · live=polite, pressed=false, pressed=true

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`, `[data-booked="false"]`, `[data-busy="true"]`, `[data-busy="false"]`.

## Props

**DailyAgenda** · [schedule.tsx](../../apps/v4/components/artifact/schedule.tsx)

~~~tsx
{
  date,
  bookings,
  onEdit,
  onAdd,
}: {
  date: string
  bookings: readonly StudioBooking[]
  onEdit?: (booking: StudioBooking) => void
  onAdd?: () => void
}
~~~

**DateReel** · [schedule.tsx](../../apps/v4/components/artifact/schedule.tsx)

~~~tsx
{ date, onChange, bookings = [] }: DayProps
~~~

## Usage

### When to use

Feed the agenda and date selector the same bookings so the occupancy strip matches the selected day.

### When not to use

Avoid rounding a booking to the nearest half hour for display in the list because the strip is less precise than the schedule.

### Rules

Blocks · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width: 290px)`, `sc-screen (max-width: 380px)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Use distinct labels when repeating this block. Keep validation and completion feedback next to the control that triggered it.

## Tokens

--card-pad, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --coral, --disabled, --ease, --ease-enter, --ease-fade, --fast, --feedback, --fog, --gap-fields, --gap-label, --gap-related, --gray, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --line, --menu, --motion, --motion-strength, --number-font, --numeric, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --sheet-radius, --shift, --space-1, --space-2, --space-3, --space-4, --space-6, --text-caption, --text-micro, --text-regular, --text-small, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --ease, --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, schedule.css, showcase.css, studio.css, workspace.css

# Dashboard Grid

## Description

Reflow a series of production totals according to available space.

## Examples

[Live example](http://localhost:4000/artifact#dashboard-grid)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { Screen } from "./artifact/graphics"

import { DashboardGrid } from "./artifact/workspace"

const stages = [
  { id: "draft", label: "Draft" },
  { id: "proof", label: "Proof" },
  { id: "print", label: "Print" },
]

const jobs = [
  {
    id: "001",
    title: "North pier",
    column: "draft",
    detail: <small>Plate 01 / Cyan</small>,
  },
  {
    id: "002",
    title: "Sea wall",
    column: "proof",
    detail: <small>Plate 02 / Black</small>,
  },
  {
    id: "003",
    title: "Breakwater",
    column: "print",
    detail: <small>Plate 03 / Duotone</small>,
  },
]

function Reading({
  title,
  value,
  note,
  level,
}: {
  title: string
  value: string
  note: string
  level: number
}) {
  return (
    <div className="am-ws-card">
      <small>{title}</small>
      <Screen level={level} />
      <strong>{value}</strong>
      <small>{note}</small>
    </div>
  )
}

function Dashboard({ items = jobs }: { items?: typeof jobs }) {
  return (
    <DashboardGrid minWidth="5em">
      {stages.map((stage) => {
        const count = items.filter((item) => item.column === stage.id).length
        return (
          <Reading
            key={stage.id}
            title={stage.label}
            value={count.toString().padStart(2, "0")}
            note={
              stage.id === "print"
                ? "In production"
                : stage.id === "proof"
                  ? "Awaiting review"
                  : "In progress"
            }
            level={items.length ? (count / items.length) * 100 : 0}
          />
        )
      })}
    </DashboardGrid>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Dashboard />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Dashboard Grid” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Edition · Batch

## States


Related selectors include `[data-dark="true"]`, `[data-active="false"]`, `[data-active="true"]`.

## Props

**Screen** · [graphics.tsx](../../apps/v4/components/artifact/graphics.tsx)

~~~tsx
{
  level = 64,
  active = true,
}: {
  level?: number
  active?: boolean
}
~~~

**DashboardGrid** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
{
  children,
  minWidth = "calc(5 * var(--control-medium))",
}: {
  children: ReactNode
  minWidth?: string
}
~~~

## Usage

### When to use

Choose minWidth using the longest expected total and its label so the grid can reflow before text clips.

### When not to use

Avoid fixing the column count from viewport width because a sidebar can reduce the actual space available.

### Rules

Navigation · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `am-dashboard (max-width:27rem)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Give each navigation landmark a distinct name. Mark the current destination and keep focus visible when layouts collapse.

## Tokens

--arrival, --disabled, --ease, --fast, --fog, --gap-label, --gap-related, --gray, --inset-nested, --leading-tight, --number-font, --numeric, --pattern, --sheet-radius, --space-10, --space-2, --space-3, --stagger, --text-heading, --text-small, --tracking-tight

Motion · Related transition and animation variables include --arrival, --ease, --fast, --stagger. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · base.css, control-motion.css, surface-motion.css, workspace.css

# Date Reel

## Description

Step between weeks or use left and right to cross a week boundary. Dots mark dates with sessions.

## Examples

[Live example](http://localhost:4000/artifact#date-reel)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { DateReel, type StudioBooking } from "./artifact/schedule"

const referenceDay = "2026-12-15"

const reservations: StudioBooking[] = [
  {
    id: "01",
    title: "Carbon press check",
    date: referenceDay,
    start: 540,
    duration: 90,
  },
  {
    id: "02",
    title: "Proofs / Ridge line",
    date: referenceDay,
    start: 690,
    duration: 60,
  },
  {
    id: "03",
    title: "Atlas binding",
    date: referenceDay,
    start: 870,
    duration: 120,
  },
  {
    id: "04",
    title: "Foil calibration",
    date: "2026-12-14",
    start: 570,
    duration: 30,
  },
  {
    id: "05",
    title: "Iris cover test",
    date: "2026-12-17",
    start: 540,
    duration: 60,
  },
  {
    id: "06",
    title: "Second edition",
    date: "2026-12-21",
    start: 960,
    duration: 60,
  },
  {
    id: "07",
    title: "Poster proofs",
    date: "2026-12-23",
    start: 870,
    duration: 60,
  },
  {
    id: "08",
    title: "Bindery trial",
    date: "2026-12-03",
    start: 570,
    duration: 120,
  },
  {
    id: "09",
    title: "Preflight",
    date: "2026-12-07",
    start: 630,
    duration: 90,
  },
  {
    id: "10",
    title: "Stock check",
    date: "2026-12-28",
    start: 690,
    duration: 60,
  },
]

function ReelExample() {
  const [date, choose] = useState(referenceDay)
  return (
    <div className="am-stack">
      <DateReel date={date} onChange={choose} bookings={reservations} />
      <small role="status">
        {date} / {reservations.filter((b) => b.date === date).length} booked
      </small>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <ReelExample />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Date Reel” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Press week

## States

Initial attributes by example, including nested controls

- **Press week** · live=polite, pressed=false, pressed=true

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`, `[data-booked="false"]`.

## Props

**DateReel** · [schedule.tsx](../../apps/v4/components/artifact/schedule.tsx)

~~~tsx
{ date, onChange, bookings = [] }: DayProps
~~~

## Usage

### When to use

Update the selected date across week boundaries and pass bookings so session markers follow the schedule.

### When not to use

Avoid using a session dot as a free-time indicator because it records occupancy.

### Rules

Motion lab · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width: 290px)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Check keyboard operation, the reduced-motion setting and clear text equivalents for graphics. Keep every drag action available without a pointer.

## Tokens

--compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --coral, --disabled, --ease, --ease-enter, --ease-fade, --fast, --feedback, --gap-fields, --gap-label, --gap-related, --gray, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --line, --menu, --motion, --motion-strength, --number-font, --numeric, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --shift, --space-1, --space-2, --text-caption, --text-micro, --text-small, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --ease, --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, schedule.css, showcase.css, studio.css, workspace.css

# Date Time Range Picker

## Description

Set an interval in local time. The end cannot precede the start.

## Examples

[Live example](http://localhost:4000/artifact#date-time-range-picker)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { DateTimeRangePicker } from "./artifact/advanced-forms"

export default function Example() {
  return (
    <div className="am">
      <DateTimeRangePicker
        label="Press reservation"
        defaultValue={{ start: "2026-11-13T10:00", end: "2026-11-13T14:00" }}
      />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Date Time Range Picker” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Reservation · Exhibition · Hours

## States


Related selectors include `[data-type="password"]`, `[data-error="true"]`, `:focus-visible`.

## Props

**DateTimeRangePicker** · [advanced-forms.tsx](../../apps/v4/components/artifact/advanced-forms.tsx)

~~~tsx
{
  label,
  name,
  size,
  disabled,
  required,
  min,
  max,
  mode = "datetime-local",
  ...binding
}: Control &
  Binding<DateRange> & {
    required?: boolean
    min?: string
    max?: string
    mode?: "date" | "datetime-local" | "time"
  }
~~~

## Usage

### When to use

Initialize both endpoints in the local date-time format so users can check the interval before submitting.

### When not to use

Avoid appending a UTC suffix to a local input without converting it because that changes the intended instant.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width:320px)`, `(pointer: coarse)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Associate each field with a visible label. Link validation feedback with aria-describedby and test keyboard-only entry.

## Tokens

--arrival, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --disabled, --ease-enter, --ease-fade, --error, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --font-sans, --gap-fields, --gap-label, --gray, --hairline, --leading-body, --line, --menu, --motion, --motion-strength, --pad-y, --paper, --red, --rule, --sheet-radius, --shift, --space-1, --space-2, --space-3, --space-6, --text-caption, --text-small, --touch-input-size, --tracking-body, --tracking-mono, --unit, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-fade, --float-time, --menu, --motion. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, press.css, print.css, responsive.css, workspace.css

# Delivery Tracker

## Description

Inspect milestones independently of shipment progress. Advance the sample shipment to try every step.

## Examples

[Live example](http://localhost:4000/artifact#delivery-tracker)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Button } from "./artifact/controls"

import { DeliveryTracker } from "./artifact/editions"

function DeliveryDemo() {
  const [stage, set] = useState(1)
  const steps = [
    { title: "Pressed", detail: "The plate was printed on uncoated paper." },
    { title: "Packed", detail: "A numbered certificate is enclosed." },
    { title: "Shipped", detail: "The parcel travels by ground." },
    {
      title: "Delivered",
      detail: "Delivery to the studio completes this run.",
    },
  ]
  return (
    <div className="am-stack">
      <DeliveryTracker key={stage} current={stage} stages={steps} />
      <Button kind="quiet" onClick={() => set((stage + 1) % steps.length)}>
        {stage === steps.length - 1 ? "Restart delivery" : "Advance shipment"}
      </Button>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <DeliveryDemo />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Delivery Tracker” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Parcel

## States

Initial attributes by example, including nested controls

- **Parcel** · pressed=false, current=step, pressed=true, live=polite

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[aria-current="step"]`, `[data-past="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**DeliveryTracker** · [editions.tsx](../../apps/v4/components/artifact/editions.tsx)

~~~tsx
{
  stages,
  current,
  label = "Delivery",
}: {
  stages: readonly DeliveryStage[]
  current: number
  label?: string
}
~~~

## Usage

### When to use

Set current from the shipment record so the active milestone reflects real progress.

### When not to use

Avoid advancing the shipment when someone inspects a future step. Inspection only changes the details shown.

### Rules

Motion lab · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width:23em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Check keyboard operation, the reduced-motion setting and clear text equivalents for graphics. Keep every drag action available without a pointer.

## Tokens

--accent, --arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --disabled, --ease, --ease-enter, --ease-fade, --fast, --feedback, --gap-label, --gap-related, --hairline, --hover, --ink, --ink-motion, --ink-time, --layer-local, --leading-body, --line, --menu, --mono, --motion-strength, --on-accent, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --shift, --space-1, --space-2, --space-6, --text-caption, --text-small, --tracking-body, --weight-bold, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease, --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --ink-time, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, workspace.css

# Description List

## Description

Pair compact metadata labels with their corresponding values.

## Examples

[Live example](http://localhost:4000/artifact#description-list)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { info } from "./artifact/advanced-data-spec"

import { DescriptionList } from "./artifact/advanced-data"

export default function Example() {
  return (
    <div className="am">
      <DescriptionList items={info} />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Description List” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Field notes

## States


See the live variants above for behavior.

## Props

**DescriptionList** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
{ items }: { items: readonly Pair[] }
~~~

## Usage

### When to use

Give each value a distinct term so the definition list reads as a sequence of clear pairs.

### When not to use

Avoid repeating a label within the list because labels also serve as React keys.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Check wrapping at 320px and the containing panel width. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.

## Tokens

--gap-related, --gray, --hairline, --line, --mono, --numeric, --space-1, --space-2, --text-caption, --text-small, --tracking-mono

Motion · No direct timing variables indexed. Check nested controls and script-driven feedback. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css

# Dialog

## Description

Open a focused working sheet. Edit the collection name or examine the plate. Escape returns to the trigger.

## Examples

[Live example](http://localhost:4000/artifact#dialog)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Button, Entry } from "./artifact/controls"

import { Alert, Dialog } from "./artifact/layers"

function DialogDemo() {
  const [name, setName] = useState("Alpine Studies")
  const [saved, save] = useState("")
  return (
    <div className="am-stack">
      <small>Collection / 01</small>
      <h3>{saved || "Alpine Studies"}</h3>
      <Dialog title="Edit collection" trigger={<Button>Edit details</Button>}>
        <form
          className="am-stack"
          onSubmit={(e) => {
            e.preventDefault()
            save(name.trim())
          }}
        >
          <Entry
            label="Collection name"
            required
            pattern={".*\\S.*"}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Button type="submit">Save name</Button>
          {saved && saved === name.trim() && (
            <Alert tone="success">Name saved</Alert>
          )}
        </form>
      </Dialog>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <DialogDemo />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Dialog” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Form · Preview

## States

Initial attributes by example, including nested controls

- **Form** · haspopup=dialog, expanded=false
- **Preview** · haspopup=dialog, expanded=false

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-type="password"]`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-error="true"]`, `[data-open="false"]`, `[data-palette]`, `[data-expandable]`, `[data-vaul-overlay]`, `[data-state="closed"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**Entry** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  label,
  size,
  leading,
  trailing,
  error,
  ...props
}: Omit<ComponentProps<"input">, "size"> & {
  size?: number | ControlSize
  label: string
  leading?: ReactNode
  trailing?: ReactNode
  error?: string
}
~~~

**Alert** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{
  tone,
  children,
}: {
  tone: keyof typeof symbols
  children: ReactNode
}
~~~

**Dialog** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{
  title,
  children,
  trigger,
  sheet = false,
}: Surface & { sheet?: boolean }
~~~

## Usage

### When to use

Use a named trigger and a task-specific title so users can identify the edit and return to its opener.

### When not to use

Avoid closing on an invalid submission because the field and its correction would disappear.

### Rules

Overlays · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width: 700px)`, `(max-width:320px)`, `(pointer: coarse)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Name the surface from its heading. Verify Escape dismissal and focus return to the opener at every preview width.

## Tokens

--accent, --acid, --arrival, --border, --calendar-width, --card-pad, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-medium, --control-pad, --control-radius, --control-small, --coral, --cycle, --density, --disabled, --dot, --drawer-width, --ease, --ease-edge, --ease-enter, --ease-exit, --ease-fade, --ease-move, --edge-time, --enter-scale, --error, --exit-time, --fast, --feedback, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --fog, --font-heading, --font-sans, --form-width, --gap-fields, --gap-group, --gap-label, --gap-related, --gap-section, --gray, --green, --grow-delay, --hairline, --handle-press, --hidden, --hover, --icon, --icon-small, --indicator, --indicator-motion, --info, --ink, --ink-motion, --ink-time, --inset-nested, --label-drop, --label-opacity, --label-time, --layer-alpha, --layer-ease, --layer-local, --layer-offset, --layer-panel, --layer-popover, --layer-scale, --layer-time, --layer-toast, --layer-veil, --layout-gap, --leading-body, --leading-display, --leading-tight, --leave-time, --lift, --lilac, --line, --mark-large, --mark-medium, --mark-small, --menu, --menu-shadow, --mint, --mono, --motion, --motion-strength, --nav-height, --number-font, --numeric, --olive, --on-accent, --on-primary, --orange, --origin, --pad-x, --pad-y, --panel-time, --paper, --pattern, --pitch, --popup-gutter, --popup-width, --presence-buffer, --press, --pressed, --primary, --print-ink, --quiet, --red, --reduced-motion, --release, --rest, --rose, --rule, --scrim, --scroll-mark, --scroll-size, --scroll-thumb, --scroll-track, --secondary, --selected, --shade, --shadow, --sheet-radius, --shift, --slow, --space-1, --space-10, --space-12, --space-14, --space-16, --space-2, --space-20, --space-24, --space-3, --space-35, --space-4, --space-5, --space-6, --space-7, --space-8, --space-9, --stagger, --stock, --stroke, --success, --text-body, --text-caption, --text-display, --text-heading, --text-hero, --text-large, --text-lead, --text-masthead, --text-micro, --text-number, --text-regular, --text-small, --text-title, --tone, --touch-input-size, --tracking-body, --tracking-display, --tracking-mono, --tracking-tight, --tree-indent, --unit, --warning, --weight-bold, --weight-medium, --weight-normal

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --float-time, --grow-delay, --ink-motion, --layer-ease, --layer-time, --leave-time, --menu, --presence-buffer, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, motion.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, surface-motion.css, tokens.css, workspace.css

# Direction

## Description

Switch languages to mirror the reading edge, title and direction arrow together.

## Examples

[Live example](http://localhost:4000/artifact#direction)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { ArrowRight } from "lucide-react"

import { Button } from "./artifact/controls"

import { Direction } from "./artifact/documents"

function ReadingExample({ initial }: { initial: "ltr" | "rtl" }) {
  const [dir, set] = useState(initial)
  const rtl = dir === "rtl"
  return (
    <div className="am-stack">
      <Direction dir={dir} lang={rtl ? "ar" : "en"} className="am-dir-preview">
        <div className="am-row">
          <small>{rtl ? "المجموعة" : "Collection"}</small>
          <ArrowRight />
        </div>
        <h3 key={dir}>{rtl ? "دراسات جبال الألب" : "Alpine studies"}</h3>
      </Direction>
      <Button kind="quiet" onClick={() => set(rtl ? "ltr" : "rtl")}>
        {rtl ? "Read in English" : "Read in Arabic"}
      </Button>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <ReadingExample initial="ltr" />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Direction” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Left to right · Right to left

## States


Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**Direction** · [documents.tsx](../../apps/v4/components/artifact/documents.tsx)

~~~tsx
{
  dir,
  children,
  ...props
}: Omit<ComponentProps<"div">, "dir"> & { dir: "rtl" | "ltr" }
~~~

## Usage

### When to use

Set dir and lang together so layout and pronunciation follow the selected language.

### When not to use

Avoid reversing child order manually because the direction provider already mirrors directional controls.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease-enter, --ease-fade, --fast, --feedback, --hairline, --hidden, --hover, --ink, --ink-motion, --layer-local, --leading-body, --menu, --motion, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --shift, --space-1, --space-2, --space-3, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, workspace.css

# Dispatch Inbox

## Description

Triage print requests, reply and resolve cases. All activity stays in this preview.

## Examples

[Live example](http://localhost:4000/artifact#dispatch-inbox)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { DispatchInbox } from "./artifact/dispatch"

export default function Example() {
  return (
    <div className="am">
      <DispatchInbox />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Dispatch Inbox” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Support

## States

Initial attributes by example, including nested controls

- **Support** · live=polite, checked=true, checked=false, current=true, pressed=false, pressed=true, disabled

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-type="password"]`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[data-state="off"]`, `[aria-busy="true"]`, `:disabled`, `[aria-current="true"]`, `[data-kind="Reply"]`, `[data-layout="vertical"]`, `[data-error="true"]`, `[data-open="false"]`, `[data-radix-aspect-ratio-wrapper]`.

## Props

**DispatchInbox** · [dispatch.tsx](../../apps/v4/components/artifact/dispatch.tsx)

~~~tsx
{
  view = "Both",
  tickets = initial,
}: {
  view?: "Both" | "Queue" | "Panel"
  tickets?: DispatchTicket[]
}
~~~

## Usage

### When to use

Supply tickets from the intended queue so the request details and reply history stay together.

### When not to use

Avoid promising email delivery from the preview. A reply changes the local conversation.

### Rules

Screens · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `dispatch (min-width:600px)`, `dispatch (max-width:599px)`, `in-app (max-width:23rem)`, `(max-width:320px)`, `(pointer: coarse)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Try each task using the keyboard and mobile preview. Keep focus on the active panel during layout changes and announce completed actions.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --coral, --ease-enter, --ease-exit, --ease-fade, --error, --fast, --feedback, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --fog, --font-sans, --gap-fields, --gap-label, --gap-related, --gap-section, --gray, --hairline, --hover, --indicator-motion, --ink, --ink-motion, --layer-local, --leading-body, --line, --menu, --mono, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --sheet-radius, --space-1, --space-2, --space-3, --space-4, --space-6, --stock, --text-caption, --text-small, --text-title, --touch-input-size, --tracking-body, --tracking-mono, --tracking-tight, --unit, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --float-time, --hairline, --indicator-motion, --ink, --ink-motion, --menu, --paper, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, dispatch.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Dithered Image

## Description

Convert luminance to a one-bit image with ordered dithering.

## Examples

[Live example](http://localhost:4000/artifact#dithered-image)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { DitheredImage, HalftoneImage } from "./artifact/impressions"

const portrait = { src: "/avatars/shadcn.jpg", alt: "Contributor portrait" }

function Exposure({ dither = false }: { dither?: boolean }) {
  const [density, set] = useState(32)
  const Component = dither ? DitheredImage : HalftoneImage
  return (
    <div className="am-stack">
      <Component {...portrait} density={density} />
      <label>
        Resolution
        <input
          type="range"
          min={12}
          max={72}
          value={density}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Exposure dither />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Dithered Image” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Threshold

## States


See the live variants above for behavior.

## Props

**DitheredImage** · [impressions.tsx](../../apps/v4/components/artifact/impressions.tsx)

~~~tsx
props: ImageProps
~~~

**HalftoneImage** · [impressions.tsx](../../apps/v4/components/artifact/impressions.tsx)

~~~tsx
props: ImageProps
~~~

## Usage

### When to use

Check the one-bit rendering at its displayed size and adjust density until the subject stays recognizable.

### When not to use

Avoid using the dithered preview to judge color accuracy because it encodes luminance alone.

### Rules

Print · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Check wrapping at 320px and the containing panel width. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Keep record identifiers in text. Describe meaningful graphics and hide duplicate marks from assistive technology.

## Tokens

--ink, --pattern, --sheet-radius

Motion · No direct timing variables indexed. Check nested controls and script-driven feedback. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · print.css

# Dock Navigation

## Description

Use a compact icon dock to switch workspace sections.

## Examples

[Live example](http://localhost:4000/artifact#dock-navigation)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Bell, Columns3, Folder, LayoutGrid } from "lucide-react"

import {
  DockNavigation,
  MobileNavigation,
  ResponsiveSidebar,
  StatusBar,
} from "./artifact/workspace"

const sections = [
  { id: "overview", label: "Overview", icon: <LayoutGrid /> },
  { id: "board", label: "Queue", icon: <Columns3 /> },
  { id: "files", label: "Files", icon: <Folder /> },
  { id: "inbox", label: "Inbox", icon: <Bell /> },
]

function Navigate({
  mode,
  collapsed = false,
}: {
  mode: "sidebar" | "dock" | "mobile"
  collapsed?: boolean
}) {
  const [current, onNavigate] = useState("overview")
  const nav = { items: sections, current, onNavigate }
  return (
    <div className="am-stack">
      {mode === "sidebar" ? (
        <ResponsiveSidebar {...nav} defaultCollapsed={collapsed} />
      ) : mode === "dock" ? (
        <DockNavigation {...nav} />
      ) : (
        <MobileNavigation {...nav} />
      )}
      <StatusBar
        tone="info"
        status={sections.find((x) => x.id === current)!.label}
      />
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Navigate mode="dock" />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Dock Navigation” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Sections

## States

Initial attributes by example, including nested controls

- **Sections** · current=page

Related selectors include `[data-collapsed="true"]`, `[data-collapsed="false"]`, `[aria-pressed]`, `[data-tone="warning"]`, `[data-tone="info"]`, `[data-tone="error"]`.

## Props

**DockNavigation** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
props: NavigationProps
~~~

**MobileNavigation** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
props: NavigationProps
~~~

**ResponsiveSidebar** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
{
  defaultCollapsed = false,
  ...props
}: NavigationProps & { defaultCollapsed?: boolean }
~~~

**StatusBar** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
{
  status,
  tone = "success",
  children,
}: {
  status: string
  tone?: "success" | "warning" | "error" | "info"
  children?: ReactNode
}
~~~

## Usage

### When to use

Give each icon a destination label so keyboard and screen reader users can identify each section.

### When not to use

Avoid mixing one-time actions into the dock because its active indicator represents a destination.

### Rules

Navigation · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `am-rail (max-width: 7rem)`, `am-workspace (max-width:34rem)`, `(pointer: coarse)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Give each navigation landmark a distinct name. Mark the current destination and keep focus visible when layouts collapse.

## Tokens

--control-gap, --control-height, --control-large, --control-pad, --control-radius, --ease-enter, --error, --fog, --gap-label, --gap-related, --gray, --hover, --info, --ink-motion, --menu-shadow, --nav-height, --on-primary, --paper, --press, --pressed, --primary, --sheet-radius, --space-1, --space-12, --space-2, --space-3, --success, --text-caption, --text-small, --warning

Motion · Related transition and animation variables include --control-pad, --ease-enter, --ink-motion, --press, --space-1. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · control-motion.css, navigation-motion.css, workspace.css

# Donut Chart

## Description

Select a ring segment or legend entry to isolate its share. Activate it again to restore the total.

## Examples

[Live example](http://localhost:4000/artifact#donut-chart)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { DonutChart, type EditionDay } from "./artifact/insights"

const ledger = [
  [96, 31, 44, 4, 12, 7],
  [112, 39, 0, 0, 21, 16],
  [87, 27, 61, 4, 40, 30],
  [113, 33, 40, 6, 15, 11],
  [94, 22, 92, 7, 36, 21],
  [58, 17, 0, 0, 81, 37],
  [75, 23, 14, 1, 82, 54],
  [72, 27, 64, 5, 10, 7],
  [105, 51, 41, 2, 19, 11],
  [131, 64, 0, 0, 25, 10],
  [135, 47, 100, 11, 42, 30],
  [179, 64, 64, 4, 60, 27],
  [109, 35, 0, 0, 68, 39],
  [80, 28, 34, 2, 60, 38],
  [85, 33, 155, 9, 30, 26],
  [64, 20, 140, 8, 17, 12],
  [106, 29, 134, 9, 39, 31],
  [130, 42, 98, 3, 31, 22],
  [100, 30, 196, 12, 51, 31],
  [79, 26, 75, 3, 101, 67],
  [61, 18, 30, 2, 77, 50],
  [112, 46, 96, 5, 9, 4],
  [157, 69, 46, 4, 58, 31],
  [142, 46, 40, 2, 19, 14],
  [164, 56, 98, 8, 41, 23],
  [229, 89, 72, 5, 48, 36],
  [202, 67, 12, 2, 167, 80],
  [137, 60, 24, 1, 119, 60],
]

const days: EditionDay[] = ledger.map(([a, b, c, d, e, f], index) => ({
  date: String(index + 1).padStart(2, "0") + " Nov",
  channels: {
    Online: { copies: a, orders: b },
    Retail: { copies: c, orders: d },
    Studio: { copies: e, orders: f },
  },
}))

const rankings = Object.keys(days[0].channels).map((label) => ({
  label,
  before: days.slice(14, 21).reduce((n, d) => n + d.channels[label].copies, 0),
  after: days.slice(21).reduce((n, d) => n + d.channels[label].copies, 0),
}))

const mix = rankings.map(({ label, after }) => ({ label, value: after }))

export default function Example() {
  return (
    <div className="am">
      <DonutChart label="Copies" items={mix} />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Donut Chart” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Distribution

## States

Initial attributes by example, including nested controls

- **Distribution** · pressed=false

Related selectors include `[data-active]`, `[data-active="true"]`, `[data-muted="true"]`, `[aria-pressed="true"]`, `[aria-hidden]`.

## Props

**DonutChart** · [insights.tsx](../../apps/v4/components/artifact/insights.tsx)

~~~tsx
props: SeriesProps
~~~

## Usage

### When to use

Supply nonnegative shares in one unit so the central total has a clear meaning.

### When not to use

Avoid hiding the legend because it provides a second way to select a narrow segment.

### Rules

Motion lab · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `in-share (min-width:24rem)`, `in-app (max-width:23rem)`, `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Check keyboard operation, the reduced-motion setting and clear text equivalents for graphics. Keep every drag action available without a pointer.

## Tokens

--arrival, --control-height, --control-radius, --disabled, --ease, --ease-enter, --fast, --gap-fields, --gap-label, --gap-related, --gray, --hairline, --hover, --ink, --ink-motion, --line, --menu, --motion, --number-font, --numeric, --pressed, --secondary, --shift, --space-1, --space-2, --space-4, --text-small, --text-title, --tracking-tight, --weight-bold, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease, --ease-enter, --fast, --ink-motion, --menu, --motion. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · insights.css, interactions.css

# Dot Matrix

## Description

Encode a row-major array of normalized samples with dot size.

## Examples

[Live example](http://localhost:4000/artifact#dot-matrix)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { DotMatrix } from "./artifact/impressions"

function FieldMark() {
  return (
    <DotMatrix
      columns={22}
      label="Phase map"
      values={Array.from({ length: 484 }, (_, i) => {
        const x = i % 22,
          y = Math.floor(i / 22)
        return Math.max(
          0,
          ...[
            [6, 2, 9],
            [3, 13, 2.5],
            [8, 14, 2.8],
            [17, 9, 1.8],
            [18, 2, 1.5],
            [1, 17, 1.6],
          ].map(([a, b, r]) => Math.min(1, r + 0.7 - Math.hypot(x - a, y - b)))
        )
      })}
    />
  )
}

export default function Example() {
  return (
    <div className="am">
      <FieldMark />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Dot Matrix” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Signature

## States


See the live variants above for behavior.

## Props

**DotMatrix** · [impressions.tsx](../../apps/v4/components/artifact/impressions.tsx)

~~~tsx
{
  values,
  label,
  columns = 12,
}: {
  values: number[]
  label: string
  columns?: number
}
~~~

## Usage

### When to use

Flatten samples row by row and set columns to the source width so dots line up with their neighbors.

### When not to use

Avoid passing raw byte values. Normalize them to the zero-to-one range to preserve differences in dot size.

### Rules

Print · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Check wrapping at 320px and the containing panel width. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Keep record identifiers in text. Describe meaningful graphics and hide duplicate marks from assistive technology.

## Tokens

--ease-enter, --motion, --pattern, --unit

Motion · Related transition and animation variables include --ease-enter, --motion. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · collection-motion.css, print.css, studio.css

# Drawer

## Description

Adjust the export format or print marks in a bottom drawer. Select Done or drag the handle to dismiss.

## Examples

[Live example](http://localhost:4000/artifact#drawer)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Button, Lever, Radios } from "./artifact/controls"

import { Drawer } from "./artifact/layers"

function ExportDrawer({ details = false }: { details?: boolean }) {
  const [format, choose] = useState("PDF")
  const [marks, set] = useState(true)
  return (
    <div className="am-stack">
      <div className="am-row">
        <small>Export</small>
        <small>{marks ? "With marks" : "No marks"}</small>
      </div>
      <h3>{format}</h3>
      <Drawer
        title={details ? "Print marks" : "Export format"}
        trigger={<Button kind="quiet">Open drawer</Button>}
      >
        <div className="am-stack">
          <small>Output / {format}</small>
          <Radios
            label="Format"
            items={["PDF", "SVG", "PNG"]}
            value={format}
            onValueChange={choose}
          />
          <p aria-live="polite">
            {
              {
                PDF: "Preserve the original page size and type for print.",
                SVG: "Keep paths editable for vector production.",
                PNG: "Render a flat image for screen review.",
              }[format]
            }
          </p>
          <label className="am-row">
            Crop marks <Lever checked={marks} onCheckedChange={set} />
          </label>
          {details && (
            <label className="am-row">
              Registration marks <Lever defaultChecked />
            </label>
          )}
        </div>
      </Drawer>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <ExportDrawer />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Drawer” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Format · Marks

## States

Initial attributes by example, including nested controls

- **Format** · haspopup=dialog, expanded=false
- **Marks** · haspopup=dialog, expanded=false

Related selectors include `[data-layout="compact"]`, `[data-state="checked"]`, `[data-choice]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-state="unchecked"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `[data-vaul-handle]`, `[data-radix-scroll-area-viewport]`, `[aria-checked="true"]`, `[data-palette]`, `[data-expandable]`, `[data-vaul-drawer]`, `[data-state="closed"]`, `[data-state]`, `[data-vaul-drawer-direction]`, `[data-vaul-overlay]`, `:disabled`, `[data-plate="21"]`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**Lever** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  size,
  onClick,
  ...props
}: ComponentProps<typeof Switch.Root> & { size?: ControlSize }
~~~

**Radios** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  size,
  label,
  items,
  disabledItems,
  ...props
}: NamedChoice
~~~

**Drawer** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{ title, children, trigger }: Surface
~~~

## Usage

### When to use

Keep short settings together and leave Done reachable so users can dismiss the drawer without dragging.

### When not to use

Avoid relying on the handle as the only exit because keyboard users cannot perform the drag gesture.

### Rules

Overlays · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(pointer: coarse)`, `(max-width: 700px)`, `(max-width:320px)`, `(max-width: 900px)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Name the surface from its heading. Verify Escape dismissal and focus return to the opener at every preview width.

## Tokens

--accent, --acid, --arrival, --border, --calendar-width, --card-pad, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-medium, --control-pad, --control-radius, --control-small, --coral, --cycle, --density, --disabled, --dot, --drawer-width, --ease, --ease-edge, --ease-enter, --ease-exit, --ease-fade, --ease-move, --edge-time, --enter-scale, --error, --exit-time, --fast, --feedback, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --fog, --font-heading, --font-sans, --form-width, --gap-fields, --gap-group, --gap-label, --gap-related, --gap-section, --gray, --green, --grow-delay, --hairline, --handle-press, --hidden, --hover, --icon, --icon-small, --indicator, --indicator-motion, --info, --ink, --ink-motion, --ink-time, --inset-nested, --label-drop, --label-opacity, --label-time, --layer-alpha, --layer-ease, --layer-local, --layer-offset, --layer-panel, --layer-popover, --layer-scale, --layer-time, --layer-toast, --layer-veil, --layout-gap, --leading-body, --leading-display, --leading-tight, --leave-time, --lever-height, --lever-inset, --lift, --lilac, --line, --mark-large, --mark-medium, --mark-small, --menu, --menu-shadow, --mint, --mono, --motion, --motion-strength, --nav-height, --number-font, --numeric, --olive, --on-accent, --on-primary, --orange, --origin, --pad-x, --pad-y, --panel-time, --paper, --pattern, --pitch, --popup-gutter, --popup-width, --presence-buffer, --press, --pressed, --primary, --print-ink, --quiet, --red, --reduced-motion, --release, --rest, --rose, --rule, --scrim, --scroll-mark, --scroll-size, --scroll-thumb, --scroll-track, --secondary, --selected, --shade, --shadow, --sheet-radius, --shift, --slow, --space-1, --space-10, --space-12, --space-14, --space-16, --space-2, --space-20, --space-24, --space-3, --space-35, --space-4, --space-5, --space-6, --space-7, --space-8, --space-9, --stagger, --stock, --stroke, --success, --text-body, --text-caption, --text-display, --text-heading, --text-hero, --text-large, --text-lead, --text-masthead, --text-micro, --text-number, --text-regular, --text-small, --text-title, --touch-input-size, --tracking-body, --tracking-display, --tracking-mono, --tracking-tight, --tree-indent, --unit, --warning, --weight-bold, --weight-medium, --weight-normal

Motion · Related transition and animation variables include --arrival, --ease-edge, --ease-enter, --ease-exit, --ease-fade, --ease-move, --fast, --feedback, --float-time, --grow-delay, --ink-motion, --ink-time, --layer-ease, --layer-time, --leave-time, --menu, --panel-time, --presence-buffer, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, motion.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, surface-motion.css, tokens.css, workspace.css

# Dynamic Form Builder

## Description

Add, reorder and configure fields. Preview the resulting schema and inspect submitted values.

## Examples

[Live example](http://localhost:4000/artifact#dynamic-form-builder)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { DynamicFormBuilder } from "./artifact/advanced-forms"

function Builder() {
  const [result, setResult] = useState("")
  return (
    <div className="am-stack">
      <DynamicFormBuilder
        defaultValue={[
          {
            name: "title",
            label: "Edition title",
            type: "text",
            required: true,
          },
        ]}
        onValueChange={() => setResult("")}
        submitLabel="Read values"
        onSubmit={(data) => setResult(JSON.stringify(Object.fromEntries(data)))}
      />
      {result && <output>{result}</output>}
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Builder />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Dynamic Form Builder” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Editor

## States

Initial attributes by example, including nested controls

- **Editor** · required, selected, checked, disabled

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-type="password"]`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[aria-expanded="true"]`, `[data-layout="vertical"]`, `[data-error="true"]`, `[data-open="false"]`, `:disabled`.

## Props

**DynamicFormBuilder** · [advanced-forms.tsx](../../apps/v4/components/artifact/advanced-forms.tsx)

~~~tsx
{
  size,
  editable = true,
  onSubmit,
  submitLabel = "Submit",
  ...binding
}: Binding<DynamicField[]> & {
  size?: ControlSize
  editable?: boolean
  onSubmit?: (data: FormData) => void
  submitLabel?: string
}
~~~

## Usage

### When to use

Give every field a stable name so reordering the schema preserves the meaning of submitted values.

### When not to use

Avoid deriving field names from positions because moving a question would change its submission key.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(pointer: fine)`, `(max-width:320px)`, `(pointer: coarse)`, `am-lane (min-width:12rem) and (max-width:16rem)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Associate each field with a visible label. Link validation feedback with aria-describedby and test keyboard-only entry.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --disabled, --ease-enter, --ease-exit, --ease-fade, --error, --fast, --feedback, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --font-sans, --gap-fields, --gap-label, --gray, --hairline, --hidden, --hover, --ink, --ink-motion, --layer-local, --leading-body, --line, --menu, --menu-shadow, --motion, --motion-strength, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rest, --rose, --rule, --secondary, --selected, --sheet-radius, --shift, --space-1, --space-2, --space-3, --space-6, --text-caption, --text-small, --touch-input-size, --tracking-body, --tracking-mono, --unit, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --float-time, --ink-motion, --menu, --motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, workspace.css

# Edition Analytics

## Description

Explore the November print ledger. Choose copies or orders, filter by channel and period, inspect daily records and export the filtered CSV.

## Examples

[Live example](http://localhost:4000/artifact#edition-analytics)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { EditionAnalytics, type EditionDay } from "./artifact/insights"

const ledger = [
  [96, 31, 44, 4, 12, 7],
  [112, 39, 0, 0, 21, 16],
  [87, 27, 61, 4, 40, 30],
  [113, 33, 40, 6, 15, 11],
  [94, 22, 92, 7, 36, 21],
  [58, 17, 0, 0, 81, 37],
  [75, 23, 14, 1, 82, 54],
  [72, 27, 64, 5, 10, 7],
  [105, 51, 41, 2, 19, 11],
  [131, 64, 0, 0, 25, 10],
  [135, 47, 100, 11, 42, 30],
  [179, 64, 64, 4, 60, 27],
  [109, 35, 0, 0, 68, 39],
  [80, 28, 34, 2, 60, 38],
  [85, 33, 155, 9, 30, 26],
  [64, 20, 140, 8, 17, 12],
  [106, 29, 134, 9, 39, 31],
  [130, 42, 98, 3, 31, 22],
  [100, 30, 196, 12, 51, 31],
  [79, 26, 75, 3, 101, 67],
  [61, 18, 30, 2, 77, 50],
  [112, 46, 96, 5, 9, 4],
  [157, 69, 46, 4, 58, 31],
  [142, 46, 40, 2, 19, 14],
  [164, 56, 98, 8, 41, 23],
  [229, 89, 72, 5, 48, 36],
  [202, 67, 12, 2, 167, 80],
  [137, 60, 24, 1, 119, 60],
]

const days: EditionDay[] = ledger.map(([a, b, c, d, e, f], index) => ({
  date: String(index + 1).padStart(2, "0") + " Nov",
  channels: {
    Online: { copies: a, orders: b },
    Retail: { copies: c, orders: d },
    Studio: { copies: e, orders: f },
  },
}))

export default function Example() {
  return (
    <div className="am">
      <EditionAnalytics title="Edition analytics" days={days} />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Edition Analytics” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

November ledger

## States

Initial attributes by example, including nested controls

- **November ledger** · checked=true, checked=false, pressed=true, pressed=false

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[data-state="off"]`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-sign="1"]`, `[data-on="true"]`, `[data-endpoint]`, `[data-active]`, `[data-active="true"]`, `[data-muted="true"]`, `[data-selected="true"]`, `[aria-hidden]`, `[data-open="false"]`, `:disabled`, `[data-radix-aspect-ratio-wrapper]`.

## Props

**EditionAnalytics** · [insights.tsx](../../apps/v4/components/artifact/insights.tsx)

~~~tsx
{
  title,
  days,
}: {
  title: string
  days: readonly EditionDay[]
}
~~~

## Usage

### When to use

Supply days in chronological order so the initial window shows the latest observations.

### When not to use

Avoid treating a filtered CSV as the full ledger because the active interval and channel narrow the export.

### Rules

Screens · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `in-share (min-width:24rem)`, `in-app (min-width:43rem)`, `in-app (max-width:23rem)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Try each task using the keyboard and mobile preview. Keep focus on the active panel during layout changes and announce completed actions.

## Tokens

--arrival, --card-pad, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --control-small, --coral, --cycle, --disabled, --ease, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --float-time, --fog, --gap-fields, --gap-group, --gap-label, --gap-related, --gray, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --leading-tight, --line, --mark-medium, --menu, --mono, --motion, --number-font, --numeric, --on-primary, --pad-y, --paper, --pattern, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --shadow, --sheet-radius, --shift, --space-1, --space-2, --space-3, --space-4, --space-5, --space-6, --success, --text-caption, --text-display, --text-heading, --text-large, --text-lead, --text-small, --text-title, --tracking-body, --tracking-display, --tracking-tight, --weight-bold, --weight-medium

Motion · Related transition and animation variables include --arrival, --cycle, --ease, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --float-time, --ink-motion, --menu, --motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Edition Configurator

## Description

Inspect the print, select a paper and size and change quantity to update pricing before adding a line to the bag.

## Examples

[Live example](http://localhost:4000/artifact#edition-configurator)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Button } from "./artifact/controls"

import {
  EditionConfigurator,
  type EditionLine,
  type EditionProduct,
} from "./artifact/editions"

const prints: EditionProduct[] = [
  {
    id: "P / 01",
    title: "Alpine Index",
    artist: "S. Imai",
    scene: 0,
    price: 4200,
  },
  {
    id: "P / 02",
    title: "Refraction",
    artist: "M. Klein",
    scene: 2,
    price: 3200,
  },
  { id: "P / 03", title: "Current", artist: "L. Hart", scene: 1, price: 3800 },
]

function ConfigureDemo() {
  const [line, add] = useState<EditionLine>()
  return line ? (
    <div className="am-stack">
      <strong>Added to bag</strong>
      <p>
        {line.quantity} × {line.product.title} · {line.format} / {line.paper}
      </p>
      <Button kind="quiet" onClick={() => add(undefined)}>
        Remove and configure again
      </Button>
    </div>
  ) : (
    <EditionConfigurator product={prints[1]} onAdd={add} />
  )
}

export default function Example() {
  return (
    <div className="am">
      <ConfigureDemo />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Edition Configurator” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Proof

## States

Initial attributes by example, including nested controls

- **Proof** · pressed=false, checked, selected, disabled

Related selectors include `[data-layout="compact"]`, `[data-dark="true"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[aria-expanded="true"]`, `[data-scene="0"]`, `:checked`, `[data-layout="vertical"]`, `[aria-hidden]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**EditionConfigurator** · [editions.tsx](../../apps/v4/components/artifact/editions.tsx)

~~~tsx
{
  product,
  onAdd,
}: {
  product: EditionProduct
  onAdd: (line: EditionLine) => void
}
~~~

## Usage

### When to use

Add the configured line received by onAdd so the selected paper, size and quantity reach the bag.

### When not to use

Avoid rebuilding the line from product defaults because that discards the chosen configuration.

### Rules

Blocks · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(pointer: fine)`, `(min-width:42em)`, `(max-width:23em)`, `(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)`, `am-lane (min-width:12rem) and (max-width:16rem)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Use distinct labels when repeating this block. Keep validation and completion feedback next to the control that triggered it.

## Tokens

--compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --coral, --ease, --ease-enter, --ease-exit, --ease-fade, --edition-paper, --error, --fast, --feedback, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --fog, --font-sans, --gap-fields, --gap-group, --gap-label, --gap-related, --gray, --hairline, --hidden, --hover, --ink, --ink-motion, --ink-time, --layer-local, --leading-body, --lilac, --line, --menu, --menu-shadow, --motion, --motion-strength, --number-font, --numeric, --on-primary, --pad-y, --paper, --pattern, --press, --pressed, --primary, --red, --rest, --rose, --rule, --secondary, --selected, --shadow, --sheet-radius, --slow, --space-1, --space-2, --space-3, --success, --text-small, --tracking-body, --tracking-tight, --unit, --weight-medium

Motion · Related transition and animation variables include --ease, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --float-time, --ink-motion, --ink-time, --menu, --motion, --press, --slow. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Edition Proof

## Description

Inspect a sheet with its artwork, print settings and artist mark.

## Examples

[Live example](http://localhost:4000/artifact#edition-proof)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Button } from "./artifact/controls"

import { EditionProof, type FieldSettings } from "./artifact/press"

const studies: FieldSettings[] = [
  { waves: 28, rise: 72, phase: 40, mode: "Peaks" },
  { waves: 20, rise: 84, phase: 55, mode: "Fold" },
  { waves: 32, rise: 72, phase: 7, mode: "Orbit" },
  { waves: 18, rise: 56, phase: 99, mode: "Peaks" },
  { waves: 36, rise: 89, phase: 81, mode: "Orbit" },
]

function Proof() {
  const [at, set] = useState(0)
  return (
    <div className="am-stack">
      <EditionProof
        title="Contours"
        settings={studies[at]}
        mark={{ initials: "PN", strokes: [] }}
      />
      <Button kind="quiet" onClick={() => set((at + 1) % studies.length)}>
        Next proof
      </Button>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Proof />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Edition Proof” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Series

## States


Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**EditionProof** · [press.tsx](../../apps/v4/components/artifact/press.tsx)

~~~tsx
{
  title,
  settings,
  mark,
  onChange,
}: {
  title: string
  settings: FieldSettings
  mark: Mark
  onChange?: (s: FieldSettings) => void
}
~~~

## Usage

### When to use

Render settings and the artist mark from the same revision so the proof identifies the shown work.

### When not to use

Avoid reusing a previous edition’s initials when switching sheets because that misattributes the proof.

### Rules

Blocks · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `pressroom (max-width:340px)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Use distinct labels when repeating this block. Keep validation and completion feedback next to the control that triggered it.

## Tokens

--arrival, --card-pad, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --disabled, --ease-enter, --ease-fade, --fast, --feedback, --gap-label, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --line, --menu, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --shadow, --sheet-radius, --space-1, --space-2, --text-heading, --text-large, --tracking-body, --tracking-tight, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, press.css, print.css, showcase.css, studio.css, workspace.css

# Edition Shop

## Description

Search a print collection, inspect a proof at three times its size, configure a run and confirm a simulated order.

## Examples

[Live example](http://localhost:4000/artifact#edition-shop)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { EditionShop, type EditionProduct } from "./artifact/editions"

const prints: EditionProduct[] = [
  {
    id: "P / 01",
    title: "Alpine Index",
    artist: "S. Imai",
    scene: 0,
    price: 4200,
  },
  {
    id: "P / 02",
    title: "Refraction",
    artist: "M. Klein",
    scene: 2,
    price: 3200,
  },
  { id: "P / 03", title: "Current", artist: "L. Hart", scene: 1, price: 3800 },
]

export default function Example() {
  return (
    <div className="am">
      <EditionShop products={prints} />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Edition Shop” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Offset Press

## States

Initial attributes by example, including nested controls

- **Offset Press** · current=page, selected

Related selectors include `[data-layout="compact"]`, `[data-dark="true"]`, `:hover`, `[data-type="password"]`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[aria-expanded="true"]`, `[aria-current="page"]`, `[data-scene="0"]`, `[data-layout="vertical"]`, `[data-error="true"]`, `[aria-hidden]`, `[data-open="false"]`, `:disabled`.

## Props

**EditionShop** · [editions.tsx](../../apps/v4/components/artifact/editions.tsx)

~~~tsx
{
  products,
  title = "Offset Press",
}: {
  products: readonly EditionProduct[]
  title?: string
}
~~~

## Usage

### When to use

Give each product a distinct identity so shoppers can distinguish similar prints when reviewing the bag.

### When not to use

Avoid issuing a payment receipt from the simulated confirmation because no charge occurs in the preview.

### Rules

Screens · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(pointer: fine)`, `(min-width:42em)`, `(max-width:23em)`, `(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)`, `(max-width:320px)`, `(pointer: coarse)`, `am-lane (min-width:12rem) and (max-width:16rem)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Try each task using the keyboard and mobile preview. Keep focus on the active panel during layout changes and announce completed actions.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --coral, --disabled, --ease, --ease-enter, --ease-exit, --ease-fade, --edition-paper, --error, --fast, --feedback, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --fog, --font-heading, --font-sans, --gap-fields, --gap-group, --gap-label, --gap-related, --gray, --hairline, --hidden, --hover, --ink, --ink-motion, --ink-time, --layer-local, --leading-body, --lilac, --line, --mark-large, --menu, --menu-shadow, --motion, --motion-strength, --number-font, --numeric, --on-primary, --pad-y, --paper, --pattern, --press, --pressed, --primary, --red, --rest, --rose, --rule, --secondary, --selected, --shadow, --sheet-radius, --shift, --slow, --space-1, --space-2, --space-3, --space-4, --space-6, --success, --text-caption, --text-heading, --text-hero, --text-lead, --text-small, --text-title, --touch-input-size, --tracking-body, --tracking-mono, --tracking-tight, --unit, --weight-bold, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --float-time, --ink-motion, --ink-time, --menu, --motion, --press, --slow. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Editorial Empty

## Description

Explain a missing record and offer the next action.

## Examples

[Live example](http://localhost:4000/artifact#editorial-empty)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Button } from "./artifact/controls"

import { EditorialEmpty } from "./artifact/impressions"

function Library() {
  const [empty, set] = useState(true)
  return empty ? (
    <EditorialEmpty
      title="No editions"
      message="Add a first proof to the index."
    >
      <Button onClick={() => set(false)}>Add proof</Button>
    </EditorialEmpty>
  ) : (
    <div className="am-row">
      Proof 01
      <Button kind="quiet" onClick={() => set(true)}>
        Remove
      </Button>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Library />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Editorial Empty” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Archive

## States


Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**EditorialEmpty** · [impressions.tsx](../../apps/v4/components/artifact/impressions.tsx)

~~~tsx
{
  title,
  message,
  children,
}: {
  title: string
  message: string
  children?: ReactNode
}
~~~

## Usage

### When to use

Name the missing record and offer a concrete first action so a new collection has an obvious starting point.

### When not to use

Avoid using a first-run invitation during loading because existing records may still arrive.

### Rules

Print · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Keep record identifiers in text. Describe meaningful graphics and hide duplicate marks from assistive technology.

## Tokens

--compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease-enter, --ease-fade, --fast, --feedback, --gap-related, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --menu, --motion, --on-primary, --pad-y, --paper, --pattern, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --space-1, --space-12, --space-2, --tracking-body, --unit, --weight-medium

Motion · Related transition and animation variables include --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, workspace.css

# Empty

## Description

An empty register offers a first action. A failed load marks the missing plate and offers recovery.

## Examples

[Live example](http://localhost:4000/artifact#empty)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Button } from "./artifact/controls"

import { Print } from "./artifact/graphics"

import { Empty } from "./artifact/plates"

function Vacant({ error = false }: { error?: boolean }) {
  const [ready, set] = useState(false)
  return ready ? (
    <div className="am-stack">
      <Print />
      <Button kind="quiet" onClick={() => set(false)}>
        Clear plate
      </Button>
    </div>
  ) : (
    <Empty title={error ? "Print unavailable" : "No plates yet"} error={error}>
      <p>
        {error
          ? "The last export is unavailable. Reload the proof."
          : "Add a proof to the print archive."}
      </p>
      <Button kind="quiet" onClick={() => set(true)}>
        {error ? "Retry" : "Add proof"}
      </Button>
    </Empty>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Vacant />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Empty” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Archive · Error

## States


Related selectors include `[data-layout="compact"]`, `[data-dark="true"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-scene="0"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**Print** · [graphics.tsx](../../apps/v4/components/artifact/graphics.tsx)

~~~tsx
{ scene = 0 }: { scene?: number }
~~~

**Empty** · [plates.tsx](../../apps/v4/components/artifact/plates.tsx)

~~~tsx
{
  title,
  children,
  error = false,
}: {
  title: string
  children: ReactNode
  error?: boolean
}
~~~

## Usage

### When to use

Pair the error state with a retry action so users can recover from a failed load.

### When not to use

Avoid suggesting that users create their first plate after a failed fetch because the register may already contain plates.

### Rules

Feedback · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Announce updates with a polite live region. Avoid stealing focus for background work or relying on pigment alone.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease, --ease-enter, --ease-fade, --error, --fast, --feedback, --gap-fields, --gap-group, --hairline, --hover, --icon-small, --ink, --ink-motion, --layer-local, --leading-body, --lilac, --menu, --motion, --motion-strength, --on-primary, --pad-y, --paper, --pattern, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --slow, --space-1, --space-2, --space-3, --space-4, --space-6, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease, --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --motion, --press, --slow. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Expandable Search

## Description

Open a search field in a compact toolbar. Escape clears the query and returns focus.

## Examples

[Live example](http://localhost:4000/artifact#expandable-search)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Button } from "./artifact/controls"

import { Print } from "./artifact/graphics"

import { EmptyState, ExpandableSearch } from "./artifact/interactions"

const plates = ["Ridge line", "Interference", "Orbit"].map((title, i) => ({
  title,
  id: String(i),
  subtitle: "P / 0" + (i + 1),
  art: <Print scene={i} />,
}))

function SearchDemo() {
  const [query, set] = useState("")
  const result = plates.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase())
  )
  return (
    <div className="am-stack">
      <small>Find a plate</small>
      <ExpandableSearch label="Search plates" value={query} onChange={set} />
      {result.map((p) => (
        <div key={p.id} className="am-row am-ix-entry">
          {p.title}
          <small>{p.subtitle}</small>
        </div>
      ))}
      {!result.length && (
        <EmptyState
          title="No matching plates"
          kind="search"
          description="Try a different title."
          action={<Button onClick={() => set("")}>Clear search</Button>}
        />
      )}
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <SearchDemo />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Expandable Search” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Index

## States

Initial attributes by example, including nested controls

- **Index** · expanded=false

Related selectors include `[data-layout="compact"]`, `[data-dark="true"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-scene="0"]`, `[data-layout="vertical"]`, `[data-open="true"]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**Print** · [graphics.tsx](../../apps/v4/components/artifact/graphics.tsx)

~~~tsx
{ scene = 0 }: { scene?: number }
~~~

**EmptyState** · [interactions.tsx](../../apps/v4/components/artifact/interactions.tsx)

~~~tsx
{
  kind = "folder",
  title,
  description,
  action,
  illustration,
  label,
}: {
  kind?: EmptyKind
  title: string
  description: string
  action?: ReactNode
  illustration?: ReactNode
  label?: string
}
~~~

**ExpandableSearch** · [interactions.tsx](../../apps/v4/components/artifact/interactions.tsx)

~~~tsx
{
  value,
  onChange,
  label,
}: {
  value: string
  onChange: (value: string) => void
  label: string
}
~~~

## Usage

### When to use

Use the controlled query to filter results so Escape also restores the complete list.

### When not to use

Avoid keeping a second independent query for the results because the list could remain filtered after the field closes.

### Rules

Interactions · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Keep a visible keyboard alternative to gestures. Test rapid reversals and reduced motion before shipping.

## Tokens

--compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease, --ease-enter, --ease-fade, --fast, --feedback, --fog, --gap-fields, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --lilac, --line, --menu, --motion, --motion-strength, --on-primary, --pad-y, --paper, --pattern, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --slow, --space-1, --space-2, --space-4, --stagger, --text-heading, --text-small, --tracking-body, --tracking-tight, --weight-medium

Motion · Related transition and animation variables include --ease, --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --motion, --press, --slow, --stagger. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Field

## Description

A legend binds a set of related options to its shared instructions. Disable the entire fieldset for a locked record.

## Examples

[Live example](http://localhost:4000/artifact#field)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { RadioGroup } from "./artifact/controls"

import { Field } from "./artifact/forms"

const formats = ["A3", "A4", "A5"]

export default function Example() {
  return (
    <div className="am">
      <Field legend="Sheet size" help="A3 sheets require a wide press.">
        <RadioGroup label="Sheet size" items={formats} defaultValue="A4" />
      </Field>
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Field” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Options · Disabled

## States

Initial attributes by example, including nested controls

- **Options** · checked=false, checked=true, checked
- **Disabled** · disabled, checked=true, checked

Related selectors include `[data-layout="compact"]`, `[data-state="unchecked"]`, `[data-state="indeterminate"]`, `[data-state="checked"]`, `:focus-visible`, `[data-plate="21"]`.

## Props

**RadioGroup** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  size,
  label,
  items,
  disabledItems,
  ...props
}: NamedChoice
~~~

**Field** · [forms.tsx](../../apps/v4/components/artifact/forms.tsx)

~~~tsx
{
  legend,
  help,
  children,
  className = "",
  ...props
}: ComponentProps<"fieldset"> & { legend: ReactNode; help?: ReactNode }
~~~

## Usage

### When to use

Put shared instructions in help and name the choice set in the legend so each option has context.

### When not to use

Avoid disabling only the first choice for a locked record because the remaining choices would still accept changes.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(pointer: coarse)`, `(max-width: 700px)`, `(max-width:320px)`, `(max-width: 900px)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Associate each field with a visible label. Link validation feedback with aria-describedby and test keyboard-only entry.

## Tokens

--acid, --arrival, --control-gap, --control-height, --control-icon, --control-radius, --coral, --ease-enter, --ease-exit, --ease-fade, --enter-scale, --float-time, --focus, --fog, --font-sans, --gap-fields, --gap-group, --gap-label, --gap-related, --gray, --grow-delay, --hairline, --hidden, --indicator, --ink, --leading-body, --mark-large, --menu, --orange, --presence-buffer, --press, --pressed, --rest, --rule, --shift, --space-1, --space-2, --space-3, --space-4, --space-5, --space-6, --text-small, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --float-time, --grow-delay, --menu, --presence-buffer, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, base.css, control-motion.css, documents.css, forms.css, layers.css, motion.css, press.css, print.css, responsive.css, showcase.css, surface-motion.css

# File Upload

## Description

Drop files or open the file chooser. Accepted files are available to the parent form and the selection callback.

## Examples

[Live example](http://localhost:4000/artifact#file-upload)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { FileUpload } from "./artifact/advanced-forms"

function UploadProof() {
  const [size, setSize] = useState(0)
  return (
    <div className="am-stack">
      <FileUpload
        multiple
        accept=".png,.jpg,.pdf"
        maxBytes={5 * 1024 * 1024}
        label="Attach proofs"
        onFilesChange={(files) =>
          setSize(files.reduce((total, file) => total + file.size, 0))
        }
      />
      <output>{size.toLocaleString("en-US")} bytes attached locally</output>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <UploadProof />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “File Upload” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Proofs · Single

## States

Initial attributes by example, including nested controls

- **Proofs** · multiple

Related selectors include `[data-over="true"]`, `:disabled`, `:hover`.

## Props

**FileUpload** · [advanced-forms.tsx](../../apps/v4/components/artifact/advanced-forms.tsx)

~~~tsx
{
  name,
  label,
  size,
  disabled,
  accept = "",
  multiple = false,
  maxBytes,
  onFilesChange,
  required,
}: Control & {
  accept?: string
  multiple?: boolean
  maxBytes?: number
  required?: boolean
  onFilesChange?: (files: File[]) => void
}
~~~

## Usage

### When to use

Set accept and maxBytes to match the destination and handle the accepted files in the parent form.

### When not to use

Avoid showing an upload success message on selection because choosing a file does not transfer it.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Offer keyboard file selection alongside drag and drop. Announce rejected files and validate uploads on the server.

## Tokens

--control-font, --control-gap, --control-height, --control-pad, --disabled, --ease, --ease-enter, --ease-fade, --error, --focus, --gray, --hairline, --hover, --ink-time, --line, --menu, --motion, --motion-strength, --paper, --pitch, --press, --rule, --sheet-radius, --shift, --space-3

Motion · Related transition and animation variables include --ease, --ease-enter, --ease-fade, --ink-time, --menu, --motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-forms.css, collection-motion.css

# Filter Builder

## Description

Combine typed comparisons to narrow the edition register.

## Examples

[Live example](http://localhost:4000/artifact#filter-builder)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { editions, columns } from "./artifact/advanced-data-spec"

import { useState } from "react"

import {
  DescriptionList,
  FilterBuilder,
  matchesFilter,
  SearchToolbar,
  type FilterRule,
} from "./artifact/advanced-data"

function FilterDemo({ search = false }: { search?: boolean }) {
  const [query, setQuery] = useState("")
  const [rules, setRules] = useState<FilterRule[]>(
    search ? [] : [{ field: "copies", op: "gt", value: "100" }]
  )
  const hits = editions.filter(
    (e) =>
      columns.some((c) =>
        String(c.value(e)).toLowerCase().includes(query.toLowerCase())
      ) &&
      rules.every((r) =>
        matchesFilter(columns.find((c) => c.id === r.field)?.value(e), r)
      )
  )
  return (
    <div className="am-stack">
      {search ? (
        <SearchToolbar
          fields={columns}
          rules={rules}
          onRulesChange={setRules}
          query={query}
          onQueryChange={setQuery}
        />
      ) : (
        <FilterBuilder fields={columns} rules={rules} onChange={setRules} />
      )}
      <small role="status">{hits.length} editions</small>
      <DescriptionList
        items={hits.map((e) => ({
          label: e.name,
          value: e.copies + " copies",
        }))}
      />
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <FilterDemo />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Filter Builder” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

All conditions

## States

Initial attributes by example, including nested controls

- **All conditions** · selected

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-type="password"]`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[aria-expanded="true"]`, `[data-layout="vertical"]`, `[data-error="true"]`, `[data-open="false"]`, `:disabled`.

## Props

**DescriptionList** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
{ items }: { items: readonly Pair[] }
~~~

**FilterBuilder** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
{
  fields,
  rules,
  onChange,
}: {
  fields: readonly Option[]
  rules: readonly FilterRule[]
  onChange: (rules: FilterRule[]) => void
}
~~~

**SearchToolbar** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
{
  query,
  onQueryChange,
  fields,
  rules,
  onRulesChange,
  children,
}: {
  query: string
  onQueryChange: (query: string) => void
  fields: readonly Option[]
  rules: readonly FilterRule[]
  onRulesChange: (rules: FilterRule[]) => void
  children?: ReactNode
}
~~~

## Usage

### When to use

Share the rules array with the toolbar and result set so each comparison updates the same view.

### When not to use

Avoid treating a quantity as text because alphabetical comparisons can put 100 before 20.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(pointer: fine)`, `(max-width:320px)`, `(pointer: coarse)`, `am-lane (min-width:12rem) and (max-width:16rem)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --control-small, --ease-enter, --ease-exit, --ease-fade, --error, --fast, --feedback, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --font-sans, --gap-fields, --gap-label, --gap-related, --gray, --hairline, --hidden, --hover, --ink, --ink-motion, --layer-local, --leading-body, --line, --menu, --menu-shadow, --mono, --numeric, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rest, --rose, --rule, --secondary, --selected, --sheet-radius, --space-1, --space-2, --space-3, --space-6, --text-caption, --text-small, --touch-input-size, --tracking-body, --tracking-mono, --unit, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --float-time, --ink-motion, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, workspace.css

# Floating Action Toolbar

## Description

Adjust a print order with arrow keys and a sticky group of actions.

## Examples

[Live example](http://localhost:4000/artifact#floating-action-toolbar)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Minus, Plus, RotateCcw, Star } from "lucide-react"

import { FloatingActionToolbar } from "./artifact/workspace"

function Tools({ start = 1 }: { start?: number }) {
  const [copies, set] = useState(start)
  const [star, toggle] = useState(false)
  return (
    <div className="am-stack">
      <output>
        {star ? "Starred / " : ""}
        {copies} {copies === 1 ? "copy" : "copies"}
      </output>
      <FloatingActionToolbar
        label="Print controls"
        actions={[
          {
            id: "remove",
            label: "Remove copy",
            disabled: copies <= 1,
            icon: <Minus />,
            onClick: () => set(copies - 1),
          },
          {
            id: "add",
            label: "Add copy",
            icon: <Plus />,
            onClick: () => set(copies + 1),
          },
          {
            id: "star",
            label: "Star order",
            icon: <Star />,
            pressed: star,
            onClick: () => toggle(!star),
          },
          {
            id: "reset",
            label: "Reset order",
            icon: <RotateCcw />,
            onClick: () => {
              set(start)
              toggle(false)
            },
          },
        ]}
      />
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Tools />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Floating Action Toolbar” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Minimum · Batch

## States

Initial attributes by example, including nested controls

- **Minimum** · disabled, pressed=false
- **Batch** · pressed=false

See the live variants above for behavior.

## Props

**FloatingActionToolbar** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
{
  actions,
  label = "Selection actions",
}: {
  actions: readonly {
    id: string
    label: string
    icon: ReactNode
    onClick: () => void
    disabled?: boolean
    pressed?: boolean
  }[]
  label?: string
}
~~~

## Usage

### When to use

Label the toolbar by its target and name each action so arrow-key users know what a button changes.

### When not to use

Avoid leaving decrement active at the minimum quantity because another press would produce an invalid order.

### Rules

Navigation · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(pointer: coarse)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Give each navigation landmark a distinct name. Mark the current destination and keep focus visible when layouts collapse.

## Tokens

--control-gap, --control-height, --control-large, --control-pad, --control-radius, --gap-label, --hover, --ink-motion, --layer-local, --menu-shadow, --nav-height, --on-primary, --paper, --primary, --sheet-radius, --space-1, --space-2, --space-3, --text-small

Motion · Related transition and animation variables include --control-pad, --ink-motion, --space-1. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · navigation-motion.css, workspace.css

# Form

## Description

Submit an email and print preferences. Invalid input returns focus to the email field. Drafts stay in this preview.

## Examples

[Live example](http://localhost:4000/artifact#form)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Mail } from "lucide-react"

import { Button, Checkbox, Input, Textarea } from "./artifact/controls"

import { Form, NativeSelect } from "./artifact/forms"

const formats = ["A3", "A4", "A5"]

function ProofForm({ notes = false }: { notes?: boolean }) {
  const [state, set] = useState<"idle" | "error" | "saved">("idle")
  return (
    <Form
      heading={notes ? "Proof notes" : "Print request"}
      folio="Studio / 01"
      noValidate
      onChange={() => set("idle")}
      onSubmit={(e) => {
        e.preventDefault()
        const input = e.currentTarget.elements.namedItem(
          "email"
        ) as HTMLInputElement
        if (!input.validity.valid) {
          set("error")
          input.focus()
          return
        }
        set("saved")
      }}
    >
      <Input
        label="Email address"
        name="email"
        type="email"
        required
        leading={<Mail />}
        placeholder="name@studio.design"
        error={state === "error" ? "Enter a valid email address." : undefined}
      />
      {notes ? (
        <Textarea
          label="Notes"
          name="notes"
          maxLength={120}
          placeholder="Print instructions…"
        />
      ) : (
        <>
          <NativeSelect label="Format" name="format">
            {formats.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </NativeSelect>
          <label>
            <Checkbox name="proof" defaultChecked />
            Include contact sheet
          </label>
        </>
      )}
      <Button type="submit">Save draft</Button>
      {state === "saved" && (
        <output className="am-form-status" data-success="true">
          Draft saved in this preview
        </output>
      )}
    </Form>
  )
}

export default function Example() {
  return (
    <div className="am">
      <ProofForm />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Form” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Request · Notes

## States

Initial attributes by example, including nested controls

- **Request** · required, checked=true, checked
- **Notes** · required

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="unchecked"]`, `[data-state="indeterminate"]`, `[data-type="password"]`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[aria-expanded="true"]`, `[data-layout="vertical"]`, `[data-error="true"]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**Checkbox** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
props: ComponentProps<typeof Checkbox.Root>
~~~

**Input** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  label,
  size,
  leading,
  trailing,
  error,
  ...props
}: Omit<ComponentProps<"input">, "size"> & {
  size?: number | ControlSize
  label: string
  leading?: ReactNode
  trailing?: ReactNode
  error?: string
}
~~~

**Textarea** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  label,
  maxLength = 160,
  ...props
}: ComponentProps<"textarea"> & { label: string }
~~~

**Form** · [forms.tsx](../../apps/v4/components/artifact/forms.tsx)

~~~tsx
{
  heading,
  folio,
  className = "",
  children,
  ...props
}: ComponentProps<"form"> & { heading: ReactNode; folio?: ReactNode }
~~~

**NativeSelect** · [forms.tsx](../../apps/v4/components/artifact/forms.tsx)

~~~tsx
{
  size,
  label,
  className = "",
  children,
  ...props
}: Omit<ComponentProps<"select">, "size"> & {
  size?: ControlSize | number
  label: string
}
~~~

## Usage

### When to use

When using noValidate, provide a useful error and focus the invalid field so users can correct the submission.

### When not to use

Avoid clearing valid fields on a failed submit because the user would have to rebuild the draft.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(pointer: fine)`, `(pointer: coarse)`, `(max-width:320px)`, `am-lane (min-width:12rem) and (max-width:16rem)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Associate each field with a visible label. Link validation feedback with aria-describedby and test keyboard-only entry.

## Tokens

--acid, --arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --coral, --ease-enter, --ease-exit, --ease-fade, --enter-scale, --error, --fast, --feedback, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --font-sans, --gap-fields, --gap-label, --gray, --hairline, --hidden, --hover, --indicator, --ink, --ink-motion, --layer-local, --leading-body, --line, --mark-large, --menu, --menu-shadow, --mono, --number-font, --numeric, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rest, --rose, --rule, --secondary, --selected, --sheet-radius, --shift, --space-1, --space-2, --space-3, --space-6, --text-caption, --text-micro, --text-small, --touch-input-size, --tracking-body, --tracking-mono, --unit, --weight-medium, --weight-normal

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --float-time, --ink-motion, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Graphic Progress

## Description

Show one dot for each completed percent.

## Examples

[Live example](http://localhost:4000/artifact#graphic-progress)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Button } from "./artifact/controls"

import { GraphicProgress } from "./artifact/impressions"

function Monitor() {
  const [n, set] = useState(68)
  return (
    <div className="am-stack">
      <GraphicProgress label="Edition" value={n} />
      <Button onClick={() => set(n === 100 ? 0 : Math.min(100, n + 8))}>
        {n === 100 ? "Restart" : "Print eight"}
      </Button>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Monitor />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Graphic Progress” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Queue

## States


Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `[data-lit="false"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**GraphicProgress** · [impressions.tsx](../../apps/v4/components/artifact/impressions.tsx)

~~~tsx
{
  value,
  label,
}: {
  value: number
  label: string
}
~~~

## Usage

### When to use

Convert completed work to a percentage so each filled dot represents one percentage point.

### When not to use

Avoid supplying a fraction such as 0.75 for 75 percent because the display expects a hundred-point scale.

### Rules

Print · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Keep record identifiers in text. Describe meaningful graphics and hide duplicate marks from assistive technology.

## Tokens

--compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --coral, --ease-enter, --ease-fade, --fast, --feedback, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --menu, --motion, --on-primary, --pad-y, --paper, --pattern, --press, --pressed, --primary, --quiet, --red, --rose, --rule, --secondary, --selected, --space-1, --space-2, --stagger, --tracking-body, --unit, --weight-medium

Motion · Related transition and animation variables include --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --motion, --press, --stagger. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, workspace.css

# Halftone Image

## Description

Sample a same-origin or CORS-enabled image as variable-radius dots.

## Examples

[Live example](http://localhost:4000/artifact#halftone-image)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { DitheredImage, HalftoneImage } from "./artifact/impressions"

const portrait = { src: "/avatars/shadcn.jpg", alt: "Contributor portrait" }

function Exposure({ dither = false }: { dither?: boolean }) {
  const [density, set] = useState(32)
  const Component = dither ? DitheredImage : HalftoneImage
  return (
    <div className="am-stack">
      <Component {...portrait} density={density} />
      <label>
        Resolution
        <input
          type="range"
          min={12}
          max={72}
          value={density}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Exposure />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Halftone Image” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Exposure

## States


See the live variants above for behavior.

## Props

**DitheredImage** · [impressions.tsx](../../apps/v4/components/artifact/impressions.tsx)

~~~tsx
props: ImageProps
~~~

**HalftoneImage** · [impressions.tsx](../../apps/v4/components/artifact/impressions.tsx)

~~~tsx
props: ImageProps
~~~

## Usage

### When to use

Use a same-origin image or a server that permits canvas sampling so the renderer can read pixel values.

### When not to use

Avoid assuming an image can be sampled just because it loads in an image element. Cross-origin restrictions can block pixel access.

### Rules

Print · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Check wrapping at 320px and the containing panel width. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Keep record identifiers in text. Describe meaningful graphics and hide duplicate marks from assistive technology.

## Tokens

--ink, --pattern, --sheet-radius

Motion · No direct timing variables indexed. Check nested controls and script-driven feedback. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · print.css

# Halftone Portrait

## Description

Crop a screened portrait for a profile or access credential.

## Examples

[Live example](http://localhost:4000/artifact#halftone-portrait)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { HalftonePortrait } from "./artifact/impressions"

const portrait = { src: "/avatars/shadcn.jpg", alt: "Contributor portrait" }

export default function Example() {
  return (
    <div className="am">
      <HalftonePortrait {...portrait} />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Halftone Portrait” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Profile

## States


See the live variants above for behavior.

## Props

**HalftonePortrait** · [impressions.tsx](../../apps/v4/components/artifact/impressions.tsx)

~~~tsx
props: ImageProps
~~~

## Usage

### When to use

Choose a portrait with the face inside the crop so the screened image remains recognizable at badge size.

### When not to use

Avoid embedding the person’s name in the photo because cropping and screening can obscure small text.

### Rules

Print · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Check wrapping at 320px and the containing panel width. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Supply a concise alt value or use empty alt text when adjacent content already names the person.

## Tokens

--control-height, --ink, --pattern, --sheet-radius

Motion · No direct timing variables indexed. Check nested controls and script-driven feedback. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · print.css

# Heatmap

## Description

Inspect daily volumes with the pointer or arrow keys.

## Examples

[Live example](http://localhost:4000/artifact#heatmap)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { counts } from "./artifact/advanced-data-spec"

import { Heatmap } from "./artifact/advanced-data"

export default function Example() {
  return (
    <div className="am">
      <Heatmap
        values={[...counts, ...counts.slice().reverse()]}
        labels={counts.concat(counts).map((_, i) => "Nov " + (i + 1))}
        label="Print volume"
      />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Heatmap” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Four weeks

## States

Initial attributes by example, including nested controls

- **Four weeks** · pressed=true, pressed=false

Related selectors include `[aria-pressed="true"]`.

## Props

**Heatmap** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
{
  values,
  label,
  columns = 7,
  labels,
}: {
  values: readonly number[]
  label: string
  columns?: number
  labels?: readonly string[]
}
~~~

## Usage

### When to use

Match each label to the value at the same index so keyboard inspection announces the correct day.

### When not to use

Avoid sorting volumes separately from dates because that would associate observations with the wrong cells.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.

## Tokens

--control-gap, --control-radius, --control-small, --coral, --gap-fields, --gap-label, --primary

Motion · No direct timing variables indexed. Check nested controls and script-driven feedback. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, workspace.css

# Hold To Confirm

## Description

Hold to approve, release early to cancel. Keyboard users can confirm with two presses.

## Examples

[Live example](http://localhost:4000/artifact#hold-to-confirm)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Button } from "./artifact/controls"

import { HoldToConfirm } from "./artifact/interactions"

function Approval() {
  const [approved, set] = useState(false)
  return (
    <div className="am-stack">
      <div className="am-row">
        <strong>Ridge line</strong>
        <small>{approved ? "Approved" : "Proof 03"}</small>
      </div>
      {approved ? (
        <Button kind="quiet" onClick={() => set(false)}>
          Undo approval
        </Button>
      ) : (
        <HoldToConfirm label="Approve proof" onConfirm={() => set(true)} />
      )}
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Approval />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Hold To Confirm” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Approval

## States


Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-held="true"]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**HoldToConfirm** · [interactions.tsx](../../apps/v4/components/artifact/interactions.tsx)

~~~tsx
{
  onConfirm,
  label,
  duration = 900,
  disabled = false,
}: {
  onConfirm: () => void
  label: string
  duration?: number
  disabled?: boolean
}
~~~

## Usage

### When to use

Perform approval inside onConfirm so a short release can still cancel the action.

### When not to use

Avoid handling approval on pointer down because it bypasses the hold interval and keyboard confirmation path.

### Rules

Interactions · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Provide an untimed alternative. Test Enter twice to confirm and Escape to cancel. For irreversible actions, add an explicit confirmation step.

## Tokens

--compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --coral, --ease, --ease-enter, --ease-fade, --fast, --feedback, --hairline, --hold-time, --hover, --ink, --ink-motion, --layer-local, --leading-body, --menu, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --release, --rose, --rule, --secondary, --selected, --space-1, --space-2, --tracking-body, --weight-bold, --weight-medium

Motion · Related transition and animation variables include --ease, --ease-enter, --ease-fade, --fast, --feedback, --hold-time, --ink-motion, --menu, --press, --release. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, workspace.css

# Hover Card

## Description

Hover, focus or tap a contributor to view their engraved identifier and credit.

## Examples

[Live example](http://localhost:4000/artifact#hover-card)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { HoverCard } from "./artifact/layers"

const people = ["Mira Chen", "Ali Soto", "Teo Reed", "Noa Ellis"]

export default function Example() {
  return (
    <div className="am">
      <HoverCard name={people[3]} role="Visual research" seed={3} />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Hover Card” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Research · Print

## States

Initial attributes by example, including nested controls

- **Research** · expanded=false
- **Print** · expanded=false

Related selectors include `[data-ink="1"]`, `[data-ink="2"]`, `[data-ink="3"]`, `[data-size="small"]`, `[data-size="medium"]`, `[data-size="large"]`, `[data-size]`, `[data-plate="21"]`.

## Props

**HoverCard** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{
  name,
  role,
  seed,
}: {
  name: string
  role: string
  seed: number
}
~~~

## Usage

### When to use

Keep the contributor’s name visible and use the card for supplementary credits so the trigger stands on its own.

### When not to use

Avoid putting a required workflow step inside the transient preview because users can dismiss it while moving focus.

### Rules

Overlays · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(max-width: 700px)`, `(max-width:320px)`, `(max-width: 900px)`, `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Name the surface from its heading. Verify Escape dismissal and focus return to the opener at every preview width.

## Tokens

--anchor-width, --arrival, --available-height, --available-width, --calendar-width, --compact-scale, --control-font, --control-gap, --control-height, --control-large, --control-medium, --control-pad, --control-radius, --control-small, --ease-enter, --ease-exit, --ease-fade, --exit-time, --float-time, --fog, --gap-fields, --gap-group, --gap-label, --gap-related, --grow-delay, --hidden, --indicator-motion, --ink, --layer-alpha, --layer-ease, --layer-offset, --layer-popover, --layer-scale, --layer-time, --leave-time, --lilac, --menu, --menu-shadow, --mono, --olive, --paper, --popup-gutter, --popup-limit, --popup-width, --presence-buffer, --radix-popper-available-height, --radix-popper-available-width, --radix-popper-transform-origin, --radix-select-trigger-width, --rest, --rule, --shadow, --sheet-radius, --shift, --space-1, --space-2, --space-3, --space-4, --space-5, --space-6, --stagger, --stock, --text-micro, --text-title, --tracking-mono, --transform-origin, --unit

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --float-time, --grow-delay, --indicator-motion, --layer-ease, --layer-time, --leave-time, --menu, --presence-buffer, --stagger. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · base.css, control-motion.css, documents.css, layers.css, motion.css, press.css, print.css, responsive.css, showcase.css, surface-motion.css

# Inline Editable

## Description

Rename a record in place. Enter saves and Escape discards the draft.

## Examples

[Live example](http://localhost:4000/artifact#inline-editable)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { InlineEditable } from "./artifact/advanced-forms"

export default function Example() {
  return (
    <div className="am">
      <InlineEditable label="Title" defaultValue="Tidewatch" required />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Inline Editable” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Required · Optional

## States


See the live variants above for behavior.

## Props

**InlineEditable** · [advanced-forms.tsx](../../apps/v4/components/artifact/advanced-forms.tsx)

~~~tsx
{
  label,
  size,
  name,
  disabled,
  required,
  ...binding
}: Control & Binding<string> & { required?: boolean }
~~~

## Usage

### When to use

Use required for a record that must retain a title so an empty edit cannot replace it.

### When not to use

Avoid saving every draft keystroke externally because Escape needs to restore the previous value.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Associate each field with a visible label. Link validation feedback with aria-describedby and test keyboard-only entry.

## Tokens

--control-font, --control-gap, --control-height, --control-pad, --control-radius, --disabled, --ease-enter, --ease-fade, --error, --gray, --hairline, --hover, --ink-motion, --line, --menu, --motion, --motion-strength, --paper, --rule, --shift

Motion · Related transition and animation variables include --ease-enter, --ease-fade, --ink-motion, --menu, --motion. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-forms.css, collection-motion.css

# Input Group

## Description

Combine a prefix, input and reset action in one field. The currency example keeps its unit fixed.

## Examples

[Live example](http://localhost:4000/artifact#input-group)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Undo2 } from "lucide-react"

import { Button } from "./artifact/controls"

import { InputGroup } from "./artifact/forms"

function Share() {
  const [value, set] = useState("plate-01")
  return (
    <div className="am-stack">
      <small>Archive reference</small>
      <InputGroup label="Archive path">
        <small>PX /</small>
        <input
          aria-label="Plate identifier"
          maxLength={20}
          value={value}
          onChange={(e) => set(e.target.value)}
        />
        <Button
          kind="icon"
          aria-label="Reset identifier"
          onClick={() => set("plate-01")}
        >
          <Undo2 />
        </Button>
      </InputGroup>
      <output className="am-form-status">
        {value ? "PX / " + value : "Identifier required"}
      </output>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Share />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Input Group” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Identifier · Price · Small

## States


Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-success="true"]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**InputGroup** · [forms.tsx](../../apps/v4/components/artifact/forms.tsx)

~~~tsx
{
  size,
  label,
  children,
  className = "",
  ...props
}: ComponentProps<"div"> & { size?: ControlSize; label: string }
~~~

## Usage

### When to use

Name the editable input and any reset button separately so the group label does not have to explain both controls.

### When not to use

Avoid storing a fixed currency prefix in the editable value because users could delete the unit or submit it twice.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(pointer: coarse)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Associate each field with a visible label. Link validation feedback with aria-describedby and test keyboard-only entry.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease-enter, --ease-fade, --error, --fast, --feedback, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --gray, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --menu, --mono, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --space-1, --space-2, --space-5, --success, --text-micro, --touch-input-size, --tracking-body, --tracking-mono, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-fade, --fast, --feedback, --float-time, --ink-motion, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, responsive.css, showcase.css, studio.css, workspace.css

# Input OTP

## Description

Type or paste a numeric code. The marked digit follows the caret. Completion only updates this local preview.

## Examples

[Live example](http://localhost:4000/artifact#input-otp)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { InputOTP } from "./artifact/controls"

function Registration({ short = false }: { short?: boolean }) {
  const [code, set] = useState("")
  const length = short ? 4 : 6
  return (
    <div className="am-stack">
      <div className="am-row">
        <small>Verification</small>
        <small>
          {code.length}/{length}
        </small>
      </div>
      <InputOTP maxLength={length} value={code} onChange={set} />
      <output className="am-form-status" data-success={code.length === length}>
        {code.length === length
          ? "Code entered"
          : "Enter " + length + " digits"}
      </output>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Registration />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Input OTP” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Six digits · Four digits · Disabled

## States

Initial attributes by example, including nested controls

- **Disabled** · disabled

Related selectors include `[data-active="true"]`, `[data-complete="true"]`, `[data-length="4"]`, `[data-input-otp-container]`, `[aria-invalid="true"]`, `[data-success="true"]`.

## Props

**InputOTP** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  onComplete,
  label = "Verification code",
  maxLength = 6,
  size,
  ...props
}: {
  onComplete?: (code: string) => void
  label?: string
  maxLength?: 4 | 6
  /** Slot height follows the shared control sizes; omit for the ambient
   *  --control-height of the surrounding [data-size] context. */
  size?: "small" | "medium" | "large"
} & Pick<
  ComponentProps<typeof OTPInput>,
  | "name"
  | "value"
  | "onChange"
  | "disabled"
  | "readOnly"
  | "required"
  | "aria-invalid"
  | "aria-describedby"
>
~~~

## Usage

### When to use

Keep the code as a string and match maxLength to the expected digit count so leading zeroes survive paste.

### When not to use

Avoid treating onComplete as successful verification because it only signals that all slots are filled.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Check wrapping at 320px and the containing panel width. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Allow pasting a full code and provide one accessible name for the whole sequence.

## Tokens

--acid, --arrival, --control-height, --control-radius, --ease-enter, --ease-fade, --error, --field-fill, --float-time, --gap-label, --gray, --hairline, --ink-motion, --leading-body, --menu, --mint, --mono, --print-ink, --space-2, --space-3, --space-5, --stagger, --success, --text-micro, --text-title, --tracking-mono, --tracking-tight

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-fade, --float-time, --ink-motion, --menu, --stagger. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · base.css, control-motion.css, forms.css

# Item

## Description

Indexed records support secondary copy and a trailing action. Save any print to update the count.

## Examples

[Live example](http://localhost:4000/artifact#item)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Bookmark, Check } from "lucide-react"

import { Button } from "./artifact/controls"

import { Item } from "./artifact/documents"

function Items({ compact = false }: { compact?: boolean }) {
  const [saved, set] = useState<string[]>([])
  return (
    <div className="am-item-list">
      <div className="am-row">
        <small>Print archive</small>
        <small>{saved.length} saved</small>
      </div>
      {["North face", "Ridge line", "Summit"].map((title, i) => {
        const active = saved.includes(title)
        return (
          <Item
            key={title}
            title={title}
            density={compact ? "compact" : "regular"}
            index={"0" + (i + 1)}
            description={
              compact ? undefined : ["Etching", "Letterpress", "Risograph"][i]
            }
            action={
              <Button
                kind="icon"
                className="am-swap"
                data-confirmed={active}
                aria-label={"Save " + title}
                aria-pressed={active}
                onClick={() =>
                  set(
                    active
                      ? saved.filter((n) => n !== title)
                      : [...saved, title]
                  )
                }
              >
                <Bookmark />
                <Check />
              </Button>
            }
          />
        )
      })}
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Items />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Item” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Regular · Compact

## States

Initial attributes by example, including nested controls

- **Regular** · pressed=false
- **Compact** · pressed=false

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-density="compact"]`, `:focus-within`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**Item** · [documents.tsx](../../apps/v4/components/artifact/documents.tsx)

~~~tsx
{
  index,
  title,
  description,
  action,
  density = "regular",
  className = "",
  ...props
}: Omit<ComponentProps<"div">, "title"> & {
  index?: ReactNode
  title: ReactNode
  description?: ReactNode
  action?: ReactNode
  density?: "regular" | "compact"
}
~~~

## Usage

### When to use

Give the trailing bookmark button a record-specific name so repeated actions can be distinguished in a list.

### When not to use

Avoid wrapping an item with a trailing button in another button because nested interactive controls conflict.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease-enter, --ease-fade, --enter-scale, --fast, --feedback, --focus, --gray, --hairline, --hidden, --hover, --ink, --ink-motion, --layer-local, --leading-body, --line, --menu, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --shift, --space-1, --space-2, --text-body, --text-regular, --text-small, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, workspace.css

# Kanban Board

## Description

Drag a proof into a stage or use the stage selector on touch screens and keyboards.

## Examples

[Live example](http://localhost:4000/artifact#kanban-board)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { KanbanBoard } from "./artifact/workspace"

const stages = [
  { id: "draft", label: "Draft" },
  { id: "proof", label: "Proof" },
  { id: "print", label: "Print" },
]

const jobs = [
  {
    id: "001",
    title: "North pier",
    column: "draft",
    detail: <small>Plate 01 / Cyan</small>,
  },
  {
    id: "002",
    title: "Sea wall",
    column: "proof",
    detail: <small>Plate 02 / Black</small>,
  },
  {
    id: "003",
    title: "Breakwater",
    column: "print",
    detail: <small>Plate 03 / Duotone</small>,
  },
]

function Queue({ initial = jobs }: { initial?: typeof jobs }) {
  const [items, update] = useState(initial)
  return (
    <KanbanBoard
      columns={stages}
      items={items}
      onMove={(id, column) =>
        update((old) =>
          old.map((item) => (item.id === id ? { ...item, column } : item))
        )
      }
    />
  )
}

export default function Example() {
  return (
    <div className="am">
      <Queue />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Kanban Board” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Production · Intake

## States

Initial attributes by example, including nested controls

- **Production** · selected
- **Intake** · selected

Related selectors include `[data-over="true"]`, `[aria-expanded="true"]`, `:active`.

## Props

**KanbanBoard** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
{
  columns,
  items,
  onMove,
  label = "Board",
}: {
  columns: readonly { id: string; label: string }[]
  items: readonly KanbanItem[]
  onMove: (itemId: string, columnId: string) => void
  label?: string
}
~~~

## Usage

### When to use

Update the item’s column by id in onMove so dragging and selecting a stage produce identical results.

### When not to use

Avoid removing the stage selector because it provides a way to move cards without dragging.

### Rules

Navigation · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(pointer: fine)`, `(hover: hover) and (pointer: fine)`, `am-lane (max-width:12rem)`, `(max-width: 700px)`, `(pointer: coarse)`, `am-lane (min-width:12rem) and (max-width:16rem)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Provide an alternative to dragging. Test moving a card using the keyboard and verify its new column.

## Tokens

--compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --ease, --ease-enter, --ease-exit, --ease-fade, --error, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --fog, --font-sans, --gap-fields, --gap-label, --gap-related, --gray, --hairline, --hidden, --hover, --ink, --ink-time, --inset-nested, --leading-body, --menu, --menu-shadow, --pad-y, --paper, --press, --pressed, --rest, --rule, --secondary, --sheet-radius, --space-1, --space-2, --space-3, --text-small, --tracking-body, --unit, --weight-medium

Motion · Related transition and animation variables include --ease, --ease-enter, --ease-exit, --ease-fade, --float-time, --ink-time, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, base.css, collection-motion.css, control-motion.css, editions.css, forms.css, print.css, workspace.css

# Kbd

## Description

Select a plate using the buttons or press the left and right arrow keys with focus inside this panel.

## Examples

[Live example](http://localhost:4000/artifact#kbd)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { type ControlSize } from "./artifact/controls"

import { Kbd } from "./artifact/documents"

function Keys({ ink = false, size }: { ink?: boolean; size?: ControlSize }) {
  const [page, set] = useState(1)
  return (
    <div
      className="am-stack"
      role="group"
      aria-label="Plate navigation"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault()
          set((page) =>
            Math.max(1, Math.min(9, page + (e.key === "ArrowLeft" ? -1 : 1)))
          )
        }
      }}
    >
      <h3 aria-live="polite">Plate 0{page}</h3>
      {["Previous", "Next"].map((label, i) => (
        <button
          type="button"
          className="am-flex am-key-demo"
          key={label}
          aria-keyshortcuts={i ? "ArrowRight" : "ArrowLeft"}
          disabled={i ? page === 9 : page === 1}
          onClick={() => set(page + (i ? 1 : -1))}
        >
          {label}
          <Kbd size={size} variant={ink ? "ink" : "default"}>
            {i ? "→" : "←"}
          </Kbd>
        </button>
      ))}
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Keys />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Kbd” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Paper · Ink · Small · Large

## States

Initial attributes by example, including nested controls

- **Paper** · live=polite, disabled
- **Ink** · live=polite, disabled
- **Small** · live=polite, disabled
- **Large** · live=polite, disabled

Related selectors include `[data-variant="ink"]`, `:active`, `:focus-visible`, `:hover`, `[data-plate="21"]`.

## Props

**Kbd** · [documents.tsx](../../apps/v4/components/artifact/documents.tsx)

~~~tsx
{
  size,
  variant = "default",
  className = "",
  ...props
}: ComponentProps<"kbd"> & {
  size?: ControlSize
  variant?: "default" | "ink"
}
~~~

## Usage

### When to use

Show the actual key combination beside the action and implement its handler in the intended focus scope.

### When not to use

Avoid relying on the keycap to register a shortcut because it only renders the key label.

### Rules

Actions · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width: 700px)`, `(max-width:320px)`, `(max-width: 900px)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Use a verb for the accessible name. Check Enter and Space activation, visible focus and the disabled state.

## Tokens

--arrival, --control-font, --control-gap, --control-height, --control-radius, --ease, --ease-enter, --ease-fade, --fast, --field-fill, --float-time, --fog, --gap-fields, --gap-group, --gap-label, --gap-related, --grow-delay, --hairline, --hidden, --hover, --ink, --leading-tight, --menu, --mono, --paper, --presence-buffer, --shift, --space-1, --space-2, --space-3, --space-4, --space-5, --space-6, --tracking-mono, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease, --ease-enter, --ease-fade, --fast, --float-time, --grow-delay, --menu, --presence-buffer. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · base.css, documents.css, layers.css, motion.css, press.css, print.css, responsive.css, showcase.css, surface-motion.css

# Key Value Panel

## Description

Group record attributes under a single identity.

## Examples

[Live example](http://localhost:4000/artifact#key-value-panel)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { info } from "./artifact/advanced-data-spec"

import { KeyValuePanel } from "./artifact/advanced-data"

export default function Example() {
  return (
    <div className="am">
      <KeyValuePanel title="Tidewatch" items={info} />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Key Value Panel” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Instrument

## States


See the live variants above for behavior.

## Props

**KeyValuePanel** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
{
  title,
  items,
  actions,
}: {
  title: string
  items: readonly Pair[]
  actions?: ReactNode
}
~~~

## Usage

### When to use

Use the record name as the panel title so the displayed attributes and actions have a clear owner.

### When not to use

Avoid putting batch actions in the panel header because they could be mistaken for actions on the named record.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.

## Tokens

--card-pad, --control-gap, --control-small, --fog, --gap-fields, --gap-related, --gray, --hairline, --line, --mono, --numeric, --sheet-radius, --space-1, --space-2, --text-caption, --text-small, --tracking-mono

Motion · No direct timing variables indexed. Check nested controls and script-driven feedback. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, workspace.css

# Label

## Description

Activate the label to focus the linked input. The trailing annotation explains whether a value is required.

## Examples

[Live example](http://localhost:4000/artifact#label)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useId } from "react"

import { Label } from "./artifact/forms"

function LinkedLabel({ required = false }: { required?: boolean }) {
  const id = useId()
  return (
    <div>
      <Label htmlFor={id} annotation={required ? "Required" : "Optional"}>
        Edition title
      </Label>
      <input
        className="am-label-input"
        id={id}
        required={required}
        placeholder="Alpine studies"
      />
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <LinkedLabel />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Label” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Optional · Required

## States

Initial attributes by example, including nested controls

- **Required** · required

Related selectors include `:focus-visible`.

## Props

**Label** · [forms.tsx](../../apps/v4/components/artifact/forms.tsx)

~~~tsx
{
  children,
  annotation,
  className = "",
  ...props
}: ComponentProps<"label"> & { annotation?: ReactNode }
~~~

## Usage

### When to use

Match htmlFor to a unique input id so activating the label focuses the corresponding field.

### When not to use

Avoid using the Required annotation alone because the input still needs its own required constraint.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Associate each field with a visible label. Link validation feedback with aria-describedby and test keyboard-only entry.

## Tokens

--control-font, --control-gap, --control-height, --control-pad, --control-radius, --ease-fade, --error, --field-fill, --field-focus, --field-hover, --focus, --font-sans, --gap-fields, --gray, --hairline, --leading-body, --menu, --pad-y, --rule, --space-1, --text-small, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --ease-fade, --menu. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · base.css, control-motion.css, forms.css, print.css

# Marker

## Description

A pigment stroke anchors a margin note. Toggle the note below the section marker.

## Examples

[Live example](http://localhost:4000/artifact#marker)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useLayoutEffect, useRef, useState, type ReactNode } from "react"

import { Button } from "./artifact/controls"

import { Marker } from "./artifact/documents"

function RecordDisclosure({
  open,
  children,
}: {
  open: boolean
  children: ReactNode
}) {
  const panel = useRef<HTMLDivElement>(null)
  const [present, setPresent] = useState(open)
  useLayoutEffect(() => {
    if (open) {
      setPresent(true)
      return
    }
    const exits = panel.current?.getAnimations() ?? []
    if (!exits.length) {
      setPresent(false)
      return
    }
    let active = true
    Promise.allSettled(exits.map((a) => a.finished)).then(() => {
      if (active) setPresent(false)
    })
    return () => {
      active = false
    }
  }, [open])
  return (
    <div className="am-disclosure" ref={panel} inert={!open}>
      <div>{(open || present) && children}</div>
    </div>
  )
}

function Annotations({ border = false }: { border?: boolean }) {
  const [show, toggle] = useState(true)
  return (
    <div
      className="am-stack am-note-sample"
      data-state={show ? "open" : "closed"}
    >
      <Marker variant={border ? "border" : "separator"}>Revision 02</Marker>
      <h3>Plate register</h3>
      <RecordDisclosure open={show}>
        <Marker>Trim to the outer edge</Marker>
      </RecordDisclosure>
      <Button kind="quiet" aria-pressed={show} onClick={() => toggle(!show)}>
        {show ? "Hide note" : "Show note"}
      </Button>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Annotations />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Marker” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Divider · Border

## States

Initial attributes by example, including nested controls

- **Divider** · pressed=true
- **Border** · pressed=true

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-variant="separator"]`, `[data-variant="border"]`, `[aria-pressed="false"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**Marker** · [documents.tsx](../../apps/v4/components/artifact/documents.tsx)

~~~tsx
{
  variant = "default",
  className = "",
  ...props
}: ComponentProps<"div"> & { variant?: "default" | "separator" | "border" }
~~~

## Usage

### When to use

Use the marker to identify a section and provide a separate disclosure button so the note remains keyboard accessible.

### When not to use

Avoid making the decorative stroke the only control for a note because it lacks a clear action label.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --dot, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --float-time, --gap-related, --gray, --hairline, --hidden, --hover, --ink, --ink-motion, --layer-local, --leading-body, --line, --menu, --mono, --motion, --on-primary, --orange, --pad-y, --panel-time, --paper, --press, --pressed, --primary, --red, --rest, --rose, --rule, --secondary, --selected, --shift, --space-1, --space-2, --space-3, --space-4, --space-5, --text-micro, --tracking-body, --tracking-mono, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --float-time, --ink-motion, --menu, --motion, --panel-time, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, workspace.css

# Master Detail

## Description

Inspect one edition while keeping the record list in reach.

## Examples

[Live example](http://localhost:4000/artifact#master-detail)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { MasterDetail, StatusBar } from "./artifact/workspace"

const jobs = [
  {
    id: "001",
    title: "North pier",
    column: "draft",
    detail: <small>Plate 01 / Cyan</small>,
  },
  {
    id: "002",
    title: "Sea wall",
    column: "proof",
    detail: <small>Plate 02 / Black</small>,
  },
  {
    id: "003",
    title: "Breakwater",
    column: "print",
    detail: <small>Plate 03 / Duotone</small>,
  },
]

function Detail({ start = "001" }: { start?: string }) {
  const [current, onChange] = useState(start)
  return (
    <MasterDetail
      items={jobs.map((j) => ({
        id: j.id,
        label: j.title,
        meta: j.id,
        content: (
          <div className="am-stack">
            {j.detail}
            <strong>{j.title}</strong>
            <StatusBar tone="info" status={j.column} />
          </div>
        ),
      }))}
      current={current}
      onChange={onChange}
    />
  )
}

export default function Example() {
  return (
    <div className="am">
      <Detail />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Master Detail” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Selected · Unselected

## States

Initial attributes by example, including nested controls

- **Selected** · current=true, current=false
- **Unselected** · current=false

Related selectors include `[data-tone="warning"]`, `[data-tone="info"]`, `[data-tone="error"]`.

## Props

**MasterDetail** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
{
  items,
  current,
  onChange,
  label = "Records",
  empty = "Select a record",
}: Sections
~~~

**StatusBar** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
{
  status,
  tone = "success",
  children,
}: {
  status: string
  tone?: "success" | "warning" | "error" | "info"
  children?: ReactNode
}
~~~

## Usage

### When to use

Keep current synchronized with the selected record so the detail view follows list navigation.

### When not to use

Avoid retaining an id after its record disappears because the detail view could describe a stale selection.

### Rules

Navigation · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `am-detail (max-width:34rem)`, `(pointer: coarse)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Give each navigation landmark a distinct name. Mark the current destination and keep focus visible when layouts collapse.

## Tokens

--control-gap, --control-height, --control-large, --control-pad, --control-radius, --error, --fog, --gap-label, --gap-related, --hover, --info, --ink-motion, --inset-nested, --nav-height, --on-primary, --paper, --primary, --sheet-radius, --space-1, --space-2, --space-3, --success, --text-small, --warning

Motion · Related transition and animation variables include --control-pad, --ink-motion, --space-1. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · navigation-motion.css, workspace.css

# Menubar

## Description

A document menu groups proof actions. Use Left and Right to change groups, then Enter to choose.

## Examples

[Live example](http://localhost:4000/artifact#menubar)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { ChevronDown, MoreHorizontal, Star } from "lucide-react"

import { Button } from "./artifact/controls"

import { ContextMenu, DropdownMenu, Menubar } from "./artifact/layers"

function EditionMenu({
  kind,
  compact = false,
}: {
  kind: "menu" | "context" | "bar"
  compact?: boolean
}) {
  const [marked, mark] = useState(false)
  const [proof, setProof] = useState(1)
  const options = {
    "Next proof": () => setProof((p) => p + 1),
    "Reset counter": () => setProof(1),
  }
  const edit = {
    [marked ? "Remove mark" : "Mark for review"]: () => mark(!marked),
  }
  return (
    <div className="am-stack">
      {kind === "bar" && (
        <Menubar
          groups={
            compact
              ? { Proof: options, Mark: edit }
              : {
                  File: {
                    ...options,
                    "Go to proof": {
                      "First proof": () => setProof(1),
                      "Last proof": () => setProof(24),
                    },
                  },
                  Edit: edit,
                  View: { "Last proof": () => setProof(24) },
                }
          }
        />
      )}
      <div className="am-row">
        <output className="am-print-counter" aria-live="polite">
          <small>Proof</small>
          {String(proof).padStart(2, "0")}
          {marked && <Star aria-label="Marked" />}
        </output>
        {kind === "menu" && (
          <DropdownMenu
            options={{ ...options, ...edit }}
            trigger={
              compact ? (
                <Button kind="quiet" aria-label="More options">
                  <MoreHorizontal />
                </Button>
              ) : (
                <Button kind="quiet">
                  Actions <ChevronDown />
                </Button>
              )
            }
          />
        )}
      </div>
      {kind === "context" && (
        <ContextMenu
          label={compact ? "Proof details" : "Edition / 01"}
          options={compact ? edit : { ...options, ...edit }}
        />
      )}
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <EditionMenu kind="bar" />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Menubar” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Workspace · Compact

## States

Initial attributes by example, including nested controls

- **Workspace** · haspopup=menu, expanded=false, live=polite
- **Compact** · haspopup=menu, expanded=false, live=polite

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[data-highlighted]`, `[data-selected="true"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `[data-state="open"]`, `:disabled`, `[data-plate="21"]`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**ContextMenu** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{
  options,
  label = "Edition / 01",
}: {
  options: Options
  label?: string
}
~~~

**DropdownMenu** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{
  options,
  label = "Actions",
  trigger,
}: {
  options: Options
  label?: string
  trigger?: ReactNode
}
~~~

**Menubar** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{
  groups,
}: {
  groups: Record<string, Record<string, (() => void) | Options>>
}
~~~

## Usage

### When to use

Group related document actions under short names so horizontal keyboard navigation reaches the intended menu quickly.

### When not to use

Avoid replacing the menu’s arrow-key behavior with page shortcuts because those keys move between command groups.

### Rules

Navigation · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width: 700px)`, `(max-width:320px)`, `(max-width: 900px)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Give each navigation landmark a distinct name. Mark the current destination and keep focus visible when layouts collapse.

## Tokens

--anchor-width, --arrival, --available-height, --available-width, --calendar-width, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --control-small, --ease-enter, --ease-exit, --ease-fade, --exit-time, --fast, --feedback, --float-time, --fog, --gap-fields, --gap-group, --gap-label, --gap-related, --green, --grow-delay, --hairline, --hidden, --hover, --ink, --ink-motion, --layer-alpha, --layer-ease, --layer-local, --layer-offset, --layer-popover, --layer-scale, --layer-time, --leading-body, --leave-time, --lilac, --menu, --menu-shadow, --mono, --on-primary, --pad-y, --paper, --popup-gutter, --popup-limit, --popup-width, --presence-buffer, --press, --pressed, --primary, --radix-popper-available-height, --radix-popper-available-width, --radix-popper-transform-origin, --radix-select-trigger-width, --red, --rest, --rose, --rule, --secondary, --selected, --shadow, --sheet-radius, --shift, --space-1, --space-10, --space-2, --space-3, --space-4, --space-5, --space-6, --stagger, --text-micro, --text-regular, --text-title, --tracking-body, --tracking-mono, --tracking-tight, --transform-origin, --unit, --weight-bold, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --float-time, --grow-delay, --ink-motion, --layer-ease, --layer-time, --leave-time, --menu, --presence-buffer, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, motion.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Message

## Description

A sender mark identifies the author. Acknowledge a message to add a ruled reply.

## Examples

[Live example](http://localhost:4000/artifact#message)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useLayoutEffect, useRef, useState, type ReactNode } from "react"

import { Button } from "./artifact/controls"

import { Attachment, Message } from "./artifact/records"

function RecordDisclosure({
  open,
  children,
}: {
  open: boolean
  children: ReactNode
}) {
  const panel = useRef<HTMLDivElement>(null)
  const [present, setPresent] = useState(open)
  useLayoutEffect(() => {
    if (open) {
      setPresent(true)
      return
    }
    const exits = panel.current?.getAnimations() ?? []
    if (!exits.length) {
      setPresent(false)
      return
    }
    let active = true
    Promise.allSettled(exits.map((a) => a.finished)).then(() => {
      if (active) setPresent(false)
    })
    return () => {
      active = false
    }
  }, [open])
  return (
    <div className="am-disclosure" ref={panel} inert={!open}>
      <div>{(open || present) && children}</div>
    </div>
  )
}

function Notes({ file = false }: { file?: boolean }) {
  const [sent, set] = useState(false)
  return (
    <div className="am-reply-sample" data-state={sent ? "open" : "closed"}>
      <Message author="Noa">
        {file ? (
          <Attachment name="specimen.pdf" size={131072} />
        ) : (
          "Ready for a final review?"
        )}
      </Message>
      <RecordDisclosure open={sent}>
        <Message author="You" self>
          Received. Thank you.
        </Message>
      </RecordDisclosure>
      <Button kind="text" onClick={() => set(!sent)}>
        {sent ? "Undo reply" : "Acknowledge"}
      </Button>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Notes />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Message” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Text · File

## States


Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[data-ink="1"]`, `[data-ink="2"]`, `[data-ink="3"]`, `[data-self="true"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-align="end"]`, `[data-variant="secondary"]`, `[data-variant="muted"]`, `[data-variant="tinted"]`, `[data-variant="outline"]`, `[data-variant="destructive"]`, `[data-variant="ghost"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `[data-size="small"]`, `[data-size="medium"]`, `[data-size="large"]`, `[data-size]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**Attachment** · [records.tsx](../../apps/v4/components/artifact/records.tsx)

~~~tsx
{
  name,
  size,
  remove,
}: {
  name: string
  size: number
  remove?: () => void
}
~~~

**Message** · [records.tsx](../../apps/v4/components/artifact/records.tsx)

~~~tsx
{
  children,
  author,
  self = false,
}: {
  children: ReactNode
  author: string
  self?: boolean
}
~~~

## Usage

### When to use

Supply the author and set self consistently so the sender remains identifiable even without visual alignment.

### When not to use

Avoid relying on bubble color alone to distinguish replies because color carries no spoken author information.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width:320px)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.

## Tokens

--arrival, --bubble-rule, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --control-small, --ease-enter, --ease-exit, --ease-fade, --enter-scale, --fast, --feedback, --field-fill, --float-time, --gap-fields, --gap-label, --gap-related, --gray, --green, --hairline, --hidden, --hover, --indicator-motion, --ink, --ink-motion, --layer-local, --leading-body, --lilac, --line, --menu, --mint, --motion, --olive, --on-primary, --orange, --pad-y, --panel-time, --paper, --press, --pressed, --primary, --red, --rest, --rose, --rule, --secondary, --selected, --sheet-radius, --shift, --space-1, --space-14, --space-2, --space-3, --space-4, --space-5, --stagger, --stock, --text-small, --tracking-body, --unit, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --float-time, --indicator-motion, --ink-motion, --menu, --motion, --panel-time, --press, --stagger. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, responsive.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Message Scroller

## Description

Jump between the first and latest entries, or focus the log to scroll with the keyboard. The composer keeps notes local.

## Examples

[Live example](http://localhost:4000/artifact#message-scroller)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { MessageScroller } from "./artifact/documents"

import { Message } from "./artifact/records"

export default function Example() {
  return (
    <div className="am">
      <MessageScroller label="Proof log">
        {[
          "Files received",
          "Checked margins",
          "Flattened layers",
          "Adjusted black point",
          "Approved separations",
          "Sent to press",
        ].map((text, i) => (
          <Message key={text} self={i % 2 === 1} author={i % 2 ? "You" : "Noa"}>
            {text}
          </Message>
        ))}
      </MessageScroller>
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Message Scroller” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Log · Composer

## States

Initial attributes by example, including nested controls

- **Composer** · disabled

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-type="password"]`, `[data-state="on"]`, `[data-ink="1"]`, `[data-ink="2"]`, `[data-ink="3"]`, `[data-self="true"]`, `:focus-within`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-align="end"]`, `[data-variant="secondary"]`, `[data-variant="muted"]`, `[data-variant="tinted"]`, `[data-variant="outline"]`, `[data-variant="destructive"]`, `[data-variant="ghost"]`, `[data-layout="vertical"]`, `[data-error="true"]`, `[data-open="false"]`, `[data-size="small"]`, `[data-size="medium"]`, `[data-size="large"]`, `[data-size]`, `:disabled`, `[data-plate="21"]`.

## Props

**MessageScroller** · [documents.tsx](../../apps/v4/components/artifact/documents.tsx)

~~~tsx
{
  children,
  label = "Messages",
  className = "",
  ...props
}: Omit<ComponentProps<"div">, "children"> & {
  children: ReactNode
  label?: string
}
~~~

**Message** · [records.tsx](../../apps/v4/components/artifact/records.tsx)

~~~tsx
{
  children,
  author,
  self = false,
}: {
  children: ReactNode
  author: string
  self?: boolean
}
~~~

## Usage

### When to use

Name the conversation log and keep its jump controls available so users can reach the earliest or latest entry.

### When not to use

Avoid wrapping the log in a second scrollable container because keyboard scrolling can move the wrong viewport.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width: 700px)`, `(max-width:320px)`, `(pointer: coarse)`, `(max-width: 900px)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.

## Tokens

--arrival, --bubble-rule, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --control-small, --ease-enter, --ease-fade, --error, --fast, --feedback, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --fog, --font-sans, --gap-fields, --gap-group, --gap-label, --gap-related, --gray, --green, --grow-delay, --hairline, --hidden, --hover, --indicator-motion, --ink, --ink-motion, --layer-local, --leading-body, --lilac, --line, --menu, --mint, --olive, --on-primary, --orange, --pad-y, --paper, --presence-buffer, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --sheet-radius, --shift, --space-1, --space-14, --space-2, --space-3, --space-4, --space-5, --space-6, --stagger, --stock, --text-caption, --text-small, --touch-input-size, --tracking-body, --tracking-mono, --unit, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-fade, --fast, --feedback, --float-time, --grow-delay, --indicator-motion, --ink-motion, --menu, --presence-buffer, --press, --stagger. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, motion.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Metric Card

## Description

Compare a figure and its change with recent observations.

## Examples

[Live example](http://localhost:4000/artifact#metric-card)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { counts } from "./artifact/advanced-data-spec"

import { MetricCard, Sparkline } from "./artifact/advanced-data"

export default function Example() {
  return (
    <div className="am">
      <MetricCard label="Editions shipped" value="1,824" change={12.4}>
        <Sparkline values={counts} label="Shipments" />
      </MetricCard>
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Metric Card” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Circulation · Returns

## States


Related selectors include `[data-sign="1"]`, `[data-sign="-1"]`.

## Props

**MetricCard** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
{
  label,
  value,
  change,
  children,
}: {
  label: string
  value: ReactNode
  change?: number
  children?: ReactNode
}
~~~

**Sparkline** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
{ values, label }: Series
~~~

## Usage

### When to use

Pair the headline figure with a comparison from the same reporting period so the change is interpretable.

### When not to use

Avoid substituting zero for an unknown change because that implies the metric stayed flat.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.

## Tokens

--card-pad, --control-gap, --control-height, --control-small, --error, --fog, --gap-fields, --number-font, --numeric, --primary, --sheet-radius, --success, --text-small, --text-title, --tracking-tight, --weight-medium

Motion · No direct timing variables indexed. Check nested controls and script-driven feedback. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, workspace.css

# Microchart

## Description

Compare gains and losses against a common zero baseline.

## Examples

[Live example](http://localhost:4000/artifact#microchart)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { counts } from "./artifact/advanced-data-spec"

import { Microchart } from "./artifact/advanced-data"

export default function Example() {
  return (
    <div className="am">
      <Microchart values={counts.map((v) => v - 16)} label="Weekly change" />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Microchart” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Weekly change

## States


See the live variants above for behavior.

## Props

**Microchart** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
{ values, label }: Series
~~~

## Usage

### When to use

Keep signed observations in sequence so gains and losses appear on the correct sides of zero.

### When not to use

Avoid converting values to absolute magnitudes because that removes the distinction between increases and decreases.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Check wrapping at 320px and the containing panel width. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.

## Tokens

--control-height, --primary

Motion · No direct timing variables indexed. Check nested controls and script-driven feedback. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css

# Micrographic Status

## Description

Announce availability with a visible label and light.

## Examples

[Live example](http://localhost:4000/artifact#micrographic-status)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { MicrographicStatus } from "./artifact/impressions"

export default function Example() {
  return (
    <div className="am">
      <MicrographicStatus label="Connected" />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Micrographic Status” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Connected · Offline

## States


Related selectors include `[data-active="true"]`.

## Props

**MicrographicStatus** · [impressions.tsx](../../apps/v4/components/artifact/impressions.tsx)

~~~tsx
{
  label,
  active = true,
}: {
  label: string
  active?: boolean
}
~~~

## Usage

### When to use

Update label and active together so the visible availability text agrees with the indicator.

### When not to use

Avoid leaving Connected visible when the light turns off because the label would contradict the actual state.

### Rules

Print · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Check wrapping at 320px and the containing panel width. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Keep record identifiers in text. Describe meaningful graphics and hide duplicate marks from assistive technology.

## Tokens

--coral, --ease-enter, --gap-related, --gray, --motion, --space-3

Motion · Related transition and animation variables include --ease-enter, --motion. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · collection-motion.css, print.css

# Mobile Navigation

## Description

Switch destinations using a wrapping, thumb-friendly strip.

## Examples

[Live example](http://localhost:4000/artifact#mobile-navigation)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Bell, Columns3, Folder, LayoutGrid } from "lucide-react"

import {
  DockNavigation,
  MobileNavigation,
  ResponsiveSidebar,
  StatusBar,
} from "./artifact/workspace"

const sections = [
  { id: "overview", label: "Overview", icon: <LayoutGrid /> },
  { id: "board", label: "Queue", icon: <Columns3 /> },
  { id: "files", label: "Files", icon: <Folder /> },
  { id: "inbox", label: "Inbox", icon: <Bell /> },
]

function Navigate({
  mode,
  collapsed = false,
}: {
  mode: "sidebar" | "dock" | "mobile"
  collapsed?: boolean
}) {
  const [current, onNavigate] = useState("overview")
  const nav = { items: sections, current, onNavigate }
  return (
    <div className="am-stack">
      {mode === "sidebar" ? (
        <ResponsiveSidebar {...nav} defaultCollapsed={collapsed} />
      ) : mode === "dock" ? (
        <DockNavigation {...nav} />
      ) : (
        <MobileNavigation {...nav} />
      )}
      <StatusBar
        tone="info"
        status={sections.find((x) => x.id === current)!.label}
      />
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Navigate mode="mobile" />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Mobile Navigation” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Sections

## States

Initial attributes by example, including nested controls

- **Sections** · current=page

Related selectors include `[data-collapsed="true"]`, `[data-collapsed="false"]`, `[aria-pressed]`, `[data-tone="warning"]`, `[data-tone="info"]`, `[data-tone="error"]`.

## Props

**DockNavigation** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
props: NavigationProps
~~~

**MobileNavigation** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
props: NavigationProps
~~~

**ResponsiveSidebar** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
{
  defaultCollapsed = false,
  ...props
}: NavigationProps & { defaultCollapsed?: boolean }
~~~

**StatusBar** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
{
  status,
  tone = "success",
  children,
}: {
  status: string
  tone?: "success" | "warning" | "error" | "info"
  children?: ReactNode
}
~~~

## Usage

### When to use

Use short destination names and let the strip wrap so each touch target stays readable on narrow screens.

### When not to use

Avoid forcing a single compressed row because long names can crowd neighboring destinations.

### Rules

Navigation · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `am-rail (max-width: 7rem)`, `am-workspace (max-width:34rem)`, `(pointer: coarse)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Give each navigation landmark a distinct name. Mark the current destination and keep focus visible when layouts collapse.

## Tokens

--control-gap, --control-height, --control-large, --control-pad, --control-radius, --ease-enter, --error, --fog, --gap-label, --gap-related, --gray, --hover, --info, --ink-motion, --menu-shadow, --nav-height, --on-primary, --paper, --press, --pressed, --primary, --sheet-radius, --space-1, --space-12, --space-2, --space-3, --success, --text-caption, --text-small, --warning

Motion · Related transition and animation variables include --control-pad, --ease-enter, --ink-motion, --press, --space-1. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · control-motion.css, navigation-motion.css, workspace.css

# Multi Select

## Description

Filter finishing options, choose several and remove them with the keyboard or pointer.

## Examples

[Live example](http://localhost:4000/artifact#multi-select)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { MultiSelect } from "./artifact/advanced-forms"

const finishes = ["Satin", "Linen", "Vellum", "Pearl", "Uncoated", "Gloss"]

export default function Example() {
  return (
    <div className="am">
      <MultiSelect
        label="Finishes"
        items={finishes}
        defaultValue={["Satin", "Pearl"]}
      />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Multi Select” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Finishes · Restricted

## States

Initial attributes by example, including nested controls

- **Finishes** · disabled=false, expanded=false, haspopup=listbox, haspopup=dialog
- **Restricted** · expanded=false, haspopup=listbox, haspopup=dialog

Related selectors include `:focus-visible`, `[data-highlighted]`, `[data-selected="true"]`.

## Props

**MultiSelect** · [advanced-forms.tsx](../../apps/v4/components/artifact/advanced-forms.tsx)

~~~tsx
{
  items,
  label,
  size,
  disabledItems,
  ...props
}: Control &
  Binding<string[]> & {
    items: string[]
    disabledItems?: string[]
    required?: boolean
  }
~~~

## Usage

### When to use

Initialize the list with valid option names so selected finishes can be found and removed again.

### When not to use

Avoid clearing selections when the filter changes because users may be combining options from different searches.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(pointer: coarse)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Associate each field with a visible label. Link validation feedback with aria-describedby and test keyboard-only entry.

## Tokens

--anchor-width, --arrival, --available-height, --available-width, --calendar-width, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --control-small, --disabled, --ease-enter, --ease-exit, --ease-fade, --error, --exit-time, --float-time, --focus, --fog, --gap-fields, --gap-label, --gray, --grow-delay, --hairline, --hidden, --hover, --ink, --ink-motion, --layer-alpha, --layer-ease, --layer-offset, --layer-popover, --layer-scale, --layer-time, --leading-body, --leave-time, --lilac, --line, --menu, --menu-shadow, --mono, --motion, --motion-strength, --on-primary, --pad-y, --paper, --popup-gutter, --popup-limit, --popup-width, --presence-buffer, --primary, --radix-popper-available-height, --radix-popper-available-width, --radix-popper-transform-origin, --radix-select-trigger-width, --rest, --rule, --shadow, --sheet-radius, --shift, --space-1, --space-10, --space-2, --space-3, --space-4, --stagger, --text-micro, --text-title, --tracking-body, --tracking-mono, --transform-origin, --unit, --weight-bold, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --float-time, --grow-delay, --ink-motion, --layer-ease, --layer-time, --leave-time, --menu, --motion, --presence-buffer. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-forms.css, base.css, collection-motion.css, control-motion.css, documents.css, forms.css, layers.css, motion.css, print.css, surface-motion.css

# Multi Step Form

## Description

Validate each step, revisit previous fields and collect the entire submission as FormData.

## Examples

[Live example](http://localhost:4000/artifact#multi-step-form)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { MultiStepForm, NumberInput } from "./artifact/advanced-forms"

import { Button, Input } from "./artifact/controls"

function OrderForm() {
  const [summary, save] = useState("")
  if (summary)
    return (
      <div className="am-stack">
        <output>{summary}</output>
        <Button onClick={() => save("")}>New order</Button>
      </div>
    )
  return (
    <MultiStepForm
      steps={[
        {
          title: "Edition",
          content: (
            <>
              <Input label="Title" name="title" required />
              <NumberInput
                label="Copies"
                name="copies"
                min={1}
                max={100}
                defaultValue={5}
                required
              />
            </>
          ),
        },
        {
          title: "Contact",
          content: (
            <Input label="Proof email" type="email" name="email" required />
          ),
        },
      ]}
      submitLabel="Review order"
      onComplete={(data) =>
        save(
          data.get("title") +
            " × " +
            data.get("copies") +
            " · " +
            data.get("email")
        )
      }
    />
  )
}

export default function Example() {
  return (
    <div className="am">
      <OrderForm />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Multi Step Form” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Order

## States

Initial attributes by example, including nested controls

- **Order** · current=step, required, disabled

Related selectors include `[data-layout="compact"]`, `[data-done="true"]`, `[aria-current]`, `:hover`, `[data-type="password"]`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-error="true"]`, `[data-open="false"]`, `:disabled`.

## Props

**MultiStepForm** · [advanced-forms.tsx](../../apps/v4/components/artifact/advanced-forms.tsx)

~~~tsx
{
  steps,
  onComplete,
  submitLabel = "Submit",
  size,
}: {
  steps: { title: string; content: ReactNode }[]
  onComplete: (data: FormData) => void
  submitLabel?: string
  size?: ControlSize
}
~~~

**NumberInput** · [advanced-forms.tsx](../../apps/v4/components/artifact/advanced-forms.tsx)

~~~tsx
{
  size,
  label,
  min,
  max,
  step = 1,
  unit,
  name,
  required,
  disabled,
  ...binding
}: Numeric
~~~

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**Input** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  label,
  size,
  leading,
  trailing,
  error,
  ...props
}: Omit<ComponentProps<"input">, "size"> & {
  size?: number | ControlSize
  label: string
  leading?: ReactNode
  trailing?: ReactNode
  error?: string
}
~~~

## Usage

### When to use

Give controls distinct names across steps so the final FormData preserves answers from earlier pages.

### When not to use

Avoid submitting the whole form on a navigation click because later steps may still have required questions.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width:320px)`, `(pointer: coarse)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Associate each field with a visible label. Link validation feedback with aria-describedby and test keyboard-only entry.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --disabled, --ease, --ease-enter, --ease-fade, --enter-scale, --error, --fast, --feedback, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --font-sans, --gap-fields, --gap-label, --gray, --hairline, --hidden, --hover, --ink, --ink-motion, --ink-time, --layer-local, --leading-body, --line, --menu, --motion, --motion-strength, --number-font, --numeric, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --sheet-radius, --shift, --space-1, --space-2, --space-3, --space-6, --text-caption, --text-small, --touch-input-size, --tracking-body, --tracking-mono, --unit, --weight-bold, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease, --ease-enter, --ease-fade, --fast, --feedback, --float-time, --ink-motion, --ink-time, --menu, --motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, workspace.css

# Native Select

## Description

Choose a print finish using the operating system picker. Satin stays visible but unavailable.

## Examples

[Live example](http://localhost:4000/artifact#native-select)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { NativeSelect } from "./artifact/forms"

function Native({ size = "medium" }: { size?: "small" | "medium" | "large" }) {
  const [finish, set] = useState("Matte")
  return (
    <div className="am-stack">
      <NativeSelect
        size={size}
        label="Finish"
        value={finish}
        onChange={(e) => set(e.target.value)}
      >
        <option>Matte</option>
        <option>Gloss</option>
        <option disabled>Satin</option>
      </NativeSelect>
      <output className="am-form-status">Proof / {finish}</output>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Native />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Native Select” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Standard · Small · Large · Disabled

## States

Initial attributes by example, including nested controls

- **Standard** · selected, disabled
- **Small** · selected, disabled
- **Large** · selected, disabled
- **Disabled** · disabled

Related selectors include `[aria-expanded="true"]`, `[data-success="true"]`.

## Props

**NativeSelect** · [forms.tsx](../../apps/v4/components/artifact/forms.tsx)

~~~tsx
{
  size,
  label,
  className = "",
  children,
  ...props
}: Omit<ComponentProps<"select">, "size"> & {
  size?: ControlSize | number
  label: string
}
~~~

## Usage

### When to use

Use disabled on temporarily unavailable options so users can see the choice and understand its availability.

### When not to use

Avoid conveying availability through option color alone because native pickers can replace custom styling.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(pointer: fine)`, `(hover: hover) and (pointer: fine)`, `am-lane (min-width:12rem) and (max-width:16rem)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Associate each field with a visible label. Link validation feedback with aria-describedby and test keyboard-only entry.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease-enter, --ease-exit, --ease-fade, --error, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --font-sans, --gap-fields, --gap-label, --gray, --hairline, --hidden, --hover, --ink, --leading-body, --menu, --menu-shadow, --mono, --pad-y, --paper, --press, --pressed, --rest, --rule, --sheet-radius, --space-1, --space-5, --success, --text-micro, --text-small, --tracking-body, --tracking-mono, --unit, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --float-time, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, base.css, control-motion.css, editions.css, forms.css, print.css, workspace.css

# Navigation Menu

## Description

Indexed section counts open into directories. Choose a location to change the current section.

## Examples

[Live example](http://localhost:4000/artifact#navigation-menu)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { type ControlSize } from "./artifact/controls"

import { NavigationMenu } from "./artifact/records"

function Sections({
  short = false,
  size,
}: {
  short?: boolean
  size?: ControlSize
}) {
  const [current, set] = useState("Plates")
  return (
    <div className="am-stack am-browse">
      <small aria-live="polite">Viewing / {current}</small>
      <NavigationMenu
        size={size}
        groups={
          short
            ? { Library: ["Plates", "Editions"] }
            : {
                Library: ["Plates", "Editions", "Notes"],
                Workspace: ["Settings", "Members", "History"],
              }
        }
        onSelect={set}
      />
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Sections />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Navigation Menu” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Directory · Small · Large

## States

Initial attributes by example, including nested controls

- **Directory** · live=polite, expanded=false
- **Small** · live=polite, expanded=false
- **Large** · live=polite, expanded=false

Related selectors include `[data-highlighted]`, `[data-selected="true"]`, `:hover`, `[data-state="open"]`, `:focus-visible`.

## Props

**NavigationMenu** · [records.tsx](../../apps/v4/components/artifact/records.tsx)

~~~tsx
{
  size,
  groups,
  onSelect,
}: {
  size?: ControlSize
  groups: Record<string, string[]>
  onSelect: (v: string) => void
}
~~~

## Usage

### When to use

Map each destination in onSelect to its section so choosing a directory entry changes the visible location.

### When not to use

Avoid navigating when a group merely opens because users may be inspecting its destinations.

### Rules

Navigation · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Give each navigation landmark a distinct name. Mark the current destination and keep focus visible when layouts collapse.

## Tokens

--anchor-width, --arrival, --available-height, --available-width, --calendar-width, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --control-small, --ease, --ease-enter, --ease-exit, --ease-fade, --exit-time, --float-time, --fog, --gap-fields, --grow-delay, --hidden, --hover, --ink, --ink-motion, --layer-alpha, --layer-ease, --layer-offset, --layer-popover, --layer-scale, --layer-time, --leading-body, --leave-time, --lilac, --menu, --menu-shadow, --mono, --pad-y, --paper, --popup-gutter, --popup-limit, --popup-width, --presence-buffer, --radix-popper-available-height, --radix-popper-available-width, --radix-popper-transform-origin, --radix-select-trigger-width, --rest, --selected, --shadow, --sheet-radius, --shift, --space-1, --space-10, --space-2, --space-3, --space-4, --space-5, --stagger, --text-micro, --text-title, --tracking-body, --tracking-mono, --transform-origin, --unit, --weight-bold, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease, --ease-enter, --ease-exit, --ease-fade, --float-time, --grow-delay, --ink-motion, --layer-ease, --layer-time, --leave-time, --menu, --presence-buffer. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · base.css, control-motion.css, documents.css, layers.css, motion.css, print.css, surface-motion.css

# Number Input

## Description

Adjust a quantity with arrow keys or buttons. Native numeric limits and steps apply.

## Examples

[Live example](http://localhost:4000/artifact#number-input)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { NumberInput } from "./artifact/advanced-forms"

export default function Example() {
  return (
    <div className="am">
      <NumberInput
        label="Edition size"
        min={5}
        max={500}
        step={5}
        defaultValue={25}
        unit="pcs"
      />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Number Input” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Edition · Fractional

## States


Related selectors include `[data-layout="compact"]`, `:hover`, `[data-type="password"]`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-error="true"]`, `[data-open="false"]`, `:disabled`.

## Props

**NumberInput** · [advanced-forms.tsx](../../apps/v4/components/artifact/advanced-forms.tsx)

~~~tsx
{
  size,
  label,
  min,
  max,
  step = 1,
  unit,
  name,
  required,
  disabled,
  ...binding
}: Numeric
~~~

## Usage

### When to use

Choose a step that matches the allowed quantity increment and align the initial value with the minimum.

### When not to use

Avoid using a numeric stepper for identifiers because leading zeroes can be lost and arithmetic has no meaning.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width:320px)`, `(pointer: coarse)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Associate each field with a visible label. Link validation feedback with aria-describedby and test keyboard-only entry.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --ease-enter, --ease-fade, --error, --fast, --feedback, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --font-sans, --gap-fields, --gap-label, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --line, --menu, --number-font, --numeric, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --sheet-radius, --space-1, --space-2, --space-3, --space-6, --text-caption, --text-small, --touch-input-size, --tracking-body, --tracking-mono, --unit, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-fade, --fast, --feedback, --float-time, --ink-motion, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, workspace.css

# Order Summary

## Description

Adjust copies, remove prints and compare delivery options. Confirmation stays local.

## Examples

[Live example](http://localhost:4000/artifact#order-summary)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Button } from "./artifact/controls"

import {
  OrderSummary,
  type EditionLine,
  type EditionProduct,
} from "./artifact/editions"

const prints: EditionProduct[] = [
  {
    id: "P / 01",
    title: "Alpine Index",
    artist: "S. Imai",
    scene: 0,
    price: 4200,
  },
  {
    id: "P / 02",
    title: "Refraction",
    artist: "M. Klein",
    scene: 2,
    price: 3200,
  },
  { id: "P / 03", title: "Current", artist: "L. Hart", scene: 1, price: 3800 },
]

function SummaryDemo() {
  const initial: EditionLine[] = [
    { product: prints[0], format: "A4", paper: "Natural", quantity: 1 },
    { product: prints[2], format: "A3", paper: "Sage", quantity: 2 },
  ]
  const [lines, set] = useState(initial),
    [receipt, finish] = useState("")
  return (
    <div className="am-stack">
      {receipt ? (
        <output>{receipt}</output>
      ) : (
        <OrderSummary
          lines={lines}
          onChange={set}
          onConfirm={(method, total) =>
            finish("Demo confirmed · " + method + " · $" + total / 100)
          }
        />
      )}
      <Button
        kind="quiet"
        onClick={() => {
          set(initial)
          finish("")
        }}
      >
        Reset bag
      </Button>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <SummaryDemo />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Order Summary” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Bag

## States

Initial attributes by example, including nested controls

- **Bag** · disabled, selected

Related selectors include `[data-layout="compact"]`, `[data-dark="true"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[aria-expanded="true"]`, `[data-scene="0"]`, `[data-layout="vertical"]`, `[aria-hidden]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**OrderSummary** · [editions.tsx](../../apps/v4/components/artifact/editions.tsx)

~~~tsx
{
  lines,
  onChange,
  onConfirm,
}: {
  lines: readonly EditionLine[]
  onChange: (next: EditionLine[]) => void
  onConfirm: (shipping: EditionShipping, total: number) => void
}
~~~

## Usage

### When to use

Use the delivery method and total supplied to onConfirm so confirmation reflects the final shipping choice.

### When not to use

Avoid quoting the original subtotal after edits because removals and quantity changes affect the amount due.

### Rules

Blocks · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(pointer: fine)`, `(min-width:42em)`, `(max-width:23em)`, `(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)`, `am-lane (min-width:12rem) and (max-width:16rem)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Use distinct labels when repeating this block. Keep validation and completion feedback next to the control that triggered it.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --coral, --disabled, --ease, --ease-enter, --ease-exit, --ease-fade, --edition-paper, --error, --fast, --feedback, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --fog, --font-sans, --gap-fields, --gap-group, --gap-label, --gap-related, --gray, --hairline, --hidden, --hover, --ink, --ink-motion, --ink-time, --layer-local, --leading-body, --lilac, --line, --menu, --menu-shadow, --motion, --motion-strength, --number-font, --numeric, --on-primary, --pad-y, --paper, --pattern, --press, --pressed, --primary, --red, --rest, --rose, --rule, --secondary, --selected, --shadow, --sheet-radius, --shift, --slow, --space-1, --space-2, --space-3, --success, --text-small, --text-title, --tracking-body, --tracking-tight, --unit, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --float-time, --ink-motion, --ink-time, --menu, --motion, --press, --slow. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Pagination

## Description

Use numbered folios or step through the plates. The arrows disable at either end of the run.

## Examples

[Live example](http://localhost:4000/artifact#pagination)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Pagination } from "./artifact/data"

import { Print } from "./artifact/graphics"

function Pages({ count = 3 }: { count?: number }) {
  const [page, set] = useState(0)
  return (
    <div className="am-stack">
      <div className="am-row">
        <small>Plates / {count}</small>
        <output aria-live="polite">
          No. {String(page + 1).padStart(2, "0")}
        </output>
      </div>
      <Print scene={page % 3} />
      <Pagination page={page} count={count} go={set} />
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Pages />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Pagination” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Sequence · Single

## States

Initial attributes by example, including nested controls

- **Sequence** · live=polite, disabled, current=page
- **Single** · live=polite, disabled, current=page

Related selectors include `[data-layout="compact"]`, `[data-dark="true"]`, `:hover`, `[aria-current]`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-scene="0"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`, `[data-plate="21"]`.

## Props

**Pagination** · [data.tsx](../../apps/v4/components/artifact/data.tsx)

~~~tsx
{
  page,
  count,
  go,
}: {
  page: number
  count: number
  go: (n: number) => void
}
~~~

**Print** · [graphics.tsx](../../apps/v4/components/artifact/graphics.tsx)

~~~tsx
{ scene = 0 }: { scene?: number }
~~~

## Usage

### When to use

Store the zero-based page index returned by go so the first and last arrow states match the visible page.

### When not to use

Avoid passing a one-based page number directly because the previous control would stay enabled on the first page.

### Rules

Navigation · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)`, `(max-width: 700px)`, `(max-width:320px)`, `(pointer: coarse)`, `(max-width: 900px)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Give each navigation landmark a distinct name. Mark the current destination and keep focus visible when layouts collapse.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --ease, --ease-enter, --ease-fade, --fast, --feedback, --float-time, --fog, --gap-fields, --gap-group, --gap-label, --gap-related, --grow-delay, --hairline, --hidden, --hover, --ink, --ink-motion, --layer-local, --leading-body, --lilac, --menu, --mono, --motion, --motion-strength, --on-primary, --pad-y, --paper, --pattern, --presence-buffer, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --shift, --slow, --space-1, --space-2, --space-3, --space-4, --space-5, --space-6, --text-caption, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease, --ease-enter, --ease-fade, --fast, --feedback, --float-time, --grow-delay, --ink-motion, --menu, --motion, --presence-buffer, --press, --slow. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, motion.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Paper Swatches

## Description

Choose a print finish from named, keyboard-selectable paper samples.

## Examples

[Live example](http://localhost:4000/artifact#paper-swatches)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { PaperSwatches, type EditionPaper } from "./artifact/editions"

function PaperDemo() {
  const [paper, choose] = useState<EditionPaper>("Natural")
  return (
    <div className="am-stack">
      <PaperSwatches value={paper} onChange={choose} />
      <output>
        {paper} / {paper === "Natural" ? "included" : "+$4 per print"}
      </output>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <PaperDemo />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Paper Swatches” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Stock

## States

Initial attributes by example, including nested controls

- **Stock** · checked

Related selectors include `:checked`, `:focus-visible`.

## Props

**PaperSwatches** · [editions.tsx](../../apps/v4/components/artifact/editions.tsx)

~~~tsx
{
  value,
  onChange,
  label = "Paper",
}: {
  value: EditionPaper
  onChange: (paper: EditionPaper) => void
  label?: string
}
~~~

## Usage

### When to use

Keep the selected finish in value and update it through onChange so the chosen paper follows the order.

### When not to use

Avoid identifying papers by swatch color alone because similar finishes need distinct names.

### Rules

Motion lab · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Check wrapping at 320px and the containing panel width. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Check keyboard operation, the reduced-motion setting and clear text equivalents for graphics. Keep every drag action available without a pointer.

## Tokens

--control-height, --control-radius, --coral, --ease, --ease-enter, --edition-paper, --focus, --fog, --gap-label, --gap-related, --hairline, --ink, --ink-time, --line, --motion, --paper, --press, --rule, --space-1, --space-2, --success, --text-small

Motion · Related transition and animation variables include --ease, --ease-enter, --ink-time, --motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · editions.css

# Password Input

## Description

Reveal a secret on demand and announce the remaining minimum character count.

## Examples

[Live example](http://localhost:4000/artifact#password-input)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { PasswordInput } from "./artifact/advanced-forms"

export default function Example() {
  return (
    <div className="am">
      <PasswordInput label="New password" required />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Password Input” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Account · Archive

## States

Initial attributes by example, including nested controls

- **Account** · required, live=polite
- **Archive** · live=polite

Related selectors include `[data-type="password"]`, `[data-error="true"]`, `:focus-visible`.

## Props

**PasswordInput** · [advanced-forms.tsx](../../apps/v4/components/artifact/advanced-forms.tsx)

~~~tsx
{
  minLength = 12,
  autoComplete = "new-password",
  ...props
}: Omit<ComponentProps<typeof Input>, "type" | "trailing">
~~~

## Usage

### When to use

Match minLength to the account policy so the remaining count is accurate.

### When not to use

Avoid logging the revealed value in analytics because it contains a credential.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width:320px)`, `(pointer: coarse)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Label the reveal action and preserve focus and autocomplete behavior when visibility changes.

## Tokens

--arrival, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --disabled, --ease-enter, --ease-fade, --enter-scale, --error, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --font-sans, --gap-fields, --gap-label, --gray, --hairline, --hidden, --leading-body, --line, --menu, --motion, --motion-strength, --pad-y, --paper, --red, --rule, --sheet-radius, --shift, --space-1, --space-2, --space-3, --space-6, --text-caption, --text-small, --touch-input-size, --tracking-body, --tracking-mono, --unit, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-fade, --float-time, --menu, --motion. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, press.css, print.css, responsive.css, workspace.css

# Period Explorer

## Description

Brush daily print volumes or choose a preset. Inspect the mean, peak and change against an equal preceding window when available.

## Examples

[Live example](http://localhost:4000/artifact#period-explorer)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import {
  PeriodExplorer,
  type ChartInterval,
  type EditionDay,
} from "./artifact/insights"

const ledger = [
  [96, 31, 44, 4, 12, 7],
  [112, 39, 0, 0, 21, 16],
  [87, 27, 61, 4, 40, 30],
  [113, 33, 40, 6, 15, 11],
  [94, 22, 92, 7, 36, 21],
  [58, 17, 0, 0, 81, 37],
  [75, 23, 14, 1, 82, 54],
  [72, 27, 64, 5, 10, 7],
  [105, 51, 41, 2, 19, 11],
  [131, 64, 0, 0, 25, 10],
  [135, 47, 100, 11, 42, 30],
  [179, 64, 64, 4, 60, 27],
  [109, 35, 0, 0, 68, 39],
  [80, 28, 34, 2, 60, 38],
  [85, 33, 155, 9, 30, 26],
  [64, 20, 140, 8, 17, 12],
  [106, 29, 134, 9, 39, 31],
  [130, 42, 98, 3, 31, 22],
  [100, 30, 196, 12, 51, 31],
  [79, 26, 75, 3, 101, 67],
  [61, 18, 30, 2, 77, 50],
  [112, 46, 96, 5, 9, 4],
  [157, 69, 46, 4, 58, 31],
  [142, 46, 40, 2, 19, 14],
  [164, 56, 98, 8, 41, 23],
  [229, 89, 72, 5, 48, 36],
  [202, 67, 12, 2, 167, 80],
  [137, 60, 24, 1, 119, 60],
]

const days: EditionDay[] = ledger.map(([a, b, c, d, e, f], index) => ({
  date: String(index + 1).padStart(2, "0") + " Nov",
  channels: {
    Online: { copies: a, orders: b },
    Retail: { copies: c, orders: d },
    Studio: { copies: e, orders: f },
  },
}))

const points = days.map((day) => ({
  label: day.date,
  value: Object.values(day.channels).reduce((n, c) => n + c.copies, 0),
}))

function PeriodDemo() {
  const [interval, set] = useState<ChartInterval>([14, 27])
  return (
    <PeriodExplorer
      title="Copies"
      points={points}
      interval={interval}
      onChange={set}
    />
  )
}

export default function Example() {
  return (
    <div className="am">
      <PeriodDemo />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Period Explorer” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Date comparison

## States

Initial attributes by example, including nested controls

- **Date comparison** · pressed=false, pressed=true

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-sign="1"]`, `[data-on="true"]`, `[data-endpoint]`, `[aria-hidden]`, `[data-open="false"]`, `:disabled`.

## Props

**PeriodExplorer** · [insights.tsx](../../apps/v4/components/artifact/insights.tsx)

~~~tsx
{
  title,
  points,
  interval,
  onChange,
}: Omit<BrushProps, "label"> & { title: string }
~~~

## Usage

### When to use

Keep points in date order so brushing selects consecutive days.

### When not to use

Avoid reporting zero change when the preceding window is unavailable because a comparison requires both periods.

### Rules

Blocks · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `in-app (min-width:43rem)`, `in-app (max-width:23rem)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Use distinct labels when repeating this block. Keep validation and completion feedback next to the control that triggered it.

## Tokens

--arrival, --card-pad, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --coral, --disabled, --ease, --ease-enter, --ease-fade, --fast, --feedback, --fog, --gap-label, --gap-related, --gray, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --leading-tight, --line, --menu, --mono, --motion, --number-font, --numeric, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --sheet-radius, --shift, --space-1, --space-2, --space-3, --space-4, --space-6, --success, --text-caption, --text-large, --text-lead, --text-small, --tracking-body, --tracking-tight, --weight-bold, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease, --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, workspace.css

# Pigment Label

## Description

Mark workflow states with a pigment and an explicit label.

## Examples

[Live example](http://localhost:4000/artifact#pigment-label)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { PigmentLabel } from "./artifact/impressions"

export default function Example() {
  return (
    <div className="am">
      <div className="am-line">
        <PigmentLabel>Review</PigmentLabel>
        <PigmentLabel tone="green">Approved</PigmentLabel>
      </div>
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Pigment Label” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Workflow

## States


Related selectors include `[data-tone="green"]`, `[data-tone="red"]`, `[data-tone="warning"]`, `[data-tone="focus"]`.

## Props

**PigmentLabel** · [impressions.tsx](../../apps/v4/components/artifact/impressions.tsx)

~~~tsx
{
  tone = "coral",
  children,
}: {
  tone?: "green" | "red" | "coral" | "warning" | "focus"
  children: ReactNode
}
~~~

## Usage

### When to use

Pair each tone with a short state name so a grayscale print still communicates status.

### When not to use

Avoid assigning the same word to different workflow stages because color alone cannot disambiguate them.

### Rules

Print · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Check wrapping at 320px and the containing panel width. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Keep record identifiers in text. Describe meaningful graphics and hide duplicate marks from assistive technology.

## Tokens

--control-radius, --coral, --focus, --gap-related, --gray, --green, --paper, --pigment, --red, --space-1, --space-2, --space-3, --warning

Motion · No direct timing variables indexed. Check nested controls and script-driven feedback. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · print.css

# Popover

## Description

Open an anchored note from a text or icon trigger. Focus stays available to the rest of the page.

## Examples

[Live example](http://localhost:4000/artifact#popover)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { Button } from "./artifact/controls"

import { Popover } from "./artifact/layers"

const paper = {
  Materials: "Cotton rag, 240 gsm. Grain runs parallel to the binding.",
  Process: "Two impressions, first carbon black and then vermilion.",
  Edition: "Twenty-four numbered copies.",
}

export default function Example() {
  return (
    <div className="am">
      <Popover
        title="Print details"
        trigger={<Button kind="quiet">Specifications</Button>}
      >
        <p>{paper.Process}</p>
      </Popover>
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Popover” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Details · Icon

## States

Initial attributes by example, including nested controls

- **Details** · haspopup=dialog, expanded=false
- **Icon** · haspopup=dialog, expanded=false

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**Popover** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{ trigger, title, children }: Surface
~~~

## Usage

### When to use

Anchor short supporting details to the control that opens them so the reader keeps their place.

### When not to use

Avoid mandatory confirmations here because focus can move to the rest of the page.

### Rules

Overlays · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Name the surface from its heading. Verify Escape dismissal and focus return to the opener at every preview width.

## Tokens

--anchor-width, --arrival, --available-height, --available-width, --calendar-width, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --control-small, --ease-enter, --ease-exit, --ease-fade, --exit-time, --fast, --feedback, --float-time, --fog, --gap-fields, --grow-delay, --hairline, --hidden, --hover, --ink, --ink-motion, --layer-alpha, --layer-ease, --layer-local, --layer-offset, --layer-popover, --layer-scale, --layer-time, --leading-body, --leave-time, --menu, --menu-shadow, --mono, --on-primary, --pad-y, --paper, --popup-gutter, --popup-limit, --popup-width, --presence-buffer, --press, --pressed, --primary, --radix-popper-available-height, --radix-popper-available-width, --radix-popper-transform-origin, --radix-select-trigger-width, --red, --rest, --rose, --rule, --secondary, --selected, --shadow, --sheet-radius, --shift, --space-1, --space-2, --space-3, --space-4, --stagger, --text-micro, --text-title, --tracking-body, --tracking-mono, --transform-origin, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --float-time, --grow-delay, --ink-motion, --layer-ease, --layer-time, --leave-time, --menu, --presence-buffer, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, motion.css, navigation-motion.css, print.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Press Room

## Description

Shape a landscape, add your mark and save variations in this session. Export a standalone SVG of the current proof.

## Examples

[Live example](http://localhost:4000/artifact#press-room)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { PressRoom } from "./artifact/press"

export default function Example() {
  return (
    <div className="am">
      <PressRoom />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Press Room” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Workspace

## States

Initial attributes by example, including nested controls

- **Workspace** · pressed=true, pressed=false

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-type="password"]`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-error="true"]`, `[data-open="false"]`, `:disabled`, `[data-plate="21"]`.

## Props

**PressRoom** · [press.tsx](../../apps/v4/components/artifact/press.tsx)

~~~tsx
No props
~~~

## Usage

### When to use

Export the current proof as SVG before leaving to keep a portable copy.

### When not to use

Avoid promising permanent storage for saved variations because they belong to the current session.

### Rules

Screens · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `pressroom (min-width:620px)`, `pressroom (max-width:340px)`, `(max-width: 700px)`, `(max-width:320px)`, `(pointer: coarse)`, `(max-width: 900px)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Try each task using the keyboard and mobile preview. Keep focus on the active panel during layout changes and announce completed actions.

## Tokens

--arrival, --card-pad, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --control-small, --coral, --disabled, --ease, --ease-enter, --ease-fade, --error, --fast, --feedback, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --fog, --font-heading, --font-sans, --gap-fields, --gap-group, --gap-label, --gap-related, --gray, --grow-delay, --hairline, --hidden, --hover, --ink, --ink-motion, --layer-local, --leading-body, --line, --menu, --on-primary, --pad-y, --paper, --presence-buffer, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --shadow, --sheet-radius, --shift, --space-1, --space-2, --space-3, --space-4, --space-5, --space-6, --stock, --text-caption, --text-heading, --text-large, --text-small, --text-title, --touch-input-size, --tracking-body, --tracking-mono, --tracking-tight, --unit, --weight-bold, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease, --ease-enter, --ease-fade, --fast, --feedback, --float-time, --grow-delay, --ink-motion, --menu, --presence-buffer, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, motion.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Print Loupe

## Description

Magnify a halftone. Click or tap a point to zoom, then pan with the pointer or arrow keys. Escape restores the full plate.

## Examples

[Live example](http://localhost:4000/artifact#print-loupe)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { PrintLoupe, type EditionProduct } from "./artifact/editions"

const prints: EditionProduct[] = [
  {
    id: "P / 01",
    title: "Alpine Index",
    artist: "S. Imai",
    scene: 0,
    price: 4200,
  },
  {
    id: "P / 02",
    title: "Refraction",
    artist: "M. Klein",
    scene: 2,
    price: 3200,
  },
  { id: "P / 03", title: "Current", artist: "L. Hart", scene: 1, price: 3800 },
]

export default function Example() {
  return (
    <div className="am">
      <PrintLoupe product={prints[0]} paper="Blush" />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Print Loupe” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Inspection

## States

Initial attributes by example, including nested controls

- **Inspection** · pressed=false

Related selectors include `[data-dark="true"]`, `[data-scene="0"]`, `[aria-pressed="true"]`, `:hover`.

## Props

**PrintLoupe** · [editions.tsx](../../apps/v4/components/artifact/editions.tsx)

~~~tsx
{
  product,
  paper = "Natural",
}: {
  product: EditionProduct
  paper?: EditionPaper
}
~~~

## Usage

### When to use

Use the same product and paper as the purchase selection so the magnified proof matches the order.

### When not to use

Avoid overriding arrow keys while zoomed because keyboard users rely on them to pan.

### Rules

Motion lab · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(min-width:42em)`, `(max-width:23em)`, `(hover: hover) and (pointer: fine)`, `(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Check keyboard operation, the reduced-motion setting and clear text equivalents for graphics. Keep every drag action available without a pointer.

## Tokens

--control-height, --control-radius, --coral, --ease, --ease-enter, --edition-paper, --fog, --gap-label, --gap-related, --gray, --hairline, --ink, --ink-time, --lilac, --line, --motion, --motion-strength, --paper, --pattern, --press, --rule, --shadow, --sheet-radius, --slow, --space-1, --space-2, --space-3, --success, --text-small

Motion · Related transition and animation variables include --ease, --ease-enter, --ink-time, --motion, --press, --slow. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · base.css, catalogue.css, editions.css, surface-motion.css

# Print Mixer

## Description

Control density, phase and elevation with a live vector preview.

## Examples

[Live example](http://localhost:4000/artifact#print-mixer)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Button } from "./artifact/controls"

import { ContourField, PrintMixer, type FieldSettings } from "./artifact/press"

const studies: FieldSettings[] = [
  { waves: 28, rise: 72, phase: 40, mode: "Peaks" },
  { waves: 20, rise: 84, phase: 55, mode: "Fold" },
  { waves: 32, rise: 72, phase: 7, mode: "Orbit" },
  { waves: 18, rise: 56, phase: 99, mode: "Peaks" },
  { waves: 36, rise: 89, phase: 81, mode: "Orbit" },
]

function FieldDemo({ compact = false }: { compact?: boolean }) {
  const [value, set] = useState(studies[0])
  return (
    <div className="am-stack">
      <ContourField settings={value} onChange={set} />
      <small>Drag to move the sun and contour lines</small>
      {compact ? (
        <Button
          kind="quiet"
          onClick={() =>
            set(
              studies[(studies.findIndex((s) => s.mode === value.mode) + 1) % 3]
            )
          }
        >
          Change terrain
        </Button>
      ) : (
        <PrintMixer settings={value} onChange={set} />
      )}
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <FieldDemo />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Print Mixer” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Surface

## States

Initial attributes by example, including nested controls

- **Surface** · pressed=true, pressed=false

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**ContourField** · [press.tsx](../../apps/v4/components/artifact/press.tsx)

~~~tsx
{
  settings,
  label = "Contour study",
  onChange,
}: {
  settings: FieldSettings
  label?: string
  onChange?: (settings: FieldSettings) => void
}
~~~

**PrintMixer** · [press.tsx](../../apps/v4/components/artifact/press.tsx)

~~~tsx
{
  settings,
  onChange,
}: {
  settings: FieldSettings
  onChange: (settings: FieldSettings) => void
}
~~~

## Usage

### When to use

Feed the preview and mixer from one settings object so each adjustment changes the visible print.

### When not to use

Avoid resetting unrelated settings when phase changes because that destroys a carefully tuned composition.

### Rules

Blocks · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Use distinct labels when repeating this block. Keep validation and completion feedback next to the control that triggered it.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --control-small, --disabled, --ease, --ease-enter, --ease-fade, --fast, --feedback, --fog, --gap-label, --gap-related, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --menu, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --space-1, --space-2, --text-small, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease, --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, press.css, print.css, showcase.css, studio.css, workspace.css

# Priority Picker

## Description

Slide between three priority levels with an animated selection marker.

## Examples

[Live example](http://localhost:4000/artifact#priority-picker)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { PriorityPicker } from "./artifact/dispatch"

function PriorityDemo() {
  const [value, set] = useState(1)
  return <PriorityPicker value={value} onChange={set} />
}

export default function Example() {
  return (
    <div className="am">
      <PriorityDemo />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Priority Picker” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Levels

## States

Initial attributes by example, including nested controls

- **Levels** · pressed=false, pressed=true

Related selectors include `[aria-pressed="true"]`.

## Props

**PriorityPicker** · [dispatch.tsx](../../apps/v4/components/artifact/dispatch.tsx)

~~~tsx
{
  value,
  onChange,
}: {
  value: number
  onChange: (level: number) => void
}
~~~

## Usage

### When to use

Write each choice back to the active ticket so the marker follows its priority.

### When not to use

Avoid adding a fourth severity to the data without extending the picker because it exposes only three levels.

### Rules

Motion lab · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Check wrapping at 320px and the containing panel width. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Check keyboard operation, the reduced-motion setting and clear text equivalents for graphics. Keep every drag action available without a pointer.

## Tokens

--control-height, --control-radius, --fog, --gap-label, --hairline, --indicator-motion, --ink, --ink-motion, --paper, --text-caption, --unit, --weight-medium

Motion · Related transition and animation variables include --hairline, --indicator-motion, --ink, --ink-motion, --paper. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · dispatch.css

# Progress

## Description

The engraved strip and numerical readout track the same percentage. Step through the run or view an unknown duration.

## Examples

[Live example](http://localhost:4000/artifact#progress)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { ChevronLeft, ChevronRight } from "lucide-react"

import { Button, Progress } from "./artifact/controls"

import { ButtonGroup } from "./artifact/forms"

function StepProgress() {
  const [value, set] = useState(60)
  return (
    <div className="am-stack">
      <Progress label="Print run" value={value} />
      <ButtonGroup label="Advance or rewind">
        <Button
          kind="quiet"
          aria-label="Back ten percent"
          disabled={value === 0}
          onClick={() => set(value - 10)}
        >
          <ChevronLeft />
        </Button>
        <Button kind="quiet" onClick={() => set(0)}>
          Reset
        </Button>
        <Button
          kind="quiet"
          aria-label="Advance ten percent"
          disabled={value === 100}
          onClick={() => set(value + 10)}
        >
          <ChevronRight />
        </Button>
      </ButtonGroup>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <StepProgress />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Progress” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Run · Indeterminate · Complete

## States


Related selectors include `[data-layout="compact"]`, `[data-track="range"]`, `[data-track="continuous"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-state="indeterminate"]`, `[data-layout="vertical"]`, `[data-orientation="vertical"]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**Progress** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  value,
  label = "Process / 01",
}: {
  value: number | null
  label?: string
}
~~~

**ButtonGroup** · [forms.tsx](../../apps/v4/components/artifact/forms.tsx)

~~~tsx
{
  size,
  label,
  orientation = "horizontal",
  className = "",
  ...props
}: ComponentProps<"div"> & {
  label: string
  size?: ControlSize
  orientation?: "horizontal" | "vertical"
}
~~~

## Usage

### When to use

Use the unknown-duration variant until a meaningful percentage is available.

### When not to use

Avoid estimating completion from elapsed time alone because stalled work could appear finished.

### Rules

Feedback · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width:320px)`, `filters (max-width: 65rem)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Announce updates with a polite live region. Avoid stealing focus for background work or relying on pigment alone.

## Tokens

--compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease-enter, --ease-fade, --ease-move, --fast, --feedback, --field-fill, --gap-fields, --gap-label, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --line, --menu, --motion, --on-primary, --orange, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --slow, --space-1, --space-2, --space-6, --text-title, --tracking-body, --tracking-display, --unit, --weight-medium

Motion · Related transition and animation variables include --ease-enter, --ease-fade, --ease-move, --fast, --feedback, --ink-motion, --menu, --motion, --press, --slow. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, responsive.css, showcase.css, studio.css, workspace.css

# Property Inspector

## Description

Edit text, numeric, enumerated and Boolean properties of the selected edition.

## Examples

[Live example](http://localhost:4000/artifact#property-inspector)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { KeyValuePanel, PropertyInspector } from "./artifact/advanced-data"

function InspectorDemo() {
  const [value, setValue] = useState<Record<string, string | boolean | number>>(
    { title: "Tidewatch", status: "Proof", copies: 120, signed: true }
  )
  return (
    <div className="am-stack">
      <PropertyInspector
        value={value}
        onChange={setValue}
        fields={[
          { id: "title", label: "Edition" },
          {
            id: "status",
            label: "Stage",
            options: ["Draft", "Proof", "Ready"],
          },
          { id: "copies", label: "Run" },
          { id: "signed", label: "Signed copies" },
        ]}
      />
      <KeyValuePanel
        title={String(value.title)}
        items={[
          {
            label: String(value.status),
            value: value.copies + (value.signed ? " signed" : " unsigned"),
          },
        ]}
      />
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <InspectorDemo />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Property Inspector” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Edition settings

## States

Initial attributes by example, including nested controls

- **Edition settings** · selected, checked=true, checked

Related selectors include `[data-layout="compact"]`, `[data-state="unchecked"]`, `[data-state="indeterminate"]`, `[data-type="password"]`, `:focus-visible`, `[aria-expanded="true"]`, `[data-error="true"]`.

## Props

**KeyValuePanel** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
{
  title,
  items,
  actions,
}: {
  title: string
  items: readonly Pair[]
  actions?: ReactNode
}
~~~

**PropertyInspector** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
{
  fields,
  value,
  onChange,
}: {
  fields: readonly InspectorField[]
  value: Record<string, string | boolean | number>
  onChange: (next: Record<string, string | boolean | number>) => void
}
~~~

## Usage

### When to use

Preserve the type of each edited property so switches stay Boolean and quantities stay numeric.

### When not to use

Avoid applying a previous selection’s pending edits to a newly selected edition because the records differ.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(pointer: fine)`, `(pointer: coarse)`, `(max-width:320px)`, `am-lane (min-width:12rem) and (max-width:16rem)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.

## Tokens

--acid, --arrival, --card-pad, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --control-small, --coral, --ease-enter, --ease-exit, --ease-fade, --enter-scale, --error, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --fog, --font-sans, --gap-fields, --gap-label, --gap-related, --gray, --hairline, --hidden, --hover, --indicator, --ink, --leading-body, --line, --mark-large, --menu, --menu-shadow, --mono, --numeric, --pad-y, --paper, --press, --pressed, --red, --rest, --rule, --sheet-radius, --space-1, --space-2, --space-3, --space-6, --text-caption, --text-small, --touch-input-size, --tracking-body, --tracking-mono, --unit, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --float-time, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, control-motion.css, documents.css, editions.css, forms.css, press.css, print.css, responsive.css, workspace.css

# Quantity Stepper

## Description

Adjust copies within a fixed range. Only changed digits roll.

## Examples

[Live example](http://localhost:4000/artifact#quantity-stepper)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { QuantityStepper } from "./artifact/editions"

function StepDemo() {
  const [quantity, set] = useState(2)
  return (
    <div className="am-stack">
      <QuantityStepper value={quantity} onChange={set} max={12} />
      <small>
        {quantity} of 12 prints · ${quantity * 42}
      </small>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <StepDemo />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Quantity Stepper” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Edition

## States


Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[aria-hidden]`, `[data-open="false"]`, `:disabled`.

## Props

**QuantityStepper** · [editions.tsx](../../apps/v4/components/artifact/editions.tsx)

~~~tsx
{
  label = "Quantity",
  value,
  onChange,
  min = 1,
  max = 99,
}: {
  label?: string
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
}
~~~

## Usage

### When to use

Set max to the available quantity and update the total from the accepted count.

### When not to use

Avoid keeping a previously valid quantity after stock drops below it because the order would exceed availability.

### Rules

Motion lab · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Check keyboard operation, the reduced-motion setting and clear text equivalents for graphics. Keep every drag action available without a pointer.

## Tokens

--compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease, --ease-enter, --ease-fade, --fast, --feedback, --fog, --gap-label, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --menu, --motion, --number-font, --numeric, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --space-1, --space-2, --text-small, --tracking-body, --tracking-tight, --weight-medium

Motion · Related transition and animation variables include --ease, --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, workspace.css

# Questionnaire

## Description

Select an answer to advance. Go back to revise a choice or edit the completed record.

## Examples

[Live example](http://localhost:4000/artifact#questionnaire)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { Questionnaire } from "./artifact/records"

const questions = [
  { prompt: "Choose a format", choices: ["A3", "A4", "A5"] },
  { prompt: "Choose a finish", choices: ["Matte", "Gloss"] },
]

export default function Example() {
  return (
    <div className="am">
      <Questionnaire questions={questions} />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Questionnaire” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Print order · Single

## States

Initial attributes by example, including nested controls

- **Print order** · checked=false, disabled
- **Single** · checked=false, disabled

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-state="unchecked"]`, `[data-state="checked"]`, `[aria-checked="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`, `[data-plate="21"]`.

## Props

**Questionnaire** · [records.tsx](../../apps/v4/components/artifact/records.tsx)

~~~tsx
{
  questions,
  onFinish,
}: {
  questions: { prompt: string; choices: string[] }[]
  onFinish?: (answers: string[]) => void
}
~~~

## Usage

### When to use

Keep questions in a stable order while revising answers so Back returns to the expected prompt.

### When not to use

Avoid treating an intermediate selection as a completed submission because the user can revise earlier answers.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(pointer: coarse)`, `(max-width: 700px)`, `(max-width:320px)`, `(max-width: 900px)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Associate each field with a visible label. Link validation feedback with aria-describedby and test keyboard-only entry.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --control-small, --ease-enter, --ease-exit, --ease-fade, --enter-scale, --fast, --feedback, --float-time, --focus, --fog, --gap-fields, --gap-group, --gap-label, --gap-related, --gray, --grow-delay, --hairline, --hidden, --hover, --indicator, --ink, --ink-motion, --layer-local, --leading-body, --menu, --on-primary, --orange, --pad-y, --paper, --presence-buffer, --press, --pressed, --primary, --red, --rest, --rose, --rule, --secondary, --selected, --shift, --space-1, --space-2, --space-3, --space-4, --space-5, --space-6, --text-display, --text-hero, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --float-time, --grow-delay, --ink-motion, --menu, --presence-buffer, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, motion.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Radio Group

## Description

Choose one setting using arrow keys. The concentric indicator identifies the selected resolution.

## Examples

[Live example](http://localhost:4000/artifact#radio-group)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { RadioGroup } from "./artifact/controls"

import { Field } from "./artifact/forms"

export default function Example() {
  return (
    <div className="am">
      <Field legend="Resolution">
        <RadioGroup
          label="Resolution"
          items={["1×", "2×", "3×"]}
          defaultValue="2×"
        />
      </Field>
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Radio Group” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Resolution · Restricted · Disabled

## States

Initial attributes by example, including nested controls

- **Resolution** · checked=false, checked=true, checked
- **Restricted** · checked=true, checked, disabled, checked=false
- **Disabled** · disabled, checked=false, checked=true, checked

Related selectors include `[data-state="unchecked"]`, `[data-state="checked"]`, `[data-plate="21"]`.

## Props

**RadioGroup** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  size,
  label,
  items,
  disabledItems,
  ...props
}: NamedChoice
~~~

**Field** · [forms.tsx](../../apps/v4/components/artifact/forms.tsx)

~~~tsx
{
  legend,
  help,
  children,
  className = "",
  ...props
}: ComponentProps<"fieldset"> & { legend: ReactNode; help?: ReactNode }
~~~

## Usage

### When to use

Give the set a shared legend such as Resolution so the choices read as answers to one question.

### When not to use

Avoid unrelated preferences in one set because choosing one clears the previous selection.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(pointer: coarse)`, `(max-width: 700px)`, `(max-width:320px)`, `(max-width: 900px)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Associate each field with a visible label. Link validation feedback with aria-describedby and test keyboard-only entry.

## Tokens

--arrival, --control-gap, --control-height, --control-icon, --ease-enter, --ease-exit, --ease-fade, --enter-scale, --float-time, --focus, --fog, --font-sans, --gap-fields, --gap-group, --gap-label, --gap-related, --gray, --grow-delay, --hairline, --hidden, --indicator, --ink, --leading-body, --menu, --orange, --presence-buffer, --press, --pressed, --rest, --rule, --shift, --space-1, --space-2, --space-3, --space-4, --space-5, --space-6, --text-small, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --float-time, --grow-delay, --menu, --presence-buffer, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · base.css, control-motion.css, documents.css, forms.css, layers.css, motion.css, press.css, print.css, responsive.css, showcase.css, surface-motion.css

# Rating

## Description

Select a score with native radio controls, including arrow-key navigation.

## Examples

[Live example](http://localhost:4000/artifact#rating)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { Rating } from "./artifact/advanced-forms"

export default function Example() {
  return (
    <div className="am">
      <Rating label="Proof quality" defaultValue={3} />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Rating” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Quality · Compact

## States

Initial attributes by example, including nested controls

- **Quality** · checked

Related selectors include `[data-lit="true"]`.

## Props

**Rating** · [advanced-forms.tsx](../../apps/v4/components/artifact/advanced-forms.tsx)

~~~tsx
{
  label,
  name,
  max = 5,
  required,
  size,
  disabled,
  ...binding
}: Control & Binding<number> & { max?: number; required?: boolean }
~~~

## Usage

### When to use

Label the quality being rated and keep the scale consistent so scores remain comparable.

### When not to use

Avoid selecting a middle score by default in a new survey because untouched responses could skew the result.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Associate each field with a visible label. Link validation feedback with aria-describedby and test keyboard-only entry.

## Tokens

--control-font, --control-gap, --control-height, --control-radius, --disabled, --ease, --ease-enter, --ease-fade, --error, --fast, --focus, --gray, --hairline, --hover, --menu, --mono, --motion, --motion-strength, --primary, --rule, --shift

Motion · Related transition and animation variables include --ease, --ease-enter, --ease-fade, --fast, --menu, --motion. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-forms.css, collection-motion.css

# Reaction Bar

## Description

Toggle independent reactions and update their totals.

## Examples

[Live example](http://localhost:4000/artifact#reaction-bar)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Heart, Star, ThumbsUp } from "lucide-react"

import { ReactionBar } from "./artifact/interactions"

function Reactions() {
  const [votes, set] = useState<string[]>([])
  return (
    <div className="am-stack">
      <strong>Field notes / Edition 06</strong>
      <ReactionBar
        items={[
          { id: "like", label: "Like", icon: <ThumbsUp />, count: 9 },
          { id: "heart", label: "Love", icon: <Heart />, count: 4 },
          { id: "star", label: "Star", icon: <Star />, count: 2 },
        ].map((r) => ({
          ...r,
          count: r.count + Number(votes.includes(r.id)),
          active: votes.includes(r.id),
        }))}
        onToggle={(id) =>
          set(
            votes.includes(id) ? votes.filter((v) => v !== id) : [...votes, id]
          )
        }
      />
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Reactions />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Reaction Bar” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Votes

## States

Initial attributes by example, including nested controls

- **Votes** · pressed=false

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[aria-hidden]`, `[data-open="false"]`, `:disabled`.

## Props

**ReactionBar** · [interactions.tsx](../../apps/v4/components/artifact/interactions.tsx)

~~~tsx
{
  items,
  onToggle,
}: {
  items: readonly {
    id: string
    label: string
    icon: ReactNode
    count: number
    active: boolean
  }[]
  onToggle: (id: string) => void
}
~~~

## Usage

### When to use

Update the chosen reaction’s count and selected state together so a second press reverses the vote.

### When not to use

Avoid clearing other reactions when one is selected because each represents an independent response.

### Rules

Interactions · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Keep a visible keyboard alternative to gestures. Test rapid reversals and reduced motion before shipping.

## Tokens

--compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease, --ease-enter, --ease-fade, --fast, --feedback, --gap-related, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --menu, --motion, --number-font, --numeric, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --slow, --space-1, --space-2, --tracking-body, --tracking-tight, --weight-medium

Motion · Related transition and animation variables include --ease, --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --motion, --press, --slow. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, workspace.css

# Reorderable List

## Description

Reorder a print run by dragging a row or using its up and down buttons.

## Examples

[Live example](http://localhost:4000/artifact#reorderable-list)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { ReorderableList } from "./artifact/press"

function Order() {
  const [items, set] = useState([
    "North wall",
    "Glasshouse",
    "Signal path",
    "Passage",
  ])
  return (
    <ReorderableList
      items={items.map((title) => ({ id: title, title }))}
      onChange={set}
    />
  )
}

export default function Example() {
  return (
    <div className="am">
      <Order />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Reorderable List” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Sequence

## States

Initial attributes by example, including nested controls

- **Sequence** · disabled

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `[data-drag="true"]`, `:disabled`.

## Props

**ReorderableList** · [press.tsx](../../apps/v4/components/artifact/press.tsx)

~~~tsx
{
  items,
  onChange,
  label = "Print order",
}: {
  items: readonly { id: string; title: string }[]
  onChange: (ids: string[]) => void
  label?: string
}
~~~

## Usage

### When to use

Map the ordered IDs from onChange back to the source records so keyboard and drag moves produce the same sequence.

### When not to use

Avoid using array positions as IDs because positions change after every move.

### Rules

Motion lab · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Check keyboard operation, the reduced-motion setting and clear text equivalents for graphics. Keep every drag action available without a pointer.

## Tokens

--compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease-enter, --ease-fade, --fast, --feedback, --gap-label, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --menu, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --space-1, --space-2, --text-small, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, press.css, print.css, showcase.css, studio.css, workspace.css

# Reply Composer

## Description

Switch between reply and note drafts. Append a template or post with Ctrl or Command and Enter.

## Examples

[Live example](http://localhost:4000/artifact#reply-composer)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { ReplyComposer } from "./artifact/dispatch"

function ReplyDemo() {
  const [last, set] = useState("")
  return (
    <div className="am-stack">
      <ReplyComposer onPost={(m) => set(m.kind + " / " + m.body)} />
      <p role="status" style={{ overflowWrap: "anywhere" }}>
        {last || "Local preview"}
      </p>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <ReplyDemo />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Reply Composer” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Draft

## States

Initial attributes by example, including nested controls

- **Draft** · checked=true, checked=false, disabled

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[data-state="off"]`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`, `[data-radix-aspect-ratio-wrapper]`.

## Props

**ReplyComposer** · [dispatch.tsx](../../apps/v4/components/artifact/dispatch.tsx)

~~~tsx
{
  onPost,
}: {
  onPost: (message: DispatchMessage) => void
}
~~~

## Usage

### When to use

Route posted messages by kind so internal notes stay separate from customer replies.

### When not to use

Avoid sending every body through the reply channel because that can disclose private notes.

### Rules

Motion lab · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `in-app (max-width:23rem)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Check keyboard operation, the reduced-motion setting and clear text equivalents for graphics. Keep every drag action available without a pointer.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --coral, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --float-time, --fog, --gap-fields, --gap-label, --gap-related, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --menu, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --sheet-radius, --space-1, --space-2, --space-3, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --float-time, --ink-motion, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, dispatch.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Resizable

## Description

Drag the perforated divider or focus it and press arrow keys. Each panel keeps a minimum share.

## Examples

[Live example](http://localhost:4000/artifact#resizable)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { Print } from "./artifact/graphics"

import { Resizable, ScrollArea } from "./artifact/layers"

const catalogue = ["North face", "Interference", "Orbit"]

const people = ["Mira Chen", "Ali Soto", "Teo Reed", "Noa Ellis"]

function ArchiveList({ peopleOnly = false }: { peopleOnly?: boolean }) {
  const items = peopleOnly ? people : catalogue
  return (
    <div className="am-index-list">
      <ScrollArea label={peopleOnly ? "Contributors" : "Proof register"}>
        {Array.from({ length: 12 }, (_, i) => (
          <p key={i}>
            <small>{String(i + 1).padStart(2, "0")}</small>
            {items[i % items.length]}
          </p>
        ))}
      </ScrollArea>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Resizable first={<Print scene={1} />} second={<ArchiveList />} />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Resizable” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Register · Compare

## States


Related selectors include `[data-dark="true"]`, `:focus-visible`, `[data-scene="0"]`, `:hover`, `[data-radix-scroll-area-viewport]`, `[data-orientation="vertical"]`, `:active`.

## Props

**Print** · [graphics.tsx](../../apps/v4/components/artifact/graphics.tsx)

~~~tsx
{ scene = 0 }: { scene?: number }
~~~

**Resizable** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{
  first,
  second,
}: {
  first: ReactNode
  second: ReactNode
}
~~~

**ScrollArea** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{
  children,
  label = "Scrollable list",
}: {
  children: ReactNode
  label?: string
}
~~~

## Usage

### When to use

Give each side enough room for its smallest usable layout so both panes remain operable at the limits.

### When not to use

Avoid placing an overlay over the divider because it blocks dragging and hides the focus cue.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)`, `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.

## Tokens

--control-font, --control-height, --control-icon, --control-small, --dot, --ease, --ease-enter, --ease-fade, --focus, --gap-related, --hairline, --lilac, --menu, --motion, --motion-strength, --numeric, --pattern, --pitch, --press, --rule, --scroll-size, --scroll-thumb, --scroll-track, --slow, --space-1, --space-2, --space-3, --unit

Motion · Related transition and animation variables include --ease, --ease-enter, --ease-fade, --hairline, --menu, --motion, --press, --slow. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · base.css, catalogue.css, editions.css, layers.css, scrollbars.css, surface-motion.css

# Resolution Toggle

## Description

Resolve or reopen a request with an animated action icon.

## Examples

[Live example](http://localhost:4000/artifact#resolution-toggle)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { ResolutionToggle } from "./artifact/dispatch"

function ResolveDemo() {
  const [value, set] = useState(false)
  return <ResolutionToggle resolved={value} onChange={set} />
}

export default function Example() {
  return (
    <div className="am">
      <ResolveDemo />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Resolution Toggle” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Request

## States


Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`.

## Props

**ResolutionToggle** · [dispatch.tsx](../../apps/v4/components/artifact/dispatch.tsx)

~~~tsx
{
  resolved,
  onChange,
}: {
  resolved: boolean
  onChange: (next: boolean) => void
}
~~~

## Usage

### When to use

Bind resolved to the displayed request so reopening changes the correct record.

### When not to use

Avoid deriving resolution from priority because a low-priority request may still need action.

### Rules

Motion lab · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Check keyboard operation, the reduced-motion setting and clear text equivalents for graphics. Keep every drag action available without a pointer.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease-enter, --ease-fade, --fast, --feedback, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --menu, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --space-1, --space-2, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, dispatch.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, workspace.css

# Responsive Sidebar

## Description

Collapse a labelled workspace rail while keeping every destination accessible by name.

## Examples

[Live example](http://localhost:4000/artifact#responsive-sidebar)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Bell, Columns3, Folder, LayoutGrid } from "lucide-react"

import {
  DockNavigation,
  MobileNavigation,
  ResponsiveSidebar,
  StatusBar,
} from "./artifact/workspace"

const sections = [
  { id: "overview", label: "Overview", icon: <LayoutGrid /> },
  { id: "board", label: "Queue", icon: <Columns3 /> },
  { id: "files", label: "Files", icon: <Folder /> },
  { id: "inbox", label: "Inbox", icon: <Bell /> },
]

function Navigate({
  mode,
  collapsed = false,
}: {
  mode: "sidebar" | "dock" | "mobile"
  collapsed?: boolean
}) {
  const [current, onNavigate] = useState("overview")
  const nav = { items: sections, current, onNavigate }
  return (
    <div className="am-stack">
      {mode === "sidebar" ? (
        <ResponsiveSidebar {...nav} defaultCollapsed={collapsed} />
      ) : mode === "dock" ? (
        <DockNavigation {...nav} />
      ) : (
        <MobileNavigation {...nav} />
      )}
      <StatusBar
        tone="info"
        status={sections.find((x) => x.id === current)!.label}
      />
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Navigate mode="sidebar" />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Responsive Sidebar” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Expanded · Compact

## States

Initial attributes by example, including nested controls

- **Expanded** · pressed=false, current=page
- **Compact** · pressed=true, current=page

Related selectors include `[data-collapsed="true"]`, `[data-collapsed="false"]`, `[aria-pressed]`, `[data-tone="warning"]`, `[data-tone="info"]`, `[data-tone="error"]`.

## Props

**DockNavigation** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
props: NavigationProps
~~~

**MobileNavigation** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
props: NavigationProps
~~~

**ResponsiveSidebar** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
{
  defaultCollapsed = false,
  ...props
}: NavigationProps & { defaultCollapsed?: boolean }
~~~

**StatusBar** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
{
  status,
  tone = "success",
  children,
}: {
  status: string
  tone?: "success" | "warning" | "error" | "info"
  children?: ReactNode
}
~~~

## Usage

### When to use

Keep the same destination names and active item in wide and compact layouts so navigation stays predictable.

### When not to use

Avoid stripping accessible names when hiding text because icon-only destinations need labels.

### Rules

Navigation · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `am-rail (max-width: 7rem)`, `am-workspace (max-width:34rem)`, `(pointer: coarse)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Give each navigation landmark a distinct name. Mark the current destination and keep focus visible when layouts collapse.

## Tokens

--control-gap, --control-height, --control-large, --control-pad, --control-radius, --ease-enter, --error, --fog, --gap-label, --gap-related, --gray, --hover, --info, --ink-motion, --menu-shadow, --nav-height, --on-primary, --paper, --press, --pressed, --primary, --sheet-radius, --space-1, --space-12, --space-2, --space-3, --success, --text-caption, --text-small, --warning

Motion · Related transition and animation variables include --control-pad, --ease-enter, --ink-motion, --press, --space-1. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · control-motion.css, navigation-motion.css, workspace.css

# Scroll Area

## Description

A marked scrollbar tracks your position. Focus the register for keyboard scrolling.

## Examples

[Live example](http://localhost:4000/artifact#scroll-area)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { ScrollArea } from "./artifact/layers"

const catalogue = ["North face", "Interference", "Orbit"]

const people = ["Mira Chen", "Ali Soto", "Teo Reed", "Noa Ellis"]

function ArchiveList({ peopleOnly = false }: { peopleOnly?: boolean }) {
  const items = peopleOnly ? people : catalogue
  return (
    <div className="am-index-list">
      <ScrollArea label={peopleOnly ? "Contributors" : "Proof register"}>
        {Array.from({ length: 12 }, (_, i) => (
          <p key={i}>
            <small>{String(i + 1).padStart(2, "0")}</small>
            {items[i % items.length]}
          </p>
        ))}
      </ScrollArea>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <ArchiveList />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Scroll Area” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Proofs · Contributors

## States


Related selectors include `[data-radix-scroll-area-viewport]`, `:focus-visible`, `[data-orientation="vertical"]`, `:hover`, `:active`.

## Props

**ScrollArea** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{
  children,
  label = "Scrollable list",
}: {
  children: ReactNode
  label?: string
}
~~~

## Usage

### When to use

Name the region after its contents so keyboard users can distinguish adjacent registers.

### When not to use

Avoid nesting vertical scrollers around the same list because users can lose track of which region moves.

### Rules

Navigation · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Give each navigation landmark a distinct name. Mark the current destination and keep focus visible when layouts collapse.

## Tokens

--control-font, --control-height, --ease-enter, --focus, --gap-related, --hairline, --menu, --numeric, --rule, --scroll-size, --scroll-thumb, --scroll-track, --space-1, --space-2, --space-3

Motion · Related transition and animation variables include --ease-enter, --hairline, --menu. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · base.css, layers.css, scrollbars.css, surface-motion.css

# Search Toolbar

## Description

Combine full-text search with field rules.

## Examples

[Live example](http://localhost:4000/artifact#search-toolbar)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { editions, columns } from "./artifact/advanced-data-spec"

import { useState } from "react"

import {
  DescriptionList,
  FilterBuilder,
  matchesFilter,
  SearchToolbar,
  type FilterRule,
} from "./artifact/advanced-data"

function FilterDemo({ search = false }: { search?: boolean }) {
  const [query, setQuery] = useState("")
  const [rules, setRules] = useState<FilterRule[]>(
    search ? [] : [{ field: "copies", op: "gt", value: "100" }]
  )
  const hits = editions.filter(
    (e) =>
      columns.some((c) =>
        String(c.value(e)).toLowerCase().includes(query.toLowerCase())
      ) &&
      rules.every((r) =>
        matchesFilter(columns.find((c) => c.id === r.field)?.value(e), r)
      )
  )
  return (
    <div className="am-stack">
      {search ? (
        <SearchToolbar
          fields={columns}
          rules={rules}
          onRulesChange={setRules}
          query={query}
          onQueryChange={setQuery}
        />
      ) : (
        <FilterBuilder fields={columns} rules={rules} onChange={setRules} />
      )}
      <small role="status">{hits.length} editions</small>
      <DescriptionList
        items={hits.map((e) => ({
          label: e.name,
          value: e.copies + " copies",
        }))}
      />
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <FilterDemo search />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Search Toolbar” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Edition finder

## States

Initial attributes by example, including nested controls

- **Edition finder** · expanded=false

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-type="password"]`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-error="true"]`, `[data-open="false"]`, `:disabled`.

## Props

**DescriptionList** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
{ items }: { items: readonly Pair[] }
~~~

**FilterBuilder** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
{
  fields,
  rules,
  onChange,
}: {
  fields: readonly Option[]
  rules: readonly FilterRule[]
  onChange: (rules: FilterRule[]) => void
}
~~~

**SearchToolbar** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
{
  query,
  onQueryChange,
  fields,
  rules,
  onRulesChange,
  children,
}: {
  query: string
  onQueryChange: (query: string) => void
  fields: readonly Option[]
  rules: readonly FilterRule[]
  onRulesChange: (rules: FilterRule[]) => void
  children?: ReactNode
}
~~~

## Usage

### When to use

Apply the query and field rules to the same source rows so every displayed result meets the active filters.

### When not to use

Avoid searching only the current page because matching records on later pages would disappear.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width:320px)`, `(pointer: coarse)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --control-small, --ease-enter, --ease-fade, --error, --fast, --feedback, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --font-sans, --gap-fields, --gap-label, --gap-related, --gray, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --line, --menu, --mono, --numeric, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --sheet-radius, --space-1, --space-2, --space-3, --space-6, --text-caption, --text-small, --touch-input-size, --tracking-body, --tracking-mono, --unit, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-fade, --fast, --feedback, --float-time, --ink-motion, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, workspace.css

# Segmented Measurement

## Description

Quantize a reading against its maximum with a text equivalent.

## Examples

[Live example](http://localhost:4000/artifact#segmented-measurement)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { SegmentedMeasurement } from "./artifact/impressions"

export default function Example() {
  return (
    <div className="am">
      <SegmentedMeasurement label="Input gain" value={76} unit="%" />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Segmented Measurement” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Gain

## States


Related selectors include `[data-lit="true"]`, `[data-lit="false"]`.

## Props

**SegmentedMeasurement** · [impressions.tsx](../../apps/v4/components/artifact/impressions.tsx)

~~~tsx
{
  value,
  max = 100,
  label,
  segments = 20,
  unit = "",
}: {
  value: number
  max?: number
  label: string
  segments?: number
  unit?: string
}
~~~

## Usage

### When to use

Set the maximum and unit to match the instrument so a filled strip has a clear meaning.

### When not to use

Avoid deriving precise readings from the lit segment count because segment boundaries round the display.

### Rules

Print · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Check wrapping at 320px and the containing panel width. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Keep record identifiers in text. Describe meaningful graphics and hide duplicate marks from assistive technology.

## Tokens

--control-height, --ease-enter, --ease-fade, --gap-label, --line, --menu, --motion-strength, --position, --press, --primary, --space-1, --stagger

Motion · Related transition and animation variables include --ease-enter, --ease-fade, --menu, --position, --press, --stagger. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · collection-motion.css, print.css

# Select

## Description

Open the numbered directory, then type a name or move with arrow keys. The selection carries a check mark.

## Examples

[Live example](http://localhost:4000/artifact#select)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Combobox, Select } from "./artifact/controls"

const inks = [
  "Ultramarine",
  "Vermilion",
  "Graphite",
  "Ochre",
  "Viridian",
  "Violet",
]

function Choice({
  search = false,
  size = "medium",
}: {
  search?: boolean
  size?: "small" | "medium" | "large"
}) {
  const [ink, set] = useState(search ? "" : "Ultramarine")
  const Control = search ? Combobox : Select
  return (
    <div className="am-stack">
      <div className="am-row">
        <small>Ink register</small>
        <small>06 inks</small>
      </div>
      <Control
        label={search ? "Search pigments" : "Primary ink"}
        items={inks}
        defaultValue={search ? undefined : "Ultramarine"}
        onValueChange={set}
        size={size}
        disabledItems={["Ochre"]}
      />
      <output className="am-form-status">
        {ink ? "Selected / " + ink : "No ink selected"}
      </output>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Choice />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Select” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Register · Small · Large · Disabled

## States

Initial attributes by example, including nested controls

- **Register** · expanded=false, haspopup=listbox
- **Small** · expanded=false, haspopup=listbox
- **Large** · expanded=false, haspopup=listbox
- **Disabled** · disabled, expanded=false, haspopup=listbox

Related selectors include `[data-highlighted]`, `[data-selected="true"]`, `[aria-expanded="true"]`, `[data-success="true"]`.

## Props

**Combobox** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  size,
  items,
  label,
  swatches,
  value,
  defaultValue,
  onValueChange,
  disabledItems,
  ...props
}: DirectoryProps & { readOnly?: boolean }
~~~

**Select** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  size,
  items,
  label,
  swatches,
  disabledItems,
  ...props
}: DirectoryProps
~~~

## Usage

### When to use

Give options distinct names so type-ahead can locate the intended entry.

### When not to use

Avoid putting commands among stored choices because selecting an option represents a value change.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(pointer: coarse)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Associate each field with a visible label. Link validation feedback with aria-describedby and test keyboard-only entry.

## Tokens

--anchor-width, --arrival, --available-height, --available-width, --calendar-width, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --control-small, --ease-enter, --ease-exit, --ease-fade, --error, --exit-time, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --fog, --font-sans, --gap-fields, --gap-label, --gray, --grow-delay, --hairline, --hidden, --indicator-motion, --ink, --ink-motion, --layer-alpha, --layer-ease, --layer-offset, --layer-popover, --layer-scale, --layer-time, --leading-body, --leave-time, --lilac, --menu, --menu-shadow, --mono, --pad-y, --paper, --popup-gutter, --popup-limit, --popup-width, --presence-buffer, --press, --pressed, --radix-popper-available-height, --radix-popper-available-width, --radix-popper-transform-origin, --radix-select-trigger-width, --rest, --rule, --shadow, --sheet-radius, --shift, --space-1, --space-10, --space-2, --space-3, --space-4, --space-5, --space-6, --stagger, --success, --text-micro, --text-small, --text-title, --touch-input-size, --tracking-body, --tracking-mono, --transform-origin, --unit, --weight-bold, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --float-time, --grow-delay, --indicator-motion, --ink-motion, --layer-ease, --layer-time, --leave-time, --menu, --presence-buffer, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · base.css, control-motion.css, documents.css, forms.css, layers.css, motion.css, print.css, responsive.css, surface-motion.css

# Separator

## Description

Switch between a fine rule and a print divider. The registration tick or perforations follow the reading axis.

## Examples

[Live example](http://localhost:4000/artifact#separator)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Button } from "./artifact/controls"

import { Separator } from "./artifact/documents"

function Rules({ vertical = false }: { vertical?: boolean }) {
  const [plain, set] = useState(false)
  return (
    <div className="am-stack">
      <div
        className={
          vertical ? "am-flex am-separation" : "am-stack am-separation"
        }
      >
        <div>
          <small>Edition</small>
          <strong>04</strong>
        </div>
        <Separator
          decorative={false}
          orientation={vertical ? "vertical" : "horizontal"}
          variant={plain ? "rule" : vertical ? "perforated" : "register"}
        />
        <div>
          <small>Copies</small>
          <strong>250</strong>
        </div>
      </div>
      <Button kind="text" onClick={() => set(!plain)}>
        {plain ? "Use printed rule" : "Use fine rule"}
      </Button>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Rules />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Separator” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Horizontal · Vertical

## States


Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-orientation="horizontal"]`, `[data-orientation="vertical"]`, `[data-variant="perforated"]`, `[data-variant="register"]`, `[data-variant="rule"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`, `[data-plate="21"]`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**Separator** · [documents.tsx](../../apps/v4/components/artifact/documents.tsx)

~~~tsx
{
  variant = "rule",
  orientation = "horizontal",
  className = "",
  ...props
}: ComponentProps<typeof Rule.Root> & {
  variant?: "rule" | "perforated" | "register"
}
~~~

## Usage

### When to use

Align the separator with the boundary between related groups so readers can follow the reading order.

### When not to use

Avoid using a decorative divider as the only section label because it cannot explain the content.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width: 700px)`, `(max-width:320px)`, `(max-width: 900px)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --ease-enter, --ease-fade, --fast, --feedback, --float-time, --fog, --gap-fields, --gap-group, --gap-label, --gap-related, --grow-delay, --hairline, --hidden, --hover, --ink, --ink-motion, --layer-local, --leading-body, --line, --menu, --on-primary, --pad-y, --paper, --pitch, --presence-buffer, --press, --pressed, --primary, --red, --rest, --rose, --rule, --secondary, --selected, --shift, --space-1, --space-2, --space-3, --space-4, --space-5, --space-6, --text-title, --tracking-body, --tracking-tight, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-fade, --fast, --feedback, --float-time, --grow-delay, --ink-motion, --menu, --presence-buffer, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, motion.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Settings Layout

## Description

Edit preferences across sections without losing unsaved values.

## Examples

[Live example](http://localhost:4000/artifact#settings-layout)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Entry, Lever } from "./artifact/controls"

import { SettingsLayout } from "./artifact/workspace"

function Preferences({ start = "profile" }: { start?: string }) {
  const [current, onChange] = useState(start)
  return (
    <SettingsLayout
      current={current}
      onChange={onChange}
      items={[
        {
          id: "profile",
          label: "Profile",
          content: <Entry label="Studio name" defaultValue="Tidewatch" />,
        },
        {
          id: "alerts",
          label: "Alerts",
          content: (
            <label>
              <Lever defaultChecked />
              Email proofs
            </label>
          ),
        },
      ]}
    />
  )
}

export default function Example() {
  return (
    <div className="am">
      <Preferences />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Settings Layout” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Profile · Alerts

## States

Initial attributes by example, including nested controls

- **Profile** · current=true, current=false, checked=true, checked
- **Alerts** · current=false, current=true, checked=true, checked

Related selectors include `[data-state="checked"]`, `[data-choice]`, `[data-type="password"]`, `:focus-visible`, `[data-error="true"]`.

## Props

**Entry** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  label,
  size,
  leading,
  trailing,
  error,
  ...props
}: Omit<ComponentProps<"input">, "size"> & {
  size?: number | ControlSize
  label: string
  leading?: ReactNode
  trailing?: ReactNode
  error?: string
}
~~~

**Lever** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  size,
  onClick,
  ...props
}: ComponentProps<typeof Switch.Root> & { size?: ControlSize }
~~~

**SettingsLayout** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
{
  items,
  current,
  onChange,
  label = "Settings",
  empty = "No settings",
}: Sections
~~~

## Usage

### When to use

Keep drafts above the section switcher so moving between preferences preserves edits.

### When not to use

Avoid displaying a saved state on section change because navigation alone cannot confirm persistence.

### Rules

Navigation · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(pointer: coarse)`, `(max-width:320px)`, `am-detail (max-width:34rem)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Give each navigation landmark a distinct name. Mark the current destination and keep focus visible when layouts collapse.

## Tokens

--arrival, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --ease-enter, --ease-fade, --ease-move, --enter-scale, --error, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --fog, --font-sans, --gap-fields, --gap-label, --gap-related, --gray, --hairline, --hidden, --hover, --ink, --ink-motion, --ink-time, --inset-nested, --leading-body, --lever-height, --lever-inset, --line, --menu, --mono, --nav-height, --on-primary, --pad-y, --panel-time, --paper, --pressed, --primary, --quiet, --red, --rule, --sheet-radius, --shift, --space-1, --space-2, --space-3, --space-6, --stock, --text-caption, --text-small, --touch-input-size, --tracking-body, --tracking-mono, --unit, --weight-medium, --weight-normal

Motion · Related transition and animation variables include --arrival, --control-pad, --ease-enter, --ease-fade, --ease-move, --float-time, --ink-motion, --ink-time, --menu, --panel-time, --space-1. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, control-motion.css, documents.css, editions.css, forms.css, navigation-motion.css, press.css, print.css, responsive.css, workspace.css

# Sheet

## Description

An edge sheet places specifications beside the current record. Close the sheet or press Escape to return.

## Examples

[Live example](http://localhost:4000/artifact#sheet)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { Button } from "./artifact/controls"

import { Print } from "./artifact/graphics"

import { Sheet } from "./artifact/layers"

const paper = {
  Materials: "Cotton rag, 240 gsm. Grain runs parallel to the binding.",
  Process: "Two impressions, first carbon black and then vermilion.",
  Edition: "Twenty-four numbered copies.",
}

export default function Example() {
  return (
    <div className="am">
      <Sheet
        title="Plate record"
        trigger={<Button kind="quiet">Open sheet</Button>}
      >
        <Print />
        <p>{paper.Materials}</p>
      </Sheet>
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Sheet” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Plate · Index

## States

Initial attributes by example, including nested controls

- **Plate** · haspopup=dialog, expanded=false
- **Index** · haspopup=dialog, expanded=false

Related selectors include `[data-layout="compact"]`, `[data-dark="true"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-scene="0"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `[data-expandable]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**Print** · [graphics.tsx](../../apps/v4/components/artifact/graphics.tsx)

~~~tsx
{ scene = 0 }: { scene?: number }
~~~

**Sheet** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
props: Surface
~~~

## Usage

### When to use

Show the selected record’s name alongside its specifications so the edge panel has a clear subject.

### When not to use

Avoid switching records silently while the sheet is open because edits could land on the wrong item.

### Rules

Overlays · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Name the surface from its heading. Verify Escape dismissal and focus return to the opener at every preview width.

## Tokens

--compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease, --ease-enter, --ease-fade, --fast, --feedback, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --lilac, --menu, --motion, --motion-strength, --on-primary, --pad-y, --paper, --pattern, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --slow, --space-1, --space-2, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --ease, --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --motion, --press, --slow. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, motion.css, navigation-motion.css, print.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Sidebar

## Description

Choose a section by its icon or label. Collapse the index into a compact rail while retaining its active mark.

## Examples

[Live example](http://localhost:4000/artifact#sidebar)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { Sidebar } from "./artifact/surfaces"

const sections = ["Overview", "Collections", "Plates", "Notes"]

export default function Example() {
  return (
    <div className="am">
      <Sidebar items={sections} counts={{ Plates: 24, Notes: 6 }} />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Sidebar” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Expanded · Compact

## States

Initial attributes by example, including nested controls

- **Expanded** · expanded=true, current=true, current=false, expanded=false
- **Compact** · expanded=false, current=true, current=false

Related selectors include `:hover`, `[aria-current="true"]`, `[data-compact="true"]`, `[data-state="open"]`, `[data-removable="true"]`, `:focus-visible`.

## Props

**Sidebar** · [surfaces.tsx](../../apps/v4/components/artifact/surfaces.tsx)

~~~tsx
{
  items,
  defaultCompact = false,
  counts,
  onChange,
}: {
  items: string[]
  onChange?: (v: string) => void
  defaultCompact?: boolean
  counts?: Record<string, number>
}
~~~

## Usage

### When to use

Associate counts with their section names so badges stay attached when destinations move.

### When not to use

Avoid relying on badge totals as labels because counts change independently of the destination.

### Rules

Navigation · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width:320px)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Give each navigation landmark a distinct name. Mark the current destination and keep focus visible when layouts collapse.

## Tokens

--acid, --arrival, --control-font, --control-gap, --control-height, --control-pad, --control-radius, --ease-enter, --ease-exit, --ease-fade, --enter-scale, --field-fill, --float-time, --gap-group, --gap-label, --gap-related, --gray, --green, --hairline, --hidden, --hover, --icon, --ink, --ink-motion, --leading-body, --lift, --mark-large, --menu, --mono, --motion, --panel-time, --paper, --press, --pressed, --print-ink, --rest, --selected, --shift, --space-1, --space-2, --space-3, --space-4, --space-5, --text-heading, --text-lead, --text-micro, --tracking-body, --tracking-tight, --unit, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --float-time, --ink-motion, --menu, --motion, --panel-time, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · base.css, control-motion.css, documents.css, layers.css, navigation-motion.css, print.css, responsive.css, surface-motion.css

# Signature Pad

## Description

Draw a mark, undo individual strokes or type initials without a pointer.

## Examples

[Live example](http://localhost:4000/artifact#signature-pad)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { SignaturePad, type Mark } from "./artifact/press"

function Sign() {
  const [mark, set] = useState<Mark>({ initials: "", strokes: [] })
  return <SignaturePad value={mark} onChange={set} />
}

export default function Example() {
  return (
    <div className="am">
      <Sign />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Signature Pad” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Mark

## States

Initial attributes by example, including nested controls

- **Mark** · disabled

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`.

## Props

**SignaturePad** · [press.tsx](../../apps/v4/components/artifact/press.tsx)

~~~tsx
{
  value,
  onChange,
}: {
  value: Mark
  onChange: (mark: Mark) => void
}
~~~

## Usage

### When to use

Offer typed initials alongside drawing so people without a pointer can leave a mark.

### When not to use

Avoid rasterizing the mark after each stroke because undo needs separate stroke data.

### Rules

Motion lab · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Check keyboard operation, the reduced-motion setting and clear text equivalents for graphics. Keep every drag action available without a pointer.

## Tokens

--compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease-enter, --ease-fade, --fast, --feedback, --fog, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --line, --menu, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --space-1, --space-2, --text-small, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, press.css, print.css, showcase.css, studio.css, workspace.css

# Skeleton

## Description

Variable dot density indicates pending text or artwork. Finish the preview to replace the placeholder.

## Examples

[Live example](http://localhost:4000/artifact#skeleton)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState, type ReactNode } from "react"

import { Check } from "lucide-react"

import { Button } from "./artifact/controls"

import { Skeleton } from "./artifact/forms"

function Pending({ children }: { children: ReactNode }) {
  const [loading, set] = useState(true)
  return (
    <div className="am-stack">
      {loading ? (
        children
      ) : (
        <div className="am-optical" role="status" key="ready">
          <Check />
          Proof ready
        </div>
      )}
      <Button kind="quiet" onClick={() => set(!loading)}>
        {loading ? "Finish preview" : "Load again"}
      </Button>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Pending>
        <Skeleton />
      </Pending>
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Skeleton” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Text · Plate · Line

## States


Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-shape="line"]`, `[data-shape="plate"]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**Skeleton** · [forms.tsx](../../apps/v4/components/artifact/forms.tsx)

~~~tsx
{
  shape = "text",
  label = "Loading",
}: {
  shape?: "text" | "plate" | "line"
  label?: string
}
~~~

## Usage

### When to use

Match the placeholder footprint to the incoming text or image so loading causes minimal movement.

### When not to use

Avoid leaving the skeleton visible after a failed request because it suggests work is still pending.

### Rules

Feedback · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Announce updates with a polite live region. Avoid stealing focus for background work or relying on pigment alone.

## Tokens

--compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --cycle, --ease-enter, --ease-fade, --ease-move, --fast, --feedback, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --menu, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --sheet-radius, --space-1, --space-2, --text-lead, --tracking-body, --unit, --weight-medium

Motion · Related transition and animation variables include --cycle, --ease-enter, --ease-fade, --ease-move, --fast, --feedback, --ink-motion, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, workspace.css

# Slope Chart

## Description

Trace changes in ranking between two weeks. Choose a channel on either side to compare its volume.

## Examples

[Live example](http://localhost:4000/artifact#slope-chart)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { SlopeChart, type EditionDay } from "./artifact/insights"

const ledger = [
  [96, 31, 44, 4, 12, 7],
  [112, 39, 0, 0, 21, 16],
  [87, 27, 61, 4, 40, 30],
  [113, 33, 40, 6, 15, 11],
  [94, 22, 92, 7, 36, 21],
  [58, 17, 0, 0, 81, 37],
  [75, 23, 14, 1, 82, 54],
  [72, 27, 64, 5, 10, 7],
  [105, 51, 41, 2, 19, 11],
  [131, 64, 0, 0, 25, 10],
  [135, 47, 100, 11, 42, 30],
  [179, 64, 64, 4, 60, 27],
  [109, 35, 0, 0, 68, 39],
  [80, 28, 34, 2, 60, 38],
  [85, 33, 155, 9, 30, 26],
  [64, 20, 140, 8, 17, 12],
  [106, 29, 134, 9, 39, 31],
  [130, 42, 98, 3, 31, 22],
  [100, 30, 196, 12, 51, 31],
  [79, 26, 75, 3, 101, 67],
  [61, 18, 30, 2, 77, 50],
  [112, 46, 96, 5, 9, 4],
  [157, 69, 46, 4, 58, 31],
  [142, 46, 40, 2, 19, 14],
  [164, 56, 98, 8, 41, 23],
  [229, 89, 72, 5, 48, 36],
  [202, 67, 12, 2, 167, 80],
  [137, 60, 24, 1, 119, 60],
]

const days: EditionDay[] = ledger.map(([a, b, c, d, e, f], index) => ({
  date: String(index + 1).padStart(2, "0") + " Nov",
  channels: {
    Online: { copies: a, orders: b },
    Retail: { copies: c, orders: d },
    Studio: { copies: e, orders: f },
  },
}))

const rankings = Object.keys(days[0].channels).map((label) => ({
  label,
  before: days.slice(14, 21).reduce((n, d) => n + d.channels[label].copies, 0),
  after: days.slice(21).reduce((n, d) => n + d.channels[label].copies, 0),
}))

export default function Example() {
  return (
    <div className="am">
      <SlopeChart items={rankings} from="Week 03" to="Week 04" />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Slope Chart” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Channel ranks

## States

Initial attributes by example, including nested controls

- **Channel ranks** · pressed=true, pressed=false

Related selectors include `[data-selected="true"]`, `[aria-pressed="true"]`.

## Props

**SlopeChart** · [insights.tsx](../../apps/v4/components/artifact/insights.tsx)

~~~tsx
{
  items,
  from,
  to,
}: {
  items: readonly RankPoint[]
  from: string
  to: string
}
~~~

## Usage

### When to use

Compare the same channels across two named periods so each slope traces one ranking change.

### When not to use

Avoid connecting entries by sorted position because a change in rank can join different channels.

### Rules

Motion lab · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `in-app (max-width:23rem)`, `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Check keyboard operation, the reduced-motion setting and clear text equivalents for graphics. Keep every drag action available without a pointer.

## Tokens

--arrival, --control-height, --control-radius, --coral, --disabled, --ease, --gap-label, --gap-related, --gray, --hairline, --hover, --ink, --ink-motion, --line, --menu, --number-font, --numeric, --on-primary, --pressed, --primary, --rule, --shift, --space-1, --space-2, --space-4, --text-small, --weight-bold, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease, --ink-motion, --menu. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · insights.css

# Sonner

## Description

Queue independent print notifications. Alt + N focuses the stack. Each item has its own dismiss control.

## Examples

[Live example](http://localhost:4000/artifact#sonner)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useId, useState } from "react"

import { Button } from "./artifact/controls"

import { notify, Sonner, Toast } from "./artifact/layers"

function Dispatch({
  queue = false,
  warning = false,
}: {
  queue?: boolean
  warning?: boolean
}) {
  const [count, set] = useState(0)
  const id = useId()
  const tone = warning ? "warning" : "success"
  const text = warning
    ? "Low ink on press " + (count + 1)
    : "Proof " + (count + 1) + " ready"
  return (
    <div className="am-stack">
      <div className="am-row">
        <small>{queue ? "Queue" : "Notification"}</small>
        <output>{String(count).padStart(2, "0")}</output>
      </div>
      <h3>{warning ? "Ink monitor" : "Proof station"}</h3>
      <Button
        kind="quiet"
        onClick={() => {
          set(count + 1)
          if (queue) notify(id, text, tone)
        }}
      >
        {queue ? "Queue notice" : "Show toast"}
      </Button>
      {queue ? (
        <Sonner id={id} />
      ) : (
        count > 0 && (
          <Toast
            message={{
              id: count,
              text: warning
                ? "Low ink on press " + count
                : "Proof " + count + " ready",
              tone,
            }}
          />
        )
      )}
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Dispatch queue />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Sonner” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Success · Warning

## States


Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `[data-sonner-toaster]`, `[data-sonner-toast]`, `[data-state="closed"]`, `[data-state="open"]`, `[data-swipe]`, `[data-swipe="move"]`, `[data-swipe="end"]`, `[data-removed="true"]`, `[data-swiping="true"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**Sonner** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{ id }: { id: string }
~~~

**Toast** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{
  message,
}: {
  message: { id?: number | string; text: string; tone?: keyof typeof symbols }
}
~~~

## Usage

### When to use

Queue distinct outcomes separately so dismissing one notice preserves the others.

### When not to use

Avoid emitting a notice for every progress tick because the stack can bury actionable updates.

### Rules

Feedback · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Announce updates with a polite live region. Avoid stealing focus for background work or relying on pigment alone.

## Tokens

--compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease-edge, --ease-enter, --ease-exit, --ease-fade, --exit-time, --fast, --feedback, --gap-fields, --gap-related, --hairline, --hidden, --hover, --ink, --ink-motion, --layer-alpha, --layer-ease, --layer-local, --layer-offset, --layer-scale, --layer-time, --layer-toast, --leading-body, --leave-time, --lift, --menu, --motion, --on-primary, --pad-y, --paper, --presence-buffer, --press, --pressed, --primary, --radix-toast-swipe-move-x, --red, --rest, --rose, --rule, --secondary, --selected, --shadow, --slow, --space-1, --space-12, --space-2, --space-3, --space-4, --space-5, --tone, --tracking-body, --unit, --weight-medium

Motion · Related transition and animation variables include --ease-edge, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --ink-motion, --layer-ease, --layer-time, --leave-time, --menu, --presence-buffer, --press, --radix-toast-swipe-move-x, --slow. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, motion.css, navigation-motion.css, print.css, showcase.css, studio.css, workspace.css

# Sparkline

## Description

Show the trajectory and latest observation of a short series.

## Examples

[Live example](http://localhost:4000/artifact#sparkline)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { counts } from "./artifact/advanced-data-spec"

import { Sparkline } from "./artifact/advanced-data"

export default function Example() {
  return (
    <div className="am">
      <Sparkline values={counts} label="Daily shipments" />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Sparkline” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Daily shipments

## States


See the live variants above for behavior.

## Props

**Sparkline** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
{ values, label }: Series
~~~

## Usage

### When to use

Pass observations in chronological order and name the series so the last point represents the latest reading.

### When not to use

Avoid comparing heights across independently scaled sparklines because they may cover different ranges.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Check wrapping at 320px and the containing panel width. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.

## Tokens

--control-height, --primary

Motion · No direct timing variables indexed. Check nested controls and script-driven feedback. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css

# Spinner

## Description

A ring of graduated dots rotates during work. Reduced motion preserves the static optical mark and its accessible status.

## Examples

[Live example](http://localhost:4000/artifact#spinner)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState, type ReactNode } from "react"

import { Check } from "lucide-react"

import { Button, Spinner } from "./artifact/controls"

function Pending({ children }: { children: ReactNode }) {
  const [loading, set] = useState(true)
  return (
    <div className="am-stack">
      {loading ? (
        children
      ) : (
        <div className="am-optical" role="status" key="ready">
          <Check />
          Proof ready
        </div>
      )}
      <Button kind="quiet" onClick={() => set(!loading)}>
        {loading ? "Finish preview" : "Load again"}
      </Button>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Pending>
        <div className="am-optical">
          <Spinner size="large" />
          Rendering plates
        </div>
      </Pending>
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Spinner” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Processing · Inline

## States


Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**Spinner** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  label = "Loading",
  size = "small",
}: {
  label?: string
  size?: "small" | "large"
}
~~~

## Usage

### When to use

Keep a descriptive pending label available when rotation stops for reduced motion.

### When not to use

Avoid a spinner as the only failure state because users need a recovery action when work stops.

### Rules

Feedback · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Announce updates with a polite live region. Avoid stealing focus for background work or relying on pigment alone.

## Tokens

--arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --ease-enter, --ease-fade, --fast, --feedback, --gap-group, --hairline, --hover, --icon, --ink, --ink-motion, --layer-local, --leading-body, --menu, --motion, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --space-1, --space-2, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, workspace.css

# Split View

## Description

Edit beside a live cover. Drag the separator or use its arrow keys to resize each pane.

## Examples

[Live example](http://localhost:4000/artifact#split-view)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Entry } from "./artifact/controls"

import { Screen } from "./artifact/graphics"

import { SplitView } from "./artifact/workspace"

function Reading({
  title,
  value,
  note,
  level,
}: {
  title: string
  value: string
  note: string
  level: number
}) {
  return (
    <div className="am-ws-card">
      <small>{title}</small>
      <Screen level={level} />
      <strong>{value}</strong>
      <small>{note}</small>
    </div>
  )
}

function Editor({ breakpoint }: { breakpoint?: number }) {
  const [title, edit] = useState("Tidewatch")
  return (
    <SplitView
      breakpoint={breakpoint}
      first={
        <Entry
          label="Title"
          value={title}
          onChange={(e) => edit(e.target.value)}
        />
      }
      second={
        <Reading
          title="Cover"
          value={title || "Untitled"}
          level={Math.min(title.length * 9, 100)}
          note={title.length + " characters"}
        />
      }
    />
  )
}

export default function Example() {
  return (
    <div className="am">
      <Editor />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Split View” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Adaptive · Horizontal

## States


Related selectors include `[data-dark="true"]`, `[data-type="password"]`, `[data-active="false"]`, `[data-active="true"]`, `[data-error="true"]`, `:focus-visible`, `[data-vertical="true"]`, `[data-panel]`.

## Props

**Entry** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  label,
  size,
  leading,
  trailing,
  error,
  ...props
}: Omit<ComponentProps<"input">, "size"> & {
  size?: number | ControlSize
  label: string
  leading?: ReactNode
  trailing?: ReactNode
  error?: string
}
~~~

**Screen** · [graphics.tsx](../../apps/v4/components/artifact/graphics.tsx)

~~~tsx
{
  level = 64,
  active = true,
}: {
  level?: number
  active?: boolean
}
~~~

**SplitView** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
{
  first,
  second,
  label = "Resize views",
  breakpoint = 480,
}: {
  first: ReactNode
  second: ReactNode
  label?: string
  breakpoint?: number
}
~~~

## Usage

### When to use

Drive both editor and preview from the same draft so changes remain visible across pane resizing.

### When not to use

Avoid remounting the editor on divider movement because it can reset the caret and unsaved input.

### Rules

Navigation · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width:320px)`, `(pointer: coarse)`, `am-dashboard (max-width:27rem)`, `(max-width: 700px)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Give each navigation landmark a distinct name. Mark the current destination and keep focus visible when layouts collapse.

## Tokens

--arrival, --card-pad, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --disabled, --ease, --ease-enter, --ease-fade, --enter-scale, --error, --fast, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --fog, --font-sans, --gap-fields, --gap-label, --gray, --hairline, --hidden, --ink, --inset-nested, --leading-body, --leading-tight, --line, --menu, --number-font, --numeric, --pad-y, --paper, --pattern, --quiet, --red, --rule, --sheet-radius, --shift, --space-1, --space-10, --space-2, --space-3, --space-6, --stagger, --text-caption, --text-heading, --text-small, --touch-input-size, --tracking-body, --tracking-mono, --tracking-tight, --unit, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease, --ease-enter, --ease-fade, --fast, --float-time, --menu, --stagger. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, control-motion.css, documents.css, editions.css, forms.css, press.css, print.css, responsive.css, workspace.css

# Status Bar

## Description

Show current sync state with a contextual action and polite announcements.

## Examples

[Live example](http://localhost:4000/artifact#status-bar)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Button } from "./artifact/controls"

import { StatusBar } from "./artifact/workspace"

function Sync({ offline = false }: { offline?: boolean }) {
  const [off, set] = useState(offline)
  return (
    <StatusBar
      tone={off ? "warning" : "success"}
      status={off ? "Paused" : "Sync active"}
    >
      <Button kind="quiet" size="small" onClick={() => set(!off)}>
        {off ? "Resume" : "Pause"}
      </Button>
    </StatusBar>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Sync />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Status Bar” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Connected · Offline

## States


Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`, `[data-tone="warning"]`, `[data-tone="info"]`, `[data-tone="error"]`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**StatusBar** · [workspace.tsx](../../apps/v4/components/artifact/workspace.tsx)

~~~tsx
{
  status,
  tone = "success",
  children,
}: {
  status: string
  tone?: "success" | "warning" | "error" | "info"
  children?: ReactNode
}
~~~

## Usage

### When to use

Pair sync failures with a relevant action such as Retry so the user can recover in context.

### When not to use

Avoid announcing every transfer byte because repeated updates can crowd out meaningful status changes.

### Rules

Navigation · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Give each navigation landmark a distinct name. Mark the current destination and keep focus visible when layouts collapse.

## Tokens

--compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease-enter, --ease-fade, --error, --fast, --feedback, --gap-related, --hairline, --hover, --info, --ink, --ink-motion, --layer-local, --leading-body, --menu, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --space-1, --space-2, --space-3, --success, --text-small, --tracking-body, --warning, --weight-medium

Motion · Related transition and animation variables include --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, workspace.css

# Stepper

## Description

Navigate an ordered process or present a read-only progress indicator.

## Examples

[Live example](http://localhost:4000/artifact#stepper)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Stepper } from "./artifact/advanced-forms"

import { Button } from "./artifact/controls"

function PrintStages() {
  const [index, setIndex] = useState(1)
  const stages = ["Proof", "Print", "Ship"]
  return (
    <div className="am-stack">
      <Stepper current={index} steps={stages} onStepChange={setIndex} />
      <output>
        {
          [
            "Review the colour proof.",
            "Check registration before trimming.",
            "Pack flat in a rigid envelope.",
          ][index]
        }
      </output>
      <div className="am-row">
        <Button
          kind="quiet"
          disabled={index === 0}
          onClick={() => setIndex(index - 1)}
        >
          Back
        </Button>
        <Button
          disabled={index === stages.length - 1}
          onClick={() => setIndex(index + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <PrintStages />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Stepper” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Production · Tracking

## States

Initial attributes by example, including nested controls

- **Production** · current=step
- **Tracking** · current=step

Related selectors include `[data-layout="compact"]`, `[data-done="true"]`, `[aria-current]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`.

## Props

**Stepper** · [advanced-forms.tsx](../../apps/v4/components/artifact/advanced-forms.tsx)

~~~tsx
{
  steps,
  current,
  onStepChange,
  furthest = steps.length - 1,
  label = "Progress",
}: {
  steps: string[]
  current: number
  onStepChange?: (index: number) => void
  furthest?: number
  label?: string
}
~~~

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

## Usage

### When to use

Set furthest to the last reachable step so navigation respects prerequisites.

### When not to use

Avoid passing a no-op onStepChange for read-only progress because it creates controls that appear actionable.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Associate each field with a visible label. Link validation feedback with aria-describedby and test keyboard-only entry.

## Tokens

--compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease, --ease-enter, --ease-fade, --fast, --feedback, --field-fill, --gap-label, --gray, --hairline, --hover, --ink, --ink-motion, --ink-time, --layer-local, --leading-body, --menu, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --space-1, --space-2, --tracking-body, --weight-bold, --weight-medium

Motion · Related transition and animation variables include --ease, --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --ink-time, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, workspace.css

# Studio Calendar

## Description

Manage a print studio in week and month views. Create, reschedule or cancel reservations. This demo keeps changes in the open preview.

## Examples

[Live example](http://localhost:4000/artifact#studio-calendar)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { StudioCalendar, type StudioBooking } from "./artifact/schedule"

const referenceDay = "2026-12-15"

const reservations: StudioBooking[] = [
  {
    id: "01",
    title: "Carbon press check",
    date: referenceDay,
    start: 540,
    duration: 90,
  },
  {
    id: "02",
    title: "Proofs / Ridge line",
    date: referenceDay,
    start: 690,
    duration: 60,
  },
  {
    id: "03",
    title: "Atlas binding",
    date: referenceDay,
    start: 870,
    duration: 120,
  },
  {
    id: "04",
    title: "Foil calibration",
    date: "2026-12-14",
    start: 570,
    duration: 30,
  },
  {
    id: "05",
    title: "Iris cover test",
    date: "2026-12-17",
    start: 540,
    duration: 60,
  },
  {
    id: "06",
    title: "Second edition",
    date: "2026-12-21",
    start: 960,
    duration: 60,
  },
  {
    id: "07",
    title: "Poster proofs",
    date: "2026-12-23",
    start: 870,
    duration: 60,
  },
  {
    id: "08",
    title: "Bindery trial",
    date: "2026-12-03",
    start: 570,
    duration: 120,
  },
  {
    id: "09",
    title: "Preflight",
    date: "2026-12-07",
    start: 630,
    duration: 90,
  },
  {
    id: "10",
    title: "Stock check",
    date: "2026-12-28",
    start: 690,
    duration: 60,
  },
]

export default function Example() {
  return (
    <div className="am">
      <StudioCalendar
        initialDate={referenceDay}
        initialBookings={reservations}
      />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Studio Calendar” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Pressroom

## States

Initial attributes by example, including nested controls

- **Pressroom** · pressed=true, pressed=false

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`, `[data-outside="true"]`, `[data-busy="true"]`, `[data-busy="false"]`, `:focus`.

## Props

**StudioCalendar** · [schedule.tsx](../../apps/v4/components/artifact/schedule.tsx)

~~~tsx
{
  initialDate,
  initialBookings = [],
  title = "Pressroom",
  onChange,
}: {
  initialDate: string
  initialBookings?: readonly StudioBooking[]
  title?: string
  onChange?: (bookings: readonly StudioBooking[]) => void
}
~~~

## Usage

### When to use

Keep week and month views on the same booking records so rescheduling updates both calendars.

### When not to use

Avoid treating a preview reservation as a confirmed booking because its changes stay local.

### Rules

Screens · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `sc-screen (min-width: 600px)`, `(max-width: 290px)`, `sc-screen (max-width: 380px)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Try each task using the keyboard and mobile preview. Keep focus on the active panel during layout changes and announce completed actions.

## Tokens

--card-pad, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --coral, --disabled, --ease, --ease-enter, --ease-fade, --fast, --feedback, --fog, --gap-fields, --gap-group, --gap-label, --gap-related, --gray, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --line, --menu, --motion, --motion-strength, --number-font, --numeric, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --shadow, --sheet-radius, --shift, --space-1, --space-2, --space-3, --space-4, --space-6, --text-caption, --text-display, --text-lead, --text-micro, --text-regular, --text-small, --text-title, --tracking-body, --tracking-tight, --unit, --weight-medium

Motion · Related transition and animation variables include --ease, --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, schedule.css, showcase.css, studio.css, workspace.css

# Swipe Actions

## Description

Reveal row actions with a swipe or menu. Escape closes the action tray.

## Examples

[Live example](http://localhost:4000/artifact#swipe-actions)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Button } from "./artifact/controls"

import { SwipeActions } from "./artifact/interactions"

function Archive() {
  const [archived, set] = useState(false)
  return (
    <div className="am-stack">
      <small>Swipe left or open the menu</small>
      {archived ? (
        <div className="am-row">
          Archived
          <Button kind="quiet" onClick={() => set(false)}>
            Undo
          </Button>
        </div>
      ) : (
        <SwipeActions
          label="Proof actions"
          actions={
            <Button size="small" onClick={() => set(true)}>
              Archive
            </Button>
          }
        >
          <div className="am-stack">
            <strong>Offset study</strong>
            <small>Today / 09:41</small>
          </div>
        </SwipeActions>
      )}
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Archive />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Swipe Actions” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Archive

## States

Initial attributes by example, including nested controls

- **Archive** · expanded=false

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `[data-moving="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**SwipeActions** · [interactions.tsx](../../apps/v4/components/artifact/interactions.tsx)

~~~tsx
{
  children,
  actions,
  label,
}: {
  children: ReactNode
  actions: ReactNode
  label: string
}
~~~

## Usage

### When to use

Keep the menu equivalent of each swipe action so a keyboard user can operate the row.

### When not to use

Avoid committing a destructive action on the reveal gesture because users may only be inspecting available commands.

### Rules

Interactions · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Keep a visible keyboard alternative to gestures. Test rapid reversals and reduced motion before shipping.

## Tokens

--compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease-enter, --ease-fade, --fast, --feedback, --gap-label, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --menu, --motion, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --space-1, --space-2, --space-3, --tracking-body, --weight-medium

Motion · Related transition and animation variables include --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, showcase.css, studio.css, workspace.css

# Switch

## Description

Enable live proofing to unlock auto balance. Choose On or Off, or press Space to toggle the focused switch.

## Examples

[Live example](http://localhost:4000/artifact#switch)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Switch } from "./artifact/controls"

import { Field } from "./artifact/forms"

function Settings() {
  const [on, set] = useState(true)
  return (
    <Field
      legend="Monitor"
      help={on ? "The preview updates immediately." : "Updates are paused."}
    >
      <label className="am-row">
        Live proof
        <Switch checked={on} onCheckedChange={set} />
      </label>
      <label className="am-row">
        Auto balance
        <Switch disabled={!on} />
      </label>
    </Field>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Settings />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Switch” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Monitor · Locked

## States

Initial attributes by example, including nested controls

- **Monitor** · checked=true, checked, checked=false
- **Locked** · disabled, checked=true, checked

Related selectors include `[data-state="checked"]`, `[data-choice]`, `:focus-visible`.

## Props

**Switch** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  size,
  onClick,
  ...props
}: ComponentProps<typeof Switch.Root> & { size?: ControlSize }
~~~

**Field** · [forms.tsx](../../apps/v4/components/artifact/forms.tsx)

~~~tsx
{
  legend,
  help,
  children,
  className = "",
  ...props
}: ComponentProps<"fieldset"> & { legend: ReactNode; help?: ReactNode }
~~~

## Usage

### When to use

Label the setting consistently and derive dependent controls from its checked state so availability stays clear.

### When not to use

Avoid changing the label from Enable to Disable after a press because the state is already announced separately.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(pointer: coarse)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Associate each field with a visible label. Link validation feedback with aria-describedby and test keyboard-only entry.

## Tokens

--arrival, --control-font, --control-height, --control-radius, --ease-fade, --ease-move, --focus, --font-sans, --gap-fields, --gap-group, --gray, --hairline, --ink, --ink-time, --leading-body, --lever-height, --lever-inset, --menu, --mono, --panel-time, --paper, --pressed, --quiet, --rule, --space-1, --space-2, --stock, --text-small, --tracking-body, --tracking-mono, --weight-medium, --weight-normal

Motion · Related transition and animation variables include --arrival, --ease-fade, --ease-move, --ink-time, --menu, --panel-time. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · base.css, control-motion.css, forms.css, surface-motion.css

# Table

## Description

Search by ink, sort by usage, open plate details and select one or more rows. The header checkbox tracks the visible page.

## Examples

[Live example](http://localhost:4000/artifact#table)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { Table } from "./artifact/plates"

const rows = [
  "Ultramarine",
  "Vermilion",
  "Graphite",
  "Ochre",
  "Viridian",
  "Violet",
].map((name, i) => ({
  name,
  amount: [82, 67, 32, 41, 98, 15][i],
  detail: "Ink no. 0" + (i + 1),
}))

export default function Example() {
  return (
    <div className="am">
      <Table rows={rows} />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Table” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Register · Short · Empty

## States

Initial attributes by example, including nested controls

- **Register** · pressed=true, checked=false, disabled, current=page
- **Short** · pressed=true, checked=false, disabled, current=page
- **Empty** · pressed=true, disabled, checked=false

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="unchecked"]`, `[data-state="indeterminate"]`, `[data-type="password"]`, `[aria-pressed="true"]`, `[data-selected="true"]`, `[aria-current]`, `[data-state="on"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-selected]`, `[aria-sort="ascending"]`, `[data-layout="vertical"]`, `[data-error="true"]`, `[data-open="false"]`, `:disabled`, `[data-plate="21"]`.

## Props

**Table** · [plates.tsx](../../apps/v4/components/artifact/plates.tsx)

~~~tsx
{ rows }: { rows: RecordRow[] }
~~~

## Usage

### When to use

Describe header selection as applying to the visible page so bulk actions have a clear scope.

### When not to use

Avoid using the total search count as the selected count because matching rows can span multiple pages.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(pointer: coarse)`, `(max-width: 700px)`, `(max-width:320px)`, `(max-width: 900px)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.

## Tokens

--acid, --arrival, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --coral, --ease-enter, --ease-exit, --ease-fade, --enter-scale, --error, --fast, --feedback, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --fog, --font-sans, --gap-fields, --gap-group, --gap-label, --gap-related, --gray, --grow-delay, --hairline, --hidden, --hover, --indicator, --ink, --ink-motion, --layer-local, --leading-body, --lilac, --line, --mark-large, --menu, --mono, --motion, --numeric, --on-primary, --pad-y, --panel-time, --paper, --presence-buffer, --press, --pressed, --primary, --red, --rest, --rose, --rule, --secondary, --selected, --sheet-radius, --shift, --space-1, --space-2, --space-3, --space-4, --space-5, --space-6, --space-8, --text-body, --text-caption, --text-regular, --text-small, --touch-input-size, --tracking-body, --tracking-mono, --unit, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --float-time, --grow-delay, --ink-motion, --menu, --motion, --panel-time, --presence-buffer, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, data-motion.css, documents.css, editions.css, forms.css, insights.css, interactions.css, layers.css, motion.css, navigation-motion.css, press.css, print.css, responsive.css, showcase.css, studio.css, surface-motion.css, workspace.css

# Tabs

## Description

Move the active index with Left and Right. A printed underline marks the selected panel.

## Examples

[Live example](http://localhost:4000/artifact#tabs)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { Tabs } from "./artifact/layers"

const paper = {
  Materials: "Cotton rag, 240 gsm. Grain runs parallel to the binding.",
  Process: "Two impressions, first carbon black and then vermilion.",
  Edition: "Twenty-four numbered copies.",
}

export default function Example() {
  return (
    <div className="am">
      <Tabs items={{ Stock: paper.Materials, Press: paper.Process }} />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Tabs” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Production · Edition

## States

Initial attributes by example, including nested controls

- **Production** · selected=true, selected=false
- **Edition** · selected=true, selected=false

Related selectors include `[data-state="active"]`, `[data-target]`, `:focus-visible`, `[data-slide]`.

## Props

**Tabs** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{
  items,
  label = "Sections",
}: {
  items: Record<string, ReactNode>
  label?: string
}
~~~

## Usage

### When to use

Give each panel a short unique tab name so arrow-key navigation has recognizable stops.

### When not to use

Avoid using a tab to submit a form because changing panels should preserve the current draft.

### Rules

Navigation · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(max-width:320px)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Give each navigation landmark a distinct name. Mark the current destination and keep focus visible when layouts collapse.

## Tokens

--arrival, --control-font, --control-gap, --control-height, --control-radius, --coral, --ease-enter, --gap-group, --gap-label, --gap-section, --gray, --hairline, --ink, --ink-motion, --leading-body, --panel-time, --press, --pressed, --rule, --space-1, --space-4, --space-6, --text-body, --text-heading, --tracking-body, --tracking-tight, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ink-motion, --panel-time, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · base.css, control-motion.css, layers.css, navigation-motion.css, print.css, responsive.css

# Tag Input

## Description

Enter custom labels or paste a list. Duplicate tags are discarded.

## Examples

[Live example](http://localhost:4000/artifact#tag-input)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { TagInput } from "./artifact/advanced-forms"

export default function Example() {
  return (
    <div className="am">
      <TagInput label="Index terms" defaultValue={["coast", "fieldwork"]} />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Tag Input” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Keywords · Locked

## States

Initial attributes by example, including nested controls

- **Locked** · disabled

Related selectors include `:focus-visible`.

## Props

**TagInput** · [advanced-forms.tsx](../../apps/v4/components/artifact/advanced-forms.tsx)

~~~tsx
{
  label,
  name,
  size,
  disabled,
  ...binding
}: Control & Binding<string[]>
~~~

## Usage

### When to use

Explain the accepted paste format near the field so a list of labels can be imported in one step.

### When not to use

Avoid using repeated tags to encode quantities because duplicates are discarded.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(pointer: coarse)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Associate each field with a visible label. Link validation feedback with aria-describedby and test keyboard-only entry.

## Tokens

--compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --disabled, --ease-enter, --ease-fade, --error, --focus, --fog, --gap-label, --gray, --hairline, --hidden, --hover, --ink, --ink-motion, --line, --menu, --motion, --motion-strength, --on-primary, --paper, --primary, --rule, --shift, --space-2

Motion · Related transition and animation variables include --ease-enter, --ease-fade, --ink-motion, --menu, --motion. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-forms.css, collection-motion.css

# Textarea

## Description

The counter tracks the character limit. A focus ring shows which note you are editing.

## Examples

[Live example](http://localhost:4000/artifact#textarea)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { Textarea } from "./artifact/controls"

export default function Example() {
  return (
    <div className="am">
      <Textarea
        label="Description"
        maxLength={200}
        placeholder="Write a description…"
      />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Textarea” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Notes · Read only · Disabled

## States

Initial attributes by example, including nested controls

- **Read only** · readOnly
- **Disabled** · disabled

Related selectors include `[data-type="password"]`, `[data-error="true"]`, `:focus-visible`.

## Props

**Textarea** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  label,
  maxLength = 160,
  ...props
}: ComponentProps<"textarea"> & { label: string }
~~~

## Usage

### When to use

Match maxLength to the accepted note length so the counter reflects the real limit.

### When not to use

Avoid shortening pasted notes silently on submission because the writer may lose important context.

### Rules

Forms · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `(max-width:320px)`, `(pointer: coarse)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Associate each field with a visible label. Link validation feedback with aria-describedby and test keyboard-only entry.

## Tokens

--arrival, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --ease-enter, --ease-fade, --error, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --font-sans, --gap-fields, --gap-label, --hairline, --leading-body, --line, --menu, --mono, --number-font, --numeric, --pad-y, --paper, --red, --rule, --sheet-radius, --space-1, --space-2, --space-3, --space-6, --text-caption, --text-micro, --text-small, --touch-input-size, --tracking-body, --tracking-mono, --unit, --weight-medium, --weight-normal

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-fade, --float-time, --menu. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, control-motion.css, documents.css, editions.css, forms.css, press.css, print.css, responsive.css, workspace.css

# Time Dial

## Description

Set a studio time by dragging around the dial. Arrow keys adjust one interval, Home and End jump to the limits.

## Examples

[Live example](http://localhost:4000/artifact#time-dial)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Button } from "./artifact/controls"

import { TimeDial } from "./artifact/schedule"

function DialExample() {
  const [start, choose] = useState(810)
  return (
    <div className="am-stack">
      <TimeDial value={start} onChange={choose} />
      <div className="am-sc-row">
        <Button
          kind="quiet"
          disabled={start === 480}
          onClick={() => choose(start - 30)}
        >
          − 30 min
        </Button>
        <Button
          kind="quiet"
          disabled={start === 1050}
          onClick={() => choose(start + 30)}
        >
          + 30 min
        </Button>
      </div>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <DialExample />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Time Dial” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Half-hour intervals

## States


Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**TimeDial** · [schedule.tsx](../../apps/v4/components/artifact/schedule.tsx)

~~~tsx
{
  value,
  onChange,
  min = opens,
  max = closes - step,
  increment = step,
  label = "Start time",
}: {
  value: number
  onChange: (minutes: number) => void
  min?: number
  max?: number
  increment?: number
  label?: string
}
~~~

## Usage

### When to use

Express the bounds and increment in minutes so dragging and keyboard steps use the same time scale.

### When not to use

Avoid passing a clock number such as 930 for 9:30 because the dial expects minutes since midnight.

### Rules

Motion lab · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Check keyboard operation, the reduced-motion setting and clear text equivalents for graphics. Keep every drag action available without a pointer.

## Tokens

--compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease-enter, --ease-fade, --fast, --feedback, --gap-label, --gap-related, --gray, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --leading-tight, --menu, --motion, --number-font, --numeric, --on-primary, --pad-y, --paper, --press, --pressed, --primary, --red, --rose, --rule, --secondary, --selected, --space-1, --space-2, --text-display, --text-small, --tracking-body, --tracking-tight, --unit, --weight-medium

Motion · Related transition and animation variables include --ease-enter, --ease-fade, --fast, --feedback, --ink-motion, --menu, --motion, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, navigation-motion.css, print.css, schedule.css, showcase.css, studio.css, workspace.css

# Timeline

## Description

Trace a release through dated milestones.

## Examples

[Live example](http://localhost:4000/artifact#timeline)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { events } from "./artifact/advanced-data-spec"

import { Timeline } from "./artifact/advanced-data"

export default function Example() {
  return (
    <div className="am">
      <Timeline events={events} />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Timeline” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Production history

## States


See the live variants above for behavior.

## Props

**Timeline** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
{
  events,
  label = "Event history",
}: {
  events: readonly HistoryEvent[]
  label?: string
}
~~~

## Usage

### When to use

Order dated events consistently so readers can follow the release sequence.

### When not to use

Avoid sorting formatted dates alphabetically because month names can scramble chronology.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Check wrapping at 320px and the containing panel width. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.

## Tokens

--arrival, --coral, --gap-fields, --gray, --hairline, --ink, --line, --numeric, --space-1, --space-2, --space-3, --space-4, --space-5, --text-small

Motion · Related transition and animation variables include --arrival. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, surface-motion.css

# Toast

## Description

An individual notice briefly confirms an action. F8 focuses its viewport. Dismiss it before expiry with Escape.

## Examples

[Live example](http://localhost:4000/artifact#toast)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useId, useState } from "react"

import { Button } from "./artifact/controls"

import { notify, Sonner, Toast } from "./artifact/layers"

function Dispatch({
  queue = false,
  warning = false,
}: {
  queue?: boolean
  warning?: boolean
}) {
  const [count, set] = useState(0)
  const id = useId()
  const tone = warning ? "warning" : "success"
  const text = warning
    ? "Low ink on press " + (count + 1)
    : "Proof " + (count + 1) + " ready"
  return (
    <div className="am-stack">
      <div className="am-row">
        <small>{queue ? "Queue" : "Notification"}</small>
        <output>{String(count).padStart(2, "0")}</output>
      </div>
      <h3>{warning ? "Ink monitor" : "Proof station"}</h3>
      <Button
        kind="quiet"
        onClick={() => {
          set(count + 1)
          if (queue) notify(id, text, tone)
        }}
      >
        {queue ? "Queue notice" : "Show toast"}
      </Button>
      {queue ? (
        <Sonner id={id} />
      ) : (
        count > 0 && (
          <Toast
            message={{
              id: count,
              text: warning
                ? "Low ink on press " + count
                : "Proof " + count + " ready",
              tone,
            }}
          />
        )
      )}
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Dispatch />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Toast” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Success · Warning

## States


Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `[data-sonner-toaster]`, `[data-sonner-toast]`, `[data-state="closed"]`, `[data-state="open"]`, `[data-swipe]`, `[data-swipe="move"]`, `[data-swipe="end"]`, `[data-removed="true"]`, `[data-swiping="true"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**Sonner** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{ id }: { id: string }
~~~

**Toast** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{
  message,
}: {
  message: { id?: number | string; text: string; tone?: keyof typeof symbols }
}
~~~

## Usage

### When to use

Use a brief confirmation for a completed action so readers can continue without interruption.

### When not to use

Avoid placing the only recovery link in a temporary notice because it disappears on expiry.

### Rules

Feedback · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Announce updates with a polite live region. Avoid stealing focus for background work or relying on pigment alone.

## Tokens

--compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease-edge, --ease-enter, --ease-exit, --ease-fade, --exit-time, --fast, --feedback, --gap-fields, --gap-related, --hairline, --hidden, --hover, --ink, --ink-motion, --layer-alpha, --layer-ease, --layer-local, --layer-offset, --layer-scale, --layer-time, --layer-toast, --leading-body, --leave-time, --lift, --menu, --motion, --on-primary, --pad-y, --paper, --presence-buffer, --press, --pressed, --primary, --radix-toast-swipe-move-x, --red, --rest, --rose, --rule, --secondary, --selected, --shadow, --slow, --space-1, --space-12, --space-2, --space-3, --space-4, --space-5, --tone, --tracking-body, --unit, --weight-medium

Motion · Related transition and animation variables include --ease-edge, --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --ink-motion, --layer-ease, --layer-time, --leave-time, --menu, --presence-buffer, --press, --radix-toast-swipe-move-x, --slow. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, motion.css, navigation-motion.css, print.css, showcase.css, studio.css, workspace.css

# Toggle

## Description

Press to expose a registration grid. The selected action stays tinted. Multiple toggles can stay active independently.

## Examples

[Live example](http://localhost:4000/artifact#toggle)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Toggle } from "./artifact/forms"

function ToggleView({ multiple = false }: { multiple?: boolean }) {
  const [guides, set] = useState(!multiple)
  return (
    <div className="am-stack">
      <Toggle pressed={guides} onPressedChange={set}>
        Registration grid
      </Toggle>
      {multiple ? (
        <Toggle defaultPressed>Show labels</Toggle>
      ) : (
        <div className="am-report-grid" data-guides={guides}>
          <small>Plate / 12</small>
          <h3>Field study</h3>
        </div>
      )}
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <ToggleView />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Toggle” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Grid · Independent · Sizes · Disabled

## States

Initial attributes by example, including nested controls

- **Grid** · pressed=true
- **Independent** · pressed=false, pressed=true
- **Sizes** · pressed=false, pressed=true
- **Disabled** · disabled, pressed=true

Related selectors include `[data-guides="false"]`, `[data-state="on"]`, `:focus-visible`.

## Props

**Toggle** · [forms.tsx](../../apps/v4/components/artifact/forms.tsx)

~~~tsx
{
  size,
  className = "",
  children,
  ...props
}: ComponentProps<typeof Press.Root> & { size?: ControlSize }
~~~

## Usage

### When to use

Bind pressed to the visibility of the registration grid so its state reflects the canvas.

### When not to use

Avoid a pressed state for a one-time command because it implies a continuing mode.

### Rules

Actions · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Use a verb for the accessible name. Check Enter and Space activation, visible focus and the disabled state.

## Tokens

--compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease-enter, --ease-fade, --float-time, --gap-fields, --hairline, --hidden, --hover, --ink, --leading-body, --line, --menu, --pad-y, --press, --pressed, --rest, --selected, --space-1, --space-3, --space-4, --space-5, --tracking-body, --unit, --weight-medium

Motion · Related transition and animation variables include --ease-enter, --ease-fade, --float-time, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · base.css, control-motion.css, forms.css, print.css

# Toggle Group

## Description

Select a reporting interval to update the count. The segmented rail keeps one choice active at all times.

## Examples

[Live example](http://localhost:4000/artifact#toggle-group)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { ToggleGroup } from "./artifact/controls"

function Interval() {
  const [value, set] = useState("Week")
  return (
    <div className="am-stack">
      <div className="am-row">
        <small>Interval</small>
        <output>{{ Day: 21, Week: 147, Month: 630 }[value]} views</output>
      </div>
      <ToggleGroup
        label="Interval"
        items={["Day", "Week", "Month"]}
        value={value}
        onValueChange={set}
      />
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Interval />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Toggle Group” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Interval · Restricted · Disabled

## States

Initial attributes by example, including nested controls

- **Interval** · checked=false, checked=true
- **Restricted** · checked=true, checked=false, disabled
- **Disabled** · disabled, checked=true, checked=false

Related selectors include `[data-state="on"]`, `:focus-visible`, `[data-state="off"]`, `[data-radix-aspect-ratio-wrapper]`.

## Props

**ToggleGroup** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  size,
  label,
  items,
  value,
  defaultValue,
  onValueChange,
  disabled,
  disabledItems,
}: Choice
~~~

## Usage

### When to use

Keep one reporting interval selected and refresh the displayed count with it so the time range is unambiguous.

### When not to use

Avoid combining independent filters in the same group because choosing one would clear the others.

### Rules

Actions · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `in-app (max-width:23rem)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Use a verb for the accessible name. Check Enter and Space activation, visible focus and the disabled state.

## Tokens

--control-font, --control-gap, --control-height, --control-icon, --control-pad, --control-radius, --ease-enter, --ease-exit, --ease-fade, --fast, --float-time, --fog, --gap-label, --hairline, --hover, --ink, --layer-local, --leading-body, --menu, --pad-y, --paper, --press, --pressed, --space-1, --tracking-body

Motion · Related transition and animation variables include --ease-enter, --ease-exit, --ease-fade, --fast, --float-time, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · base.css, control-motion.css, forms.css, insights.css, print.css, surface-motion.css

# Tooltip

## Description

Hover or focus the control to read its instruction. Dismiss with Escape or activate the control to add a copy.

## Examples

[Live example](http://localhost:4000/artifact#tooltip)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { useState } from "react"

import { Plus } from "lucide-react"

import { Button } from "./artifact/controls"

import { Tooltip } from "./artifact/layers"

function Tool({ icon = false }: { icon?: boolean }) {
  const [n, set] = useState(0)
  return (
    <div className="am-row">
      <output aria-live="polite">
        {n} {n === 1 ? "copy" : "copies"}
      </output>
      <Tooltip label="Increment print run">
        <Button
          kind={icon ? "icon" : "quiet"}
          aria-label="Add copy"
          onClick={() => set(n + 1)}
        >
          {icon ? <Plus /> : "Add copy"}
        </Button>
      </Tooltip>
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Tool />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Tooltip” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Label · Icon

## States

Initial attributes by example, including nested controls

- **Label** · live=polite
- **Icon** · live=polite

Related selectors include `[data-layout="compact"]`, `:hover`, `[data-state="on"]`, `[aria-pressed="true"]`, `:active`, `:focus-visible`, `[aria-busy="true"]`, `[data-layout="vertical"]`, `[data-open="false"]`, `:disabled`.

## Props

**Button** · [controls.tsx](../../apps/v4/components/artifact/controls.tsx)

~~~tsx
{
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}
~~~

**Tooltip** · [layers.tsx](../../apps/v4/components/artifact/layers.tsx)

~~~tsx
{
  label,
  children,
}: {
  label: string
  children: ReactNode
}
~~~

## Usage

### When to use

Attach a short instruction to an independently named control so the action is understandable before hover.

### When not to use

Avoid links inside the hint because closing it on focus change makes them difficult to reach.

### Rules

Overlays · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Make the trigger keyboard focusable. Keep essential instructions outside the tooltip.

## Tokens

--anchor-width, --available-height, --available-width, --compact-scale, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --control-small, --ease-enter, --ease-exit, --ease-fade, --exit-time, --fast, --feedback, --float-time, --hairline, --hidden, --hover, --ink, --ink-motion, --layer-alpha, --layer-ease, --layer-local, --layer-offset, --layer-popover, --layer-scale, --layer-time, --leading-body, --leave-time, --menu, --mono, --on-primary, --pad-y, --paper, --popup-gutter, --popup-limit, --popup-width, --presence-buffer, --press, --pressed, --primary, --radix-popper-available-height, --radix-popper-available-width, --radix-popper-transform-origin, --radix-select-trigger-width, --red, --release, --rest, --rose, --rule, --secondary, --selected, --shadow, --shift, --space-1, --space-2, --space-3, --text-caption, --tracking-body, --transform-origin, --weight-medium

Motion · Related transition and animation variables include --ease-enter, --ease-exit, --ease-fade, --fast, --feedback, --ink-motion, --layer-ease, --layer-time, --leave-time, --menu, --presence-buffer, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, catalogue.css, collection-motion.css, control-motion.css, documents.css, forms.css, insights.css, interactions.css, layers.css, motion.css, navigation-motion.css, print.css, showcase.css, studio.css, workspace.css

# Trace

## Description

Open a step for details. Each ink line represents its elapsed time as a share of the total.

## Examples

[Live example](http://localhost:4000/artifact#trace)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { Trace } from "./artifact/records"

const steps = [
  { name: "Read artwork", ms: 18, details: "Three source plates" },
  { name: "Separate inks", ms: 43, details: "Two ink channels" },
  { name: "Export PDF", ms: 72, details: "Six pages rendered" },
]

export default function Example() {
  return (
    <div className="am">
      <Trace steps={steps} />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Trace” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Sequence · Single · Empty

## States


Related selectors include `:hover`, `:focus-visible`.

## Props

**Trace** · [records.tsx](../../apps/v4/components/artifact/records.tsx)

~~~tsx
{
  steps,
}: {
  steps: { name: string; ms: number; details: string }[]
}
~~~

## Usage

### When to use

Supply each step’s own duration in milliseconds so the sum represents the measured run.

### When not to use

Avoid cumulative timestamps because summing them counts earlier steps repeatedly.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.

## Tokens

--control-radius, --coral, --ease, --ease-enter, --ease-exit, --ease-fade, --fast, --float-time, --focus, --fog, --gap-related, --handle-press, --hidden, --ink, --line, --mark-large, --mark-medium, --menu, --mono, --motion, --panel-time, --quiet, --rest, --rule, --space-1, --space-2, --space-3, --space-4, --space-5, --text-caption, --text-regular

Motion · Related transition and animation variables include --ease, --ease-enter, --ease-exit, --ease-fade, --fast, --float-time, --menu, --motion, --panel-time. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · base.css, documents.css

# Tree View

## Description

Navigate folders with arrow keys and select a document with Enter.

## Examples

[Live example](http://localhost:4000/artifact#tree-view)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { editions, nodes, columns } from "./artifact/advanced-data-spec"

import { useState } from "react"

import { KeyValuePanel, TreeView } from "./artifact/advanced-data"

function Archive() {
  const [value, setValue] = useState("Tidewatch")
  const selected = editions.find((e) => e.name === value)
  return (
    <div className="am-stack">
      <TreeView
        label="Editions by stage"
        nodes={nodes}
        value={value}
        onSelect={setValue}
        defaultExpanded={["Ready"]}
      />
      {selected && (
        <KeyValuePanel
          title={value}
          items={columns
            .slice(2)
            .map((c) => ({ label: c.label, value: c.value(selected) }))}
        />
      )}
    </div>
  )
}

export default function Example() {
  return (
    <div className="am">
      <Archive />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Tree View” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Archive

## States

Initial attributes by example, including nested controls

- **Archive** · selected=false, expanded=true, selected=true, expanded=false

Related selectors include `[aria-expanded="true"]`, `[aria-expanded]`, `:focus-visible`.

## Props

**KeyValuePanel** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
{
  title,
  items,
  actions,
}: {
  title: string
  items: readonly Pair[]
  actions?: ReactNode
}
~~~

**TreeView** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
{
  nodes,
  label,
  value,
  onSelect,
  defaultExpanded = [],
}: {
  nodes: readonly TreeNode[]
  label: string
  value?: string
  onSelect?: (id: string) => void
  defaultExpanded?: string[]
}
~~~

## Usage

### When to use

Use stable node identifiers and meaningful folder names so keyboard selection survives data refreshes.

### When not to use

Avoid using identical document titles as keys because different folders may contain files with the same name.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Test arrow navigation, Home and End, and verify that collapsing a branch leaves focus on a visible node.

## Tokens

--arrival, --card-pad, --control-gap, --control-height, --control-icon, --control-radius, --control-small, --ease-fade, --fog, --gap-fields, --gap-related, --gray, --hairline, --hover, --indicator-motion, --line, --menu, --mono, --numeric, --rule, --selected, --sheet-radius, --space-1, --space-2, --text-caption, --text-small, --tracking-mono

Motion · Related transition and animation variables include --arrival, --ease-fade, --indicator-motion, --menu. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, collection-motion.css, surface-motion.css, workspace.css

# Triage Queue

## Description

Filter studio requests by state and search by subject, name or ID.

## Examples

[Live example](http://localhost:4000/artifact#triage-queue)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { DispatchInbox } from "./artifact/dispatch"

export default function Example() {
  return (
    <div className="am">
      <DispatchInbox view="Queue" />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Triage Queue” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Requests

## States

Initial attributes by example, including nested controls

- **Requests** · checked=true, checked=false, current=true

Related selectors include `[data-type="password"]`, `[data-state="on"]`, `:focus-visible`, `[data-state="off"]`, `:hover`, `:disabled`, `[aria-current="true"]`, `[data-error="true"]`, `[data-radix-aspect-ratio-wrapper]`.

## Props

**DispatchInbox** · [dispatch.tsx](../../apps/v4/components/artifact/dispatch.tsx)

~~~tsx
{
  view = "Both",
  tickets = initial,
}: {
  view?: "Both" | "Queue" | "Panel"
  tickets?: DispatchTicket[]
}
~~~

## Usage

### When to use

Retain the active state filter while searching by ticket ID so the results reflect the current queue.

### When not to use

Avoid treating a filtered-out ticket as deleted because it may simply belong to a different state.

### Rules

Blocks · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`, `dispatch (min-width:600px)`, `dispatch (max-width:599px)`, `in-app (max-width:23rem)`, `(max-width:320px)`, `(pointer: coarse)`, `am-tools (max-width:22em)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Use distinct labels when repeating this block. Keep validation and completion feedback next to the control that triggered it.

## Tokens

--arrival, --control-font, --control-gap, --control-height, --control-icon, --control-large, --control-pad, --control-radius, --coral, --ease-enter, --ease-exit, --ease-fade, --error, --fast, --field-fill, --field-focus, --field-hover, --field-width, --float-time, --focus, --fog, --font-sans, --gap-fields, --gap-label, --gap-related, --gray, --hairline, --hover, --ink, --ink-motion, --layer-local, --leading-body, --line, --menu, --mono, --pad-y, --paper, --press, --pressed, --red, --rule, --sheet-radius, --space-1, --space-2, --space-3, --space-4, --space-6, --stock, --text-caption, --text-small, --text-title, --touch-input-size, --tracking-body, --tracking-mono, --tracking-tight, --unit, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease-enter, --ease-exit, --ease-fade, --fast, --float-time, --hairline, --ink-motion, --menu, --press. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, advanced-forms.css, base.css, control-motion.css, dispatch.css, documents.css, editions.css, forms.css, insights.css, press.css, print.css, responsive.css, surface-motion.css, workspace.css

# Virtualized List

## Description

Browse 5,000 fixed-height records with only the visible range and its neighbors mounted.

## Examples

[Live example](http://localhost:4000/artifact#virtualized-list)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { pages, editions } from "./artifact/advanced-data-spec"

import { VirtualizedList } from "./artifact/advanced-data"

export default function Example() {
  return (
    <div className="am">
      <VirtualizedList
        items={pages}
        label="Plate index"
        rowKey={(id) => id}
        render={(id, i) => (
          <>
            <small>P / {id}</small>
            {editions[i % editions.length].name}
          </>
        )}
      />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Virtualized List” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Plate index

## States


Related selectors include `[aria-hidden]`.

## Props

**VirtualizedList** · [advanced-data.tsx](../../apps/v4/components/artifact/advanced-data.tsx)

~~~tsx
{
  items,
  rowKey,
  render,
  label,
  visibleRows = 7,
  overscan = 3,
}: {
  items: readonly T[]
  rowKey: (item: T) => string
  render: (item: T, index: number) => ReactNode
  label: string
  visibleRows?: number
  overscan?: number
}
~~~

## Usage

### When to use

Return a stable rowKey and keep record heights uniform so scroll offsets match the mounted rows.

### When not to use

Avoid storing edits only inside each row because offscreen rows unmount.

### Rules

Data display · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Expose total size and position even when only a window of records is mounted.

## Tokens

--arrival, --control-height, --control-radius, --ease-fade, --hover, --menu, --numeric, --space-2, --text-small

Motion · Related transition and animation variables include --arrival, --ease-fade, --menu. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · advanced-data.css, surface-motion.css

# Waffle Chart

## Description

One tile represents one percent of the print run. Choose a channel to highlight its allocation and read the exact count.

## Examples

[Live example](http://localhost:4000/artifact#waffle-chart)

~~~tsx
"use client"

import "./artifact/artifact.css"

import { WaffleChart, type EditionDay } from "./artifact/insights"

const ledger = [
  [96, 31, 44, 4, 12, 7],
  [112, 39, 0, 0, 21, 16],
  [87, 27, 61, 4, 40, 30],
  [113, 33, 40, 6, 15, 11],
  [94, 22, 92, 7, 36, 21],
  [58, 17, 0, 0, 81, 37],
  [75, 23, 14, 1, 82, 54],
  [72, 27, 64, 5, 10, 7],
  [105, 51, 41, 2, 19, 11],
  [131, 64, 0, 0, 25, 10],
  [135, 47, 100, 11, 42, 30],
  [179, 64, 64, 4, 60, 27],
  [109, 35, 0, 0, 68, 39],
  [80, 28, 34, 2, 60, 38],
  [85, 33, 155, 9, 30, 26],
  [64, 20, 140, 8, 17, 12],
  [106, 29, 134, 9, 39, 31],
  [130, 42, 98, 3, 31, 22],
  [100, 30, 196, 12, 51, 31],
  [79, 26, 75, 3, 101, 67],
  [61, 18, 30, 2, 77, 50],
  [112, 46, 96, 5, 9, 4],
  [157, 69, 46, 4, 58, 31],
  [142, 46, 40, 2, 19, 14],
  [164, 56, 98, 8, 41, 23],
  [229, 89, 72, 5, 48, 36],
  [202, 67, 12, 2, 167, 80],
  [137, 60, 24, 1, 119, 60],
]

const days: EditionDay[] = ledger.map(([a, b, c, d, e, f], index) => ({
  date: String(index + 1).padStart(2, "0") + " Nov",
  channels: {
    Online: { copies: a, orders: b },
    Retail: { copies: c, orders: d },
    Studio: { copies: e, orders: f },
  },
}))

const rankings = Object.keys(days[0].channels).map((label) => ({
  label,
  before: days.slice(14, 21).reduce((n, d) => n + d.channels[label].copies, 0),
  after: days.slice(21).reduce((n, d) => n + d.channels[label].copies, 0),
}))

const mix = rankings.map(({ label, after }) => ({ label, value: after }))

export default function Example() {
  return (
    <div className="am">
      <WaffleChart label="Copies" items={mix} />
    </div>
  )
}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “Waffle Chart” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

Weekly share

## States

Initial attributes by example, including nested controls

- **Weekly share** · pressed=false

Related selectors include `[data-muted="true"]`, `[aria-pressed="true"]`.

## Props

**WaffleChart** · [insights.tsx](../../apps/v4/components/artifact/insights.tsx)

~~~tsx
props: SeriesProps
~~~

## Usage

### When to use

Use counts from one shared total and expose the exact allocation so readers can check small shares.

### When not to use

Avoid deriving counts from colored tiles because each tile rounds the share to one percentage point.

### Rules

Motion lab · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

Related conditions include `in-share (min-width:24rem)`, `in-app (max-width:23rem)`, `(hover: hover) and (pointer: fine)`. See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

Check keyboard operation, the reduced-motion setting and clear text equivalents for graphics. Keep every drag action available without a pointer.

## Tokens

--arrival, --control-height, --control-radius, --disabled, --ease, --ease-enter, --fast, --gap-fields, --gap-label, --gap-related, --gray, --hairline, --hover, --ink, --ink-motion, --line, --mark-small, --menu, --motion, --number-font, --numeric, --pressed, --secondary, --shift, --space-1, --space-2, --space-4, --text-small, --weight-bold, --weight-medium

Motion · Related transition and animation variables include --arrival, --ease, --ease-enter, --fast, --ink-motion, --menu, --motion. See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · insights.css
