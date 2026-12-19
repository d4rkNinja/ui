"use client"

import { useEffect, useRef, useState } from "react"

import {
  ActivityFeed,
  BlogGrid,
  ComparisonTable,
  DataTable,
  DescriptionList,
  FilterBuilder,
  GroupedTable,
  Heatmap,
  KeyValuePanel,
  matchesFilter,
  MetricCard,
  Microchart,
  PropertyInspector,
  SearchToolbar,
  Sparkline,
  Timeline,
  TreePicker,
  TreeTable,
  TreeView,
  VirtualizedList,
  type DataColumn,
  type FilterRule,
  type TreeNode,
} from "./advanced-data"
import { Button } from "./controls"
import { DevicePicker } from "./devices"
import type { Spec } from "./spec"

export type Edition = {
  name: string
  place: string
  copies: number
  status: string
  paper: string
  parts?: Edition[]
}
export const editions: Edition[] = [
  {
    name: "Tidewatch",
    place: "Oslo",
    copies: 120,
    status: "Ready",
    paper: "Linen",
  },
  {
    name: "Baltic atlas",
    place: "Tallinn",
    copies: 80,
    status: "Proof",
    paper: "Linen",
  },
  {
    name: "Solar index",
    place: "Malmö",
    copies: 400,
    status: "Ready",
    paper: "Cotton",
  },
  {
    name: "North wall",
    place: "Bergen",
    copies: 45,
    status: "Draft",
    paper: "Vellum",
  },
  {
    name: "Ridge lines",
    place: "Oslo",
    copies: 280,
    status: "Ready",
    paper: "Linen",
  },
  {
    name: "Port study",
    place: "Turku",
    copies: 110,
    status: "Proof",
    paper: "Cotton",
  },
  {
    name: "Grid archive",
    place: "Aarhus",
    copies: 65,
    status: "Draft",
    paper: "Vellum",
  },
  {
    name: "Signal book",
    place: "Helsinki",
    copies: 200,
    status: "Ready",
    paper: "Cotton",
  },
]
export const columns: DataColumn<Edition>[] = [
  { id: "name", label: "Edition", value: (r) => r.name, width: 13 },
  {
    id: "status",
    label: "Stage",
    value: (r) => r.status,
    render: (r) => (
      <small className="am-data-status" data-ready={r.status === "Ready"}>
        {r.status}
      </small>
    ),
    priority: 3,
    width: 8,
  },
  {
    id: "place",
    label: "Studio",
    value: (r) => r.place,
    priority: 1,
    width: 9,
    hideTablet: true,
  },
  {
    id: "copies",
    label: "Copies",
    value: (r) => r.copies,
    priority: 2,
    width: 8,
  },
  {
    id: "paper",
    label: "Paper",
    value: (r) => r.paper,
    mobile: "details",
    width: 8,
  },
]
export const rowId = (r: Edition) => r.name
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
export function RecordsDemo({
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
export const nodes: TreeNode[] = ["Ready", "Proof", "Draft"].map((status) => ({
  label: status,
  id: status,
  children: editions
    .filter((e) => e.status === status)
    .map((e) => ({ label: e.name, id: e.name })),
}))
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
export const pages = Array.from({ length: 5000 }, (_, i) =>
  String(i + 1).padStart(4, "0")
)
export const events = [
  {
    id: "3",
    time: "2026-11-13",
    title: "Edition released",
    description: "120 numbered copies",
  },
  {
    id: "2",
    time: "2026-11-11",
    title: "Proof approved",
    description: "Linen · 140 gsm",
  },
  {
    id: "1",
    time: "2026-11-04",
    title: "Files received",
    description: "Six plates and a cover",
  },
]
export const counts = [9, 16, 13, 18, 11, 22, 9, 14, 24, 29, 21, 19, 27, 36]
export const info = [
  { label: "Named", value: "13 11 2026" },
  { label: "Purpose", value: "Reads tide tables" },
  { label: "Bearing", value: "200°" },
  { label: "Kept at", value: "Oslo" },
]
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

export const advancedDataSpecs = {
  "Grouped Table": {
    category: "Data display",
    summary:
      "Compare filtered subtotals by paper or stage. Collapse whole groups and switch preview widths without losing your selections.",
    surface: "plain",
    variants: { "Production totals": <GroupedEditions /> },
  },
  "Tree Picker": {
    category: "Forms",
    summary:
      "Choose folders or individual editions. Search narrows folder selection to matching items and keeps earlier choices.",
    variants: { "Edition selection": <PickEditions /> },
  },
  "Blog Grid": {
    category: "Blocks",
    summary:
      "Filter a responsive journal by topic and read articles inline. Supply a link instead for full posts.",
    surface: "plain",
    variants: { "Studio journal": <Journal /> },
  },
  "Data Table": {
    category: "Data display",
    summary:
      "Sort, filter and pin selected editions in bulk. Resize headers by dragging a divider or using its arrow keys. Selection and pagination survive layout changes. Below 64em the tablet tier keeps priority columns and moves the rest into expandable details; below 38em records become cards.",
    surface: "plain",
    variants: {
      "Adaptive register": <RecordsDemo />,
      "Record cards": <RecordsDemo mode="cards" />,
      "Horizontal comparison": <RecordsDemo mode="scroll" />,
    },
  },
  "Tree Table": {
    category: "Data display",
    summary:
      "Expand paper series to inspect individual editions. Sort siblings, expand all branches, or search across the hierarchy. Narrow containers show cards.",
    surface: "plain",
    variants: { "Print runs": <RecordsDemo tree /> },
  },
  "Tree View": {
    category: "Data display",
    summary:
      "Navigate folders with arrow keys and select a document with Enter.",
    surface: "plain",
    variants: { Archive: <Archive /> },
  },
  "Virtualized List": {
    category: "Data display",
    summary:
      "Browse 5,000 fixed-height records with only the visible range and its neighbors mounted.",
    variants: {
      "Plate index": (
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
      ),
    },
  },
  "Filter Builder": {
    category: "Data display",
    summary: "Combine typed comparisons to narrow the edition register.",
    variants: { "All conditions": <FilterDemo /> },
  },
  "Search Toolbar": {
    category: "Data display",
    summary: "Combine full-text search with field rules.",
    variants: { "Edition finder": <FilterDemo search /> },
  },
  "Activity Feed": {
    category: "Data display",
    summary: "Read recent changes, then reveal earlier events on demand.",
    variants: {
      "Publishing activity": <ActivityFeed events={events} limit={2} />,
    },
  },
  Timeline: {
    category: "Data display",
    summary: "Trace a release through dated milestones.",
    variants: { "Production history": <Timeline events={events} /> },
  },
  "Metric Card": {
    category: "Data display",
    summary: "Compare a figure and its change with recent observations.",
    surface: "plain",
    variants: {
      Circulation: (
        <MetricCard label="Editions shipped" value="1,824" change={12.4}>
          <Sparkline values={counts} label="Shipments" />
        </MetricCard>
      ),
      Returns: (
        <MetricCard label="Returns" value="24" change={-3}>
          <Microchart values={counts.slice().reverse()} label="Returns" />
        </MetricCard>
      ),
    },
  },
  "Comparison Table": {
    category: "Data display",
    summary:
      "Compare editions and isolate differences, including in narrow containers.",
    surface: "plain",
    variants: {
      "Edition planning": (
        <ComparisonTable
          items={editions.slice(0, 2)}
          fields={columns.slice(1)}
          name={rowId}
          label="Edition"
        />
      ),
    },
  },
  "Property Inspector": {
    category: "Data display",
    summary:
      "Edit text, numeric, enumerated and Boolean properties of the selected edition.",
    surface: "plain",
    variants: { "Edition settings": <InspectorDemo /> },
  },
  "Description List": {
    category: "Data display",
    summary: "Pair compact metadata labels with their corresponding values.",
    variants: { "Field notes": <DescriptionList items={info} /> },
  },
  "Key Value Panel": {
    category: "Data display",
    summary: "Group record attributes under a single identity.",
    surface: "plain",
    variants: { Instrument: <KeyValuePanel title="Tidewatch" items={info} /> },
  },
  Heatmap: {
    category: "Data display",
    summary: "Inspect daily volumes with the pointer or arrow keys.",
    variants: {
      "Four weeks": (
        <Heatmap
          values={[...counts, ...counts.slice().reverse()]}
          labels={counts.concat(counts).map((_, i) => "Nov " + (i + 1))}
          label="Print volume"
        />
      ),
    },
  },
  Sparkline: {
    category: "Data display",
    summary: "Show the trajectory and latest observation of a short series.",
    variants: {
      "Daily shipments": <Sparkline values={counts} label="Daily shipments" />,
    },
  },
  Microchart: {
    category: "Data display",
    summary: "Compare gains and losses against a common zero baseline.",
    variants: {
      "Weekly change": (
        <Microchart values={counts.map((v) => v - 16)} label="Weekly change" />
      ),
    },
  },
} satisfies Record<string, Spec>
