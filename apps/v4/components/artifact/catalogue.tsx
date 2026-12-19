"use client"

import { useState } from "react"
import { ArrowUpRight, Search } from "lucide-react"

import { advancedDataSpecs } from "./advanced-data-spec"
import { advancedFormsSpecs } from "./advanced-forms-spec"
import { Button, Directory, Entry, Finder, type ControlSize } from "./controls"
import { DatePicker } from "./data"
import { DevicePicker } from "./devices"
import { dispatchSpecs } from "./dispatch-spec"
import { documentSpecs } from "./documents-spec"
import { editionsSpecs } from "./editions-spec"
import { InputGroup, NativeSelect } from "./forms"
import { formSpecs } from "./forms-spec"
import { impressionSpecs } from "./impressions-spec"
import { insightsSpecs } from "./insights-spec"
import { interactionSpecs } from "./interactions-spec"
import { layerSpecs } from "./layers-spec"
import { motion } from "./motion"
import { plateSpecs } from "./plates-spec"
import { pressSpecs } from "./press-spec"
import { productivitySpecs } from "./productivity-spec"
import { Reference } from "./reference"
import { scheduleSpecs } from "./schedule-spec"
import { slug, type Spec } from "./spec"
import { workspaceSpecs } from "./workspace-spec"

const specs: Record<string, Spec> = {
  ...productivitySpecs,
  ...pressSpecs,
  ...insightsSpecs,
  ...editionsSpecs,
  ...scheduleSpecs,
  ...dispatchSpecs,
  ...interactionSpecs,
  ...workspaceSpecs,
  ...advancedDataSpecs,
  ...advancedFormsSpecs,
  ...impressionSpecs,
  ...documentSpecs,
  ...layerSpecs,
  ...formSpecs,
  ...plateSpecs,
}
const featured: string[] = [
  "Button",
  "Input",
  "Dropdown Menu",
  "Expandable Screen",
  "File Explorer",
  "Filter Bar",
  "Notification Center",
  "Grouped Table",
  "Tree Table",
  "Data Table",
  "Tree Picker",
  "Blog Grid",
  "Graphic Identity Card",
  "Technical Information Card",
  "Specimen Card",
  "Empty State",
  "Card Stack",
  "Gauge",
  "Image Compare",
  "Ruler Slider",
  "Onboarding Checklist",
  "Slider",
  "Card",
  "Chart",
  "Calendar",
]
export const catalogue = [
  ...featured,
  ...Object.keys(specs)
    .sort()
    .filter((name) => !featured.includes(name)),
].map((name, i) => {
  const { category, variants, surface, summary } = specs[name]
  return {
    name,
    category,
    summary,
    variants: Object.entries(variants),
    style: surface,
    body: Object.values(variants)[0],
    id: slug(name),
    number: i + 1,
  }
})
// Observe only until first exposure. No layout reads or scroll handlers.
let arrivals: IntersectionObserver | undefined
export function observeExample(cell: HTMLDivElement | null) {
  if (
    !cell ||
    !window.IntersectionObserver ||
    cell.closest("[data-reduced-motion]") ||
    matchMedia(motion.reduced).matches
  )
    return
  arrivals ??= new IntersectionObserver((entries, observer) => {
    for (const { target, isIntersecting } of entries) {
      target.toggleAttribute("data-waiting", !isIntersecting)
      if (isIntersecting) observer.unobserve(target)
    }
  })
  arrivals.observe(cell)
  return () => {
    arrivals?.unobserve(cell)
    cell.removeAttribute("data-waiting")
  }
}
export function Proofs({ id }: { id: string }) {
  const [device, resize] = useState("Desktop"),
    [size, setSize] = useState("medium")
  const all = id === "proofs",
    entries = all ? catalogue : catalogue.filter((c) => c.id === id)
  const next = catalogue[entries[0].number % catalogue.length]
  return (
    <div className="am-stack" data-detail={!all || undefined}>
      <nav className="am-row am-back" aria-label="Browse components">
        {!all && ["Blocks", "Screens"].includes(entries[0].category) ? (
          <a href={"#" + entries[0].category.toLowerCase() + "/" + id}>
            ← {entries[0].category}
          </a>
        ) : (
          <a href="#components">← Components</a>
        )}
        {!all && <a href={"#" + next.id}>{next.name} →</a>}
      </nav>
      {entries.map((c) => (
        <article key={c.id} className="am-proof">
          {all && (
            <h2>
              <a href={"#" + c.id}>
                {c.name} <ArrowUpRight />
              </a>
            </h2>
          )}
          {all && <p>{c.summary}</p>}
          {!all && (
            <div className="am-row am-guide-tools">
              <DevicePicker value={device} set={resize} />
              <select
                aria-label="Control size"
                value={size}
                onChange={(e) => setSize(e.target.value)}
              >
                {["small", "medium", "large"].map((k) => (
                  <option key={k} value={k}>
                    {k} controls
                  </option>
                ))}
              </select>
            </div>
          )}
          <div
            className="am-grid am-proof-grid"
            data-device={all ? undefined : device}
            data-size={size}
          >
            {c.variants.map(([label, body]) => (
              <section
                key={label}
                data-kind={c.category}
                data-component={c.id}
                data-variant={label}
              >
                <div
                  ref={all ? observeExample : undefined}
                  className={"am-cell " + (c.style ?? "")}
                >
                  {body}
                </div>
                <div className="am-caption">{label}</div>
              </section>
            ))}
          </div>
          {!all && <Reference name={c.name} category={c.category} />}
        </article>
      ))}
    </div>
  )
}
function SizingRow({ size }: { size: ControlSize }) {
  const [result, set] = useState("")
  const items = ["Offset", "Digital", "Screen"]
  return (
    <form
      className="am-stack"
      data-size={size}
      onSubmit={(e) => {
        e.preventDefault()
        const data = new FormData(e.currentTarget)
        set(
          [data.get("query") || "All plates", data.get("process")].join(" / ")
        )
      }}
    >
      <small>{size === "medium" ? "Default" : size}</small>
      <div className="am-line" data-pair="search">
        <Entry
          label="Plate"
          type="search"
          name="query"
          placeholder="Search archive"
          leading={<Search />}
        />
        <Directory
          label="Process"
          name="process"
          items={items}
          defaultValue="Offset"
        />
        <Button type="submit">Search</Button>
      </div>
      <div className="am-line" data-pair="production">
        <Entry label="Edition" placeholder="No. 03" />
        <Finder label="Printer" items={["Studio A", "Studio B"]} />
        <DatePicker />
      </div>
      <div className="am-line" data-pair="proof">
        <NativeSelect label="Stock">
          <option>Uncoated</option>
          <option>Gloss</option>
        </NativeSelect>
        <InputGroup label="Quantity">
          <input type="number" aria-label="Copies" min={1} defaultValue={24} />
          <small>Copies</small>
        </InputGroup>
        <Button kind="icon" aria-label="Search archive" type="submit">
          <Search />
        </Button>
      </div>
      {result && <output>{result}</output>}
    </form>
  )
}
export function MotionExamples() {
  const examples = [
    ["Switch", "Reverse the switch before the lettering settles."],
    ["Checkbox", "Change the check mark, then reverse the selection."],
    ["Toggle Group", "Select another option to move the ink across its label."],
    ["Tabs", "Change tabs to move the rule between labels."],
    ["Accordion", "Open a chapter and close it midway."],
    ["Sidebar", "Collapse the labels and reopen the rail."],
    ["Calendar", "Move to another month and select a date range."],
    ["Pagination", "Change pages and follow the position mark."],
    ["Aspect Ratio", "Change the crop and watch the print resize."],
    ["Badge", "Publish the plate and return it to draft."],
    ["Trace", "Expand a step to read its timing details."],
    ["Carousel", "Drag the print or use the arrows to advance."],
    ["Dropdown Menu", "Open near a viewport edge to see the menu flip."],
    ["Dialog", "Press Escape to return focus to the trigger."],
    ["Drawer", "Drag the handle down and release it partway."],
    ["Attachment", "Remove a file, then restore the set."],
    ["Toast", "Show several proofs and dismiss the middle one."],
    ["Sonner", "Queue notices and swipe one away."],
  ] as const
  return (
    <section
      className="am-motion-examples am-stack"
      aria-labelledby="motion-title"
    >
      <h2 id="motion-title">Motion studies</h2>
      <p>
        Try each interaction, then turn on reduced motion in your system
        settings and repeat it. Select a caption to explore the variants.
      </p>
      <div className="am-grid">
        {examples.map(([name, instruction]) => (
          <section key={name}>
            <div className="am-cell" ref={observeExample}>
              {Object.values(specs[name].variants)[0]}
            </div>
            <a className="am-caption" href={"#" + slug(name)}>
              {name}
              <ArrowUpRight />
            </a>
            <p>{instruction}</p>
          </section>
        ))}
      </div>
    </section>
  )
}
export function Sizing() {
  return (
    <div className="am-sizing am-stack">
      <h2>Control sizes</h2>
      {(["small", "medium", "large"] as const).map((size) => (
        <SizingRow size={size} key={size} />
      ))}
    </div>
  )
}
