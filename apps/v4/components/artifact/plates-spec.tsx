"use client"

import { useState } from "react"
import type { DateRange } from "react-day-picker"

import { Editorial, Feature, Identity } from "./cards"
import { Button, Segments } from "./controls"
import { Analytics, Calendar, DatePicker, Pagination } from "./data"
import { Print } from "./graphics"
import {
  AspectRatio,
  Badge,
  Breadcrumb,
  Card,
  Chart,
  Empty,
  Table,
} from "./plates"
import { Comparison, Information } from "./records"
import type { Spec } from "./spec"
import { Slides } from "./surfaces"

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
function Range({ blank = false }: { blank?: boolean }) {
  const [range, set] = useState<DateRange | undefined>(
    blank
      ? undefined
      : { from: new Date(2026, 5, 9), to: new Date(2026, 5, 14) }
  )
  return <Calendar range={range} setRange={set} />
}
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
function CountBadge() {
  const [visible, set] = useState(true)
  return (
    <div className="am-row" aria-live="polite">
      Awaiting approval{" "}
      {visible ? (
        <Badge
          type="count"
          removeLabel="Remove approval count"
          remove={() => set(false)}
        >
          8
        </Badge>
      ) : (
        <Button kind="quiet" size="small" onClick={() => set(true)}>
          Restore count
        </Button>
      )}
    </div>
  )
}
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
const path = [
  { label: "Library", href: "#components" },
  { label: "Data display", href: "#category/data-display" },
  { label: "Card", href: "#card" },
]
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

export const plateSpecs = {
  "Aspect Ratio": {
    category: "Data display",
    summary:
      "Change the print format to crop the plate inside the registration marks. The caption reports its output dimensions.",
    variants: { Landscape: <Frame />, Portrait: <Frame portrait /> },
  },
  Badge: {
    category: "Data display",
    summary:
      "Distinguish category, version, identifier, status and count. Publish the plate or remove and restore the approval count.",
    variants: {
      Register: <Badges />,
      Count: <CountBadge />,
    },
  },
  Breadcrumb: {
    category: "Navigation",
    surface: "plain",
    summary:
      "Follow a numbered path to the component index or the data display section. The last entry marks the current page.",
    variants: {
      Stepped: <Breadcrumb items={path} />,
      Inline: <Breadcrumb variant="inline" items={path} />,
    },
  },
  Calendar: {
    category: "Forms",
    summary:
      "Choose the beginning and end of a run. Use the arrow keys to move by day or week, then Enter to mark a date.",
    variants: {
      Range: <Range />,
      Unmarked: <Range blank />,
      Popover: <DatePicker />,
    },
  },
  Card: {
    category: "Data display",
    surface: "full",
    summary:
      "Open the collection to browse its plates. Identity, feature, editorial and information records each use a distinct hierarchy.",
    variants: {
      Collection: (
        <Card name="Alpine Studies" caption="24 specimens · Vol. 01">
          <Slides titles={["North face", "Interference", "Orbit"]} />
        </Card>
      ),
      Identity: (
        <Identity name="Noa Ellis" role="Visual research" code="AX–0431" />
      ),
      Feature: (
        <Feature title="Optical forms">
          <p>Studies in density and repetition.</p>
        </Feature>
      ),
      Editorial: (
        <Editorial title="The shape of sound">
          <p>Field recordings and their hidden structure.</p>
        </Editorial>
      ),
      Information: (
        <Information
          title="Edition specs"
          fields={{
            Stock: "Cotton rag",
            Format: "A3",
            Weight: "240 gsm",
            Binding: "Sewn",
          }}
        />
      ),
    },
  },
  Chart: {
    category: "Data display",
    surface: "full",
    summary:
      "Compare visits with the previous period. Hover or use left and right arrows on the plot for exact daily counts. Switch series in the coverage chart.",
    variants: {
      Area: <Analytics />,
      Comparison: (
        <div className="am-cell">
          <Comparison
            series={[
              { name: "Blue", values: [72, 90] },
              { name: "Coral", values: [50, 34] },
              { name: "Black", values: [42, 68] },
            ]}
          />
        </div>
      ),
      Single: <Chart title="Proofs" values={[14]} labels={["Jun 3"]} />,
      Empty: <Chart title="Proofs" values={[]} labels={[]} />,
    },
  },
  Empty: {
    category: "Feedback",
    summary:
      "An empty register offers a first action. A failed load marks the missing plate and offers recovery.",
    variants: { Archive: <Vacant />, Error: <Vacant error /> },
  },
  Pagination: {
    category: "Navigation",
    summary:
      "Use numbered folios or step through the plates. The arrows disable at either end of the run.",
    variants: { Sequence: <Pages />, Single: <Pages count={1} /> },
  },
  Table: {
    category: "Data display",
    summary:
      "Search by ink, sort by usage, open plate details and select one or more rows. The header checkbox tracks the visible page.",
    variants: {
      Register: <Table rows={rows} />,
      Short: <Table rows={rows.slice(0, 2)} />,
      Empty: <Table rows={[]} />,
    },
  },
} satisfies Record<string, Spec>
